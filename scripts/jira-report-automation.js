const fs = require('fs');
const https = require('https');

// Read GitHub Actions & Environment Variables
const {
  JIRA_BASE_URL,
  JIRA_USER_EMAIL,
  JIRA_API_TOKEN,
  JIRA_PROJECT_KEY,
  GEMINI_API_KEY,
  COMMIT_SHA,
  COMMIT_MSG,
  COMMIT_AUTHOR_EMAIL,
  COMMIT_AUTHOR_NAME,
  RUN_URL,
  PIPELINE_STATUS // 'success' or 'failure'
} = process.env;

if (!JIRA_BASE_URL || !JIRA_USER_EMAIL || !JIRA_API_TOKEN || !JIRA_PROJECT_KEY) {
  console.error('[ERROR] Missing required Jira environment variables (JIRA_BASE_URL, JIRA_USER_EMAIL, JIRA_API_TOKEN, JIRA_PROJECT_KEY).');
  process.exit(1);
}

const authHeader = 'Basic ' + Buffer.from(`${JIRA_USER_EMAIL}:${JIRA_API_TOKEN}`).toString('base64');

// Utility to clean ANSI color codes & redact sensitive tokens
function cleanAndSanitizeText(text) {
  if (!text) return '';
  let cleaned = text
    .replace(/\u001b\[[0-9;]*[a-zA-Z]/g, '') // Strip ANSI escape sequences
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, ''); // Strip control characters

  // Redact potential secrets, tokens, passwords
  cleaned = cleaned.replace(/(api[_-]?key|secret|token|password|auth|bearer)\s*[:=]\s*['"]?[a-zA-Z0-9_\-=.]+['"]?/gi, '$1: [REDACTED_SECRET]');
  return cleaned;
}

// Helper for HTTP requests to Jira REST API v3 / Agile API
async function jiraApiRequest(endpoint, method = 'GET', body = null) {
  const url = new URL(endpoint, JIRA_BASE_URL);
  const options = {
    method,
    headers: {
      'Authorization': authHeader,
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    }
  };

  return new Promise((resolve, reject) => {
    const req = https.request(url, options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(data ? JSON.parse(data) : {});
        } else {
          reject(new Error(`Jira API Error [HTTP ${res.statusCode}]: ${data}`));
        }
      });
    });
    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

// Gemini AI Root-Cause & Code Fix Suggestion ($0 Free Tier)
async function getGeminiAiAnalysis(errorLog) {
  if (!GEMINI_API_KEY) {
    console.log('[AI] GEMINI_API_KEY secret not found. Skipping AI diagnosis.');
    return null;
  }

  console.log('[AI] Requesting Gemini AI diagnosis for build error...');
  const prompt = `You are a Senior Software Engineer inspecting a failed CI build for a Web/Mobile project.
Analyze the following error log and provide:
1. Root Cause Summary (max 2 short sentences).
2. Suggested Code Fix (concrete code snippet recommendation).

Error Log:
${errorLog.substring(0, 2500)}`;

  const bodyData = JSON.stringify({
    contents: [{ parts: [{ text: prompt }] }]
  });

  const url = new URL(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`);
  const options = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    }
  };

  return new Promise((resolve) => {
    const req = https.request(url, options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          const aiResponse = parsed.candidates?.[0]?.content?.parts?.[0]?.text;
          if (aiResponse) {
            console.log('[AI] Received AI diagnosis successfully.');
            resolve(cleanAndSanitizeText(aiResponse));
          } else {
            console.warn('[AI WARN] Gemini response did not contain content:', data);
            resolve(null);
          }
        } catch (e) {
          console.warn('[AI WARN] Failed to parse Gemini response:', e.message);
          resolve(null);
        }
      });
    });
    req.on('error', (err) => {
      console.warn('[AI WARN] Gemini HTTPS request error:', err.message);
      resolve(null);
    });
    req.write(bodyData);
    req.end();
  });
}

// Search Jira Account ID by Git Committer Email
async function getJiraAccountId(email) {
  if (!email) return null;
  try {
    const users = await jiraApiRequest(`/rest/api/3/user/search?query=${encodeURIComponent(email)}`);
    if (users && users.length > 0) {
      return users[0].accountId;
    }
  } catch (err) {
    console.warn(`[WARN] User lookup failed for ${email}:`, err.message);
  }
  return null;
}

// Fetch Active Sprint ID for the Jira Project
async function getActiveSprintId() {
  try {
    const boards = await jiraApiRequest(`/rest/agile/1.0/board?projectKeyOrId=${JIRA_PROJECT_KEY}`);
    if (boards.values && boards.values.length > 0) {
      const boardId = boards.values[0].id;
      const sprints = await jiraApiRequest(`/rest/agile/1.0/board/${boardId}/sprint?state=active`);
      if (sprints.values && sprints.values.length > 0) {
        console.log(`[JIRA] Found Active Sprint ID: ${sprints.values[0].id} (${sprints.values[0].name})`);
        return sprints.values[0].id;
      }
    }
  } catch (err) {
    console.warn('[WARN] Active Sprint lookup skipped:', err.message);
  }
  return null;
}

// Move issue to active sprint via Agile API (bypasses screen custom field restrictions)
async function moveIssueToSprint(issueKey, sprintId) {
  if (!issueKey || !sprintId) return;
  try {
    await jiraApiRequest(`/rest/agile/1.0/sprint/${sprintId}/issue`, 'POST', {
      issues: [issueKey]
    });
    console.log(`[JIRA] Successfully assigned ${issueKey} to Active Sprint ID ${sprintId}`);
  } catch (err) {
    console.warn(`[WARN] Could not move ${issueKey} to sprint:`, err.message);
  }
}

// Search Open Automation Failure Tickets using updated Jira Search API
async function searchOpenFailureTickets() {
  const jql = `project = "${JIRA_PROJECT_KEY}" AND statusCategory != Done AND summary ~ "[DEV-FAIL-"`;
  try {
    // Try POST /rest/api/3/search/jql (New Atlassian API)
    const result = await jiraApiRequest('/rest/api/3/search/jql', 'POST', { jql });
    return result.issues || [];
  } catch (err) {
    try {
      // Fallback: POST /rest/api/3/search
      const result = await jiraApiRequest('/rest/api/3/search', 'POST', { jql });
      return result.issues || [];
    } catch (err2) {
      console.warn('[WARN] Search JQL error:', err2.message);
      return [];
    }
  }
}

// Auto-Resolve Open Tickets When Pipeline Passes
async function handlePipelineSuccess(shortCommit) {
  console.log('[AUTO-RESOLVE] Pipeline passed! Checking for open failure tickets to resolve...');
  const openTickets = await searchOpenFailureTickets();

  if (openTickets.length === 0) {
    console.log('[AUTO-RESOLVE] No open failure tickets to resolve. All clean!');
    return;
  }

  for (const ticket of openTickets) {
    console.log(`[AUTO-RESOLVE] Resolving ticket ${ticket.key}...`);

    try {
      const transitionsRes = await jiraApiRequest(`/rest/api/3/issue/${ticket.key}/transitions`);
      const doneTransition = transitionsRes.transitions?.find(t => 
        t.name.toLowerCase().includes('done') || 
        t.name.toLowerCase().includes('resolve') || 
        t.name.toLowerCase().includes('closed')
      );

      if (doneTransition) {
        await jiraApiRequest(`/rest/api/3/issue/${ticket.key}/transitions`, 'POST', {
          transition: { id: doneTransition.id }
        });
        console.log(`[AUTO-RESOLVE] Transitioned ${ticket.key} to status '${doneTransition.name}'`);
      }

      const commentBody = {
        body: {
          type: 'doc',
          version: 1,
          content: [
            {
              type: 'paragraph',
              content: [
                { type: 'text', text: '✅ ' },
                { type: 'text', text: `Automated checks passed on commit ${shortCommit}. `, marks: [{ type: 'strong' }] },
                { type: 'text', text: 'Issue has been automatically resolved!' }
              ]
            }
          ]
        }
      };
      await jiraApiRequest(`/rest/api/3/issue/${ticket.key}/comment`, 'POST', commentBody);
      console.log(`[AUTO-RESOLVE] Resolution comment added to ${ticket.key}`);
    } catch (err) {
      console.error(`[ERROR] Failed to auto-resolve ${ticket.key}:`, err.message);
    }
  }
}

// Handle Pipeline Failure: Create or Update Jira Ticket
async function handlePipelineFailure(shortCommit) {
  let failures = [];

  // Read Lint Report
  if (fs.existsSync('lint-report.json')) {
    try {
      const lintReport = JSON.parse(fs.readFileSync('lint-report.json', 'utf8'));
      if (Array.isArray(lintReport)) {
        lintReport.filter(file => file.errorCount > 0).forEach(file => {
          file.messages.filter(m => m.severity === 2).forEach(m => {
            failures.push(cleanAndSanitizeText(`[Lint Error] ${file.filePath}:${m.line}:${m.column} - ${m.message} (${m.ruleId || 'eslint'})`));
          });
        });
      }
    } catch (e) {
      failures.push('[Lint] Could not parse lint-report.json file.');
    }
  }

  // Read Build Log
  if (fs.existsSync('build-error.log')) {
    try {
      const rawBuildLog = fs.readFileSync('build-error.log', 'utf8').trim();
      if (rawBuildLog) {
        const cleanBuildLog = cleanAndSanitizeText(rawBuildLog);
        const logLines = cleanBuildLog.split('\n').slice(-25).join('\n');
        failures.push(`[Build Error Log]\n${logLines}`);
      }
    } catch (e) {
      failures.push('[Build] Could not read build-error.log');
    }
  }

  if (failures.length === 0) {
    failures.push('[Pipeline Failure] Automated checks failed. Please check full GitHub Actions log output.');
  }

  const failureDetailsText = failures.slice(0, 15).join('\n\n');
  const fingerprint = `[DEV-FAIL-${shortCommit}]`;
  const summaryText = `[Automation Review] Build/Test Failure on develop (${shortCommit})`;

  // Request AI Diagnosis
  const aiDiagnosis = await getGeminiAiAnalysis(failureDetailsText);

  const assigneeAccountId = await getJiraAccountId(COMMIT_AUTHOR_EMAIL);
  const activeSprintId = await getActiveSprintId();

  // Search existing open ticket
  const openTickets = await searchOpenFailureTickets();
  const existingTicket = openTickets.length > 0 ? openTickets[0] : null;

  if (existingTicket) {
    console.log(`[JIRA] Updating existing open ticket ${existingTicket.key}...`);
    const contentNodes = [
      {
        type: 'paragraph',
        content: [{ type: 'text', text: `New failure details recorded for commit ${shortCommit}:` }]
      },
      {
        type: 'codeBlock',
        attrs: { language: 'text' },
        content: [{ type: 'text', text: failureDetailsText }]
      }
    ];

    if (aiDiagnosis) {
      contentNodes.push(
        { type: 'heading', attrs: { level: 3 }, content: [{ type: 'text', text: '🤖 AI Root-Cause Diagnosis & Fix Suggestion' }] },
        { type: 'codeBlock', attrs: { language: 'text' }, content: [{ type: 'text', text: aiDiagnosis }] }
      );
    }

    contentNodes.push({
      type: 'paragraph',
      content: [
        { type: 'text', text: 'GitHub Actions Run: ' },
        { type: 'text', text: RUN_URL || 'N/A', marks: RUN_URL ? [{ type: 'link', attrs: { href: RUN_URL } }] : [] }
      ]
    });

    await jiraApiRequest(`/rest/api/3/issue/${existingTicket.key}/comment`, 'POST', {
      body: { type: 'doc', version: 1, content: contentNodes }
    });
    console.log(`[JIRA] Updated ticket ${existingTicket.key} with failure details & AI analysis.`);

    if (activeSprintId) {
      await moveIssueToSprint(existingTicket.key, activeSprintId);
    }
  } else {
    console.log('[JIRA] Creating new Jira Issue...');
    const descriptionNodes = [
      {
        type: 'paragraph',
        content: [
          { type: 'text', text: 'Automated test/review pipeline detected errors on commit ' },
          { type: 'text', text: `${shortCommit}`, marks: [{ type: 'strong' }] },
          { type: 'text', text: ' pushed to branch ' },
          { type: 'text', text: 'develop', marks: [{ type: 'code' }] },
          { type: 'text', text: ` by ${COMMIT_AUTHOR_NAME || 'Developer'} (${COMMIT_AUTHOR_EMAIL || 'N/A'}).` }
        ]
      },
      {
        type: 'heading',
        attrs: { level: 3 },
        content: [{ type: 'text', text: 'Commit Message' }]
      },
      {
        type: 'paragraph',
        content: [{ type: 'text', text: cleanAndSanitizeText(COMMIT_MSG) || 'No commit message' }]
      },
      {
        type: 'heading',
        attrs: { level: 3 },
        content: [{ type: 'text', text: 'Failure Details' }]
      },
      {
        type: 'codeBlock',
        attrs: { language: 'text' },
        content: [{ type: 'text', text: failureDetailsText }]
      }
    ];

    if (aiDiagnosis) {
      descriptionNodes.push(
        { type: 'heading', attrs: { level: 3 }, content: [{ type: 'text', text: '🤖 AI Root-Cause Diagnosis & Fix Suggestion' }] },
        { type: 'codeBlock', attrs: { language: 'text' }, content: [{ type: 'text', text: aiDiagnosis }] }
      );
    }

    descriptionNodes.push({
      type: 'paragraph',
      content: [
        { type: 'text', text: 'View full build log: ' },
        { type: 'text', text: RUN_URL || 'N/A', marks: RUN_URL ? [{ type: 'link', attrs: { href: RUN_URL } }] : [] }
      ]
    });

    const issueBody = {
      fields: {
        project: { key: JIRA_PROJECT_KEY },
        summary: `${summaryText} ${fingerprint}`,
        issuetype: { name: 'Bug' },
        ...(assigneeAccountId && { assignee: { accountId: assigneeAccountId } }),
        description: { type: 'doc', version: 1, content: descriptionNodes }
      }
    };

    const created = await jiraApiRequest('/rest/api/3/issue', 'POST', issueBody);
    console.log(`[JIRA] Successfully created ticket: ${created.key} (URL: ${JIRA_BASE_URL}/browse/${created.key})`);

    if (activeSprintId && created.key) {
      await moveIssueToSprint(created.key, activeSprintId);
    }
  }
}

async function main() {
  const shortCommit = COMMIT_SHA ? COMMIT_SHA.substring(0, 7) : 'HEAD';
  console.log('==================================================');
  console.log(`  Processing Jira Automation (Status: ${PIPELINE_STATUS || 'unknown'})  `);
  console.log('==================================================');

  if (PIPELINE_STATUS === 'success') {
    await handlePipelineSuccess(shortCommit);
  } else {
    await handlePipelineFailure(shortCommit);
  }
}

main().catch(err => {
  console.error('[ERROR] Jira Bot execution failed:', err.message);
  process.exit(1);
});
