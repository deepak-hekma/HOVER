const fs = require('fs');
const https = require('https');
const { execSync } = require('child_process');

// Read GitHub & Jira Environment Variables
const {
  GITHUB_TOKEN,
  GEMINI_API_KEY,
  JIRA_BASE_URL,
  JIRA_USER_EMAIL,
  JIRA_API_TOKEN,
  JIRA_PROJECT_KEY,
  PR_NUMBER,
  PR_TITLE,
  PR_BRANCH,
  PR_URL,
  PR_BODY,
  REPO_FULL_NAME
} = process.env;

if (!GITHUB_TOKEN || !GEMINI_API_KEY) {
  console.error('[ERROR] Missing GITHUB_TOKEN or GEMINI_API_KEY environment variables.');
  process.exit(1);
}

const authHeaderJira = (JIRA_USER_EMAIL && JIRA_API_TOKEN) 
  ? 'Basic ' + Buffer.from(`${JIRA_USER_EMAIL}:${JIRA_API_TOKEN}`).toString('base64')
  : null;

// Utility to make HTTPS requests
async function httpsRequest(urlStr, options = {}, body = null) {
  const url = new URL(urlStr);
  const reqOptions = {
    method: options.method || 'GET',
    headers: {
      'User-Agent': 'GitHub-Actions-PR-Review-Bot',
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...(options.headers || {})
    }
  };

  return new Promise((resolve, reject) => {
    const req = https.request(url, reqOptions, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(data ? JSON.parse(data) : {});
        } else {
          reject(new Error(`HTTP ${res.statusCode}: ${data}`));
        }
      });
    });
    req.on('error', reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

// Extract Jira Ticket Key from PR Title, Branch, or Body (e.g., "HK-5591")
function extractJiraKey() {
  const regex = /\b([A-Z]{2,10}-\d+)\b/g;
  const sources = [PR_TITLE || '', PR_BRANCH || '', PR_BODY || ''];
  
  for (const source of sources) {
    const matches = source.match(regex);
    if (matches && matches.length > 0) {
      console.log(`[JIRA] Extracted Jira Ticket Key: ${matches[0]}`);
      return matches[0];
    }
  }
  return null;
}

// Fetch Active Sprint ID for the Jira Project
async function getActiveSprintId() {
  if (!JIRA_BASE_URL || !authHeaderJira || !JIRA_PROJECT_KEY) return null;
  try {
    const boards = await httpsRequest(`${JIRA_BASE_URL}/rest/agile/1.0/board?projectKeyOrId=${JIRA_PROJECT_KEY}`, {
      headers: { 'Authorization': authHeaderJira }
    });
    if (boards.values && boards.values.length > 0) {
      const boardId = boards.values[0].id;
      const sprints = await httpsRequest(`${JIRA_BASE_URL}/rest/agile/1.0/board/${boardId}/sprint?state=active`, {
        headers: { 'Authorization': authHeaderJira }
      });
      if (sprints.values && sprints.values.length > 0) {
        return sprints.values[0].id;
      }
    }
  } catch (err) {
    console.warn('[WARN] Active Sprint lookup skipped:', err.message);
  }
  return null;
}

// Move issue to active sprint via Agile API
async function moveIssueToSprint(issueKey, sprintId) {
  if (!issueKey || !sprintId) return;
  try {
    await httpsRequest(`${JIRA_BASE_URL}/rest/agile/1.0/sprint/${sprintId}/issue`, {
      method: 'POST',
      headers: { 'Authorization': authHeaderJira }
    }, { issues: [issueKey] });
    console.log(`[JIRA] Assigned ${issueKey} to Active Sprint ID ${sprintId}`);
  } catch (err) {
    console.warn(`[WARN] Could not move ${issueKey} to sprint:`, err.message);
  }
}

// Generate PR Code Review using Gemini API ($0 Free Tier)
async function generateAiReview(diffText) {
  console.log('[AI] Generating AI Code Review via Gemini API...');
  
  const prompt = `You are a Senior Lead Developer conducting a Code Review on a Pull Request.
PR Title: "${PR_TITLE}"
Branch: "${PR_BRANCH}"

Review the following git diff and produce a structured Markdown review containing:
1. 💡 Summary of Changes (2-3 sentences)
2. ⚠️ Potential Bugs & Edge Cases
3. 🔒 Security & Performance Considerations
4. 📝 Code Quality & Best Practices Rating (1-5 ⭐)

Keep the review constructive, concise, and developer-friendly.

Git Diff:
${diffText.substring(0, 8000)}`;

  const bodyData = {
    contents: [{ parts: [{ text: prompt }] }]
  };

  const models = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash-latest'];

  for (const model of models) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`;
    try {
      const response = await httpsRequest(endpoint, { method: 'POST' }, bodyData);
      const reviewText = response.candidates?.[0]?.content?.parts?.[0]?.text;
      if (reviewText) {
        console.log(`[AI] Successfully generated AI Code Review using model ${model}.`);
        return reviewText;
      }
    } catch (err) {
      console.warn(`[WARN] Gemini model ${model} failed, trying next...`);
    }
  }

  return '⚠️ *AI Review could not be generated for this PR.*';
}

// Post / Update PR Comment on GitHub
async function postOrUpdateGitHubPrComment(reviewContent) {
  if (!REPO_FULL_NAME || !PR_NUMBER) {
    console.log('[GITHUB] Missing REPO_FULL_NAME or PR_NUMBER. Skipping GitHub PR comment.');
    return;
  }

  const commentTag = '<!-- AI-PR-REVIEW-BOT -->';
  const fullCommentBody = `${commentTag}\n## 🤖 AI Pull Request Code Review\n\n${reviewContent}\n\n---\n*Automated review generated for PR #${PR_NUMBER}*`;

  const commentsUrl = `https://api.github.com/repos/${REPO_FULL_NAME}/issues/${PR_NUMBER}/comments`;
  const headers = { 'Authorization': `token ${GITHUB_TOKEN}` };

  try {
    const existingComments = await httpsRequest(commentsUrl, { headers });
    const botComment = existingComments.find(c => c.body && c.body.includes(commentTag));

    if (botComment) {
      console.log(`[GITHUB] Updating existing PR comment #${botComment.id}...`);
      const updateUrl = `https://api.github.com/repos/${REPO_FULL_NAME}/issues/comments/${botComment.id}`;
      await httpsRequest(updateUrl, { method: 'PATCH', headers }, { body: fullCommentBody });
      console.log('[GITHUB] PR comment updated successfully.');
    } else {
      console.log('[GITHUB] Posting new PR comment...');
      await httpsRequest(commentsUrl, { method: 'POST', headers }, { body: fullCommentBody });
      console.log('[GITHUB] New PR comment posted successfully.');
    }
  } catch (err) {
    console.error('[ERROR] Failed to post/update GitHub PR comment:', err.message);
  }
}

// Post AI Review Report to Existing Jira Ticket Comment
async function postToJiraTicket(jiraKey, reviewContent) {
  if (!JIRA_BASE_URL || !authHeaderJira) {
    console.log('[JIRA] Jira credentials not configured. Skipping Jira ticket comment.');
    return;
  }

  console.log(`[JIRA] Posting PR review report to Jira issue ${jiraKey}...`);
  const endpoint = `${JIRA_BASE_URL}/rest/api/3/issue/${jiraKey}/comment`;

  const commentBody = {
    body: {
      type: 'doc',
      version: 1,
      content: [
        {
          type: 'heading',
          attrs: { level: 3 },
          content: [{ type: 'text', text: `🤖 AI Code Review for PR #${PR_NUMBER}` }]
        },
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'Pull Request: ' },
            { type: 'text', text: `${PR_TITLE}`, marks: [{ type: 'strong' }] },
            { type: 'text', text: ` (${PR_URL})`, marks: [{ type: 'link', attrs: { href: PR_URL } }] }
          ]
        },
        {
          type: 'codeBlock',
          attrs: { language: 'markdown' },
          content: [{ type: 'text', text: reviewContent.substring(0, 3000) }]
        }
      ]
    }
  };

  try {
    await httpsRequest(endpoint, { 
      method: 'POST', 
      headers: { 'Authorization': authHeaderJira } 
    }, commentBody);
    console.log(`[JIRA] Successfully posted PR Review to Jira ticket ${jiraKey}!`);
  } catch (err) {
    console.error(`[ERROR] Failed to post comment to Jira ticket ${jiraKey}:`, err.message);
  }
}

// Create NEW Jira Ticket for PR if no ticket key was provided
async function createJiraTicketForPr(reviewContent) {
  if (!JIRA_BASE_URL || !authHeaderJira || !JIRA_PROJECT_KEY) {
    console.log('[JIRA] Jira credentials not configured. Skipping ticket creation.');
    return;
  }

  console.log('[JIRA] Creating NEW Jira ticket for PR Review...');
  const activeSprintId = await getActiveSprintId();

  const issueBody = {
    fields: {
      project: { key: JIRA_PROJECT_KEY },
      summary: `[PR Review #${PR_NUMBER}] ${PR_TITLE}`,
      issuetype: { name: 'Task' },
      description: {
        type: 'doc',
        version: 1,
        content: [
          {
            type: 'paragraph',
            content: [
              { type: 'text', text: 'AI Code Review generated for Pull Request ' },
              { type: 'text', text: `#${PR_NUMBER}`, marks: [{ type: 'strong' }] },
              { type: 'text', text: ` (${PR_URL})`, marks: [{ type: 'link', attrs: { href: PR_URL || '' } }] }
            ]
          },
          {
            type: 'heading',
            attrs: { level: 3 },
            content: [{ type: 'text', text: '🤖 AI Code Review Summary' }]
          },
          {
            type: 'codeBlock',
            attrs: { language: 'markdown' },
            content: [{ type: 'text', text: reviewContent.substring(0, 3000) }]
          }
        ]
      }
    }
  };

  try {
    const created = await httpsRequest(`${JIRA_BASE_URL}/rest/api/3/issue`, {
      method: 'POST',
      headers: { 'Authorization': authHeaderJira }
    }, issueBody);
    console.log(`[JIRA] Created PR Review Ticket: ${created.key}`);

    if (activeSprintId && created.key) {
      await moveIssueToSprint(created.key, activeSprintId);
    }
  } catch (err) {
    console.error('[ERROR] Failed to create Jira ticket for PR:', err.message);
  }
}

async function main() {
  console.log('==================================================');
  console.log(`      AI PR Review & Jira Connector (PR #${PR_NUMBER}) `);
  console.log('==================================================');

  // 1. Get Git Diff
  let diff = '';
  try {
    diff = execSync('git diff origin/main...HEAD -- ":!package-lock.json" ":!*.png" ":!*.jpg"', { encoding: 'utf8' });
  } catch (e) {
    try {
      diff = execSync('git diff origin/develop...HEAD -- ":!package-lock.json" ":!*.png" ":!*.jpg"', { encoding: 'utf8' });
    } catch (e2) {
      diff = execSync('git diff HEAD~1...HEAD -- ":!package-lock.json" ":!*.png" ":!*.jpg"', { encoding: 'utf8' });
    }
  }

  if (!diff || diff.trim().length === 0) {
    console.log('[DIFF] No code changes detected in diff. Skipping review.');
    return;
  }

  // 2. Generate AI Code Review
  const aiReview = await generateAiReview(diff);

  // 3. Post / Update Review Comment on GitHub PR
  await postOrUpdateGitHubPrComment(aiReview);

  // 4. Extract Jira Key and Post or Create Jira Ticket
  const jiraKey = extractJiraKey();
  if (jiraKey) {
    await postToJiraTicket(jiraKey, aiReview);
  } else {
    await createJiraTicketForPr(aiReview);
  }
}

main().catch(err => {
  console.error('[ERROR] PR Review Bot failed:', err.message);
  process.exit(1);
});
