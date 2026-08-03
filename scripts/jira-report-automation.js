const fs = require('fs');
const https = require('https');

// Read GitHub Actions environment variables
const {
  JIRA_BASE_URL,
  JIRA_USER_EMAIL,
  JIRA_API_TOKEN,
  JIRA_PROJECT_KEY,
  COMMIT_SHA,
  COMMIT_MSG,
  COMMIT_AUTHOR_EMAIL,
  COMMIT_AUTHOR_NAME,
  RUN_URL
} = process.env;

if (!JIRA_BASE_URL || !JIRA_USER_EMAIL || !JIRA_API_TOKEN || !JIRA_PROJECT_KEY) {
  console.error('[ERROR] Missing required Jira environment variables (JIRA_BASE_URL, JIRA_USER_EMAIL, JIRA_API_TOKEN, JIRA_PROJECT_KEY).');
  console.error('Please configure these in GitHub Repository Secrets.');
  process.exit(1);
}

const authHeader = 'Basic ' + Buffer.from(`${JIRA_USER_EMAIL}:${JIRA_API_TOKEN}`).toString('base64');

// Utility to clean ANSI color codes & non-printable control characters for Jira API compatibility
function cleanText(text) {
  if (!text) return '';
  return text
    .replace(/\u001b\[[0-9;]*[a-zA-Z]/g, '') // Strip ANSI escape sequences
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, ''); // Strip control chars
}

// Helper for HTTP requests to Jira REST API v3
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

// Search Jira Account ID by Git Committer Email
async function getJiraAccountId(email) {
  if (!email) return null;
  try {
    console.log(`[JIRA] Searching Jira user for email: ${email}...`);
    const users = await jiraApiRequest(`/rest/api/3/user/search?query=${encodeURIComponent(email)}`);
    if (users && users.length > 0) {
      console.log(`[JIRA] Found Jira User Account ID: ${users[0].accountId}`);
      return users[0].accountId;
    }
  } catch (err) {
    console.warn(`[WARN] Could not find Jira user for email ${email}:`, err.message);
  }
  return null;
}

// Check if an open Jira ticket already exists for this fingerprint (deduplication)
async function findExistingTicket(fingerprint) {
  const jql = `project = "${JIRA_PROJECT_KEY}" AND statusCategory != Done AND summary ~ "${fingerprint}"`;
  try {
    const result = await jiraApiRequest(`/rest/api/3/search?jql=${encodeURIComponent(jql)}`);
    if (result.issues && result.issues.length > 0) {
      return result.issues[0];
    }
  } catch (err) {
    console.warn('[WARN] Search JQL error:', err.message);
  }
  return null;
}

async function main() {
  console.log('==================================================');
  console.log('    Processing Build/Lint Report for Jira Bot     ');
  console.log('==================================================');

  let failures = [];

  // 1. Read Lint Report if present
  if (fs.existsSync('lint-report.json')) {
    try {
      const lintReport = JSON.parse(fs.readFileSync('lint-report.json', 'utf8'));
      if (Array.isArray(lintReport)) {
        lintReport.filter(file => file.errorCount > 0).forEach(file => {
          file.messages.filter(m => m.severity === 2).forEach(m => {
            failures.push(cleanText(`[Lint Error] ${file.filePath}:${m.line}:${m.column} - ${m.message} (${m.ruleId || 'eslint'})`));
          });
        });
      }
    } catch (e) {
      failures.push('[Lint] Could not parse lint-report.json file.');
    }
  }

  // 2. Read Build Log if present
  if (fs.existsSync('build-error.log')) {
    try {
      const rawBuildLog = fs.readFileSync('build-error.log', 'utf8').trim();
      if (rawBuildLog) {
        const cleanBuildLog = cleanText(rawBuildLog);
        const logLines = cleanBuildLog.split('\n').slice(-25).join('\n');
        failures.push(`[Build Error Log]\n${logLines}`);
      }
    } catch (e) {
      failures.push('[Build] Could not read build-error.log');
    }
  }

  // Fallback if no specific failure file parsed
  if (failures.length === 0) {
    failures.push('[Pipeline Failure] Automated checks failed. Please check full GitHub Actions log output.');
  }

  const shortCommit = COMMIT_SHA ? COMMIT_SHA.substring(0, 7) : 'HEAD';
  const fingerprint = `[DEV-FAIL-${shortCommit}]`;
  const summaryText = `[Automation Review] Build/Test Failure on develop (${shortCommit})`;
  const failureDetailsText = cleanText(failures.slice(0, 15).join('\n\n'));

  const assigneeAccountId = await getJiraAccountId(COMMIT_AUTHOR_EMAIL);
  const existingTicket = await findExistingTicket(fingerprint);

  if (existingTicket) {
    console.log(`[JIRA] Updating existing open ticket: ${existingTicket.key}...`);
    const commentBody = {
      body: {
        type: 'doc',
        version: 1,
        content: [
          {
            type: 'paragraph',
            content: [{ type: 'text', text: `New failure details recorded for commit ${shortCommit}:` }]
          },
          {
            type: 'codeBlock',
            attrs: { language: 'text' },
            content: [{ type: 'text', text: failureDetailsText }]
          },
          {
            type: 'paragraph',
            content: [
              { type: 'text', text: 'GitHub Actions Run: ' },
              { type: 'text', text: RUN_URL || 'N/A', marks: RUN_URL ? [{ type: 'link', attrs: { href: RUN_URL } }] : [] }
            ]
          }
        ]
      }
    };

    await jiraApiRequest(`/rest/api/3/issue/${existingTicket.key}/comment`, 'POST', commentBody);
    console.log(`[JIRA] Successfully added comment to existing ticket ${existingTicket.key}`);
  } else {
    console.log('[JIRA] Creating new Jira Issue...');
    const issueBody = {
      fields: {
        project: { key: JIRA_PROJECT_KEY },
        summary: `${summaryText} ${fingerprint}`,
        issuetype: { name: 'Bug' },
        ...(assigneeAccountId && { assignee: { accountId: assigneeAccountId } }),
        description: {
          type: 'doc',
          version: 1,
          content: [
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
              content: [{ type: 'text', text: cleanText(COMMIT_MSG) || 'No commit message' }]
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
            },
            {
              type: 'paragraph',
              content: [
                { type: 'text', text: 'View full build log: ' },
                { type: 'text', text: RUN_URL || 'N/A', marks: RUN_URL ? [{ type: 'link', attrs: { href: RUN_URL } }] : [] }
              ]
            }
          ]
        }
      }
    };

    const created = await jiraApiRequest('/rest/api/3/issue', 'POST', issueBody);
    console.log(`[JIRA] Successfully created ticket: ${created.key} (URL: ${JIRA_BASE_URL}/browse/${created.key})`);
  }
}

main().catch(err => {
  console.error('[ERROR] Jira Bot execution failed:', err.message);
  process.exit(1);
});
