# End-to-End Documentation: Git Push → AI Analysis → Jira Sprint Bug Automation ($0 Budget)

## 1. Executive Summary & Goals

This system provides a **100% Zero-Cost, Production-Grade Automated Test, Build Review, and Bug Reporting Pipeline**. 
Whenever a developer pushes code to the `develop` branch of a Web or Mobile application, GitHub Actions executes automated linting and build checks. 

- **On Build Failure**: The pipeline extracts error logs, sends them to **Google Gemini AI ($0 Free Tier)** for root-cause diagnosis and code fix suggestions, creates/updates a **Jira Bug Ticket** in your **Active Sprint**, and assigns it directly to the developer who committed the code.
- **On Build Success**: The pipeline automatically searches Jira for previous build failure tickets and **transitions them to `Done`** (Auto-Resolution).

---

## 2. System Architecture

```mermaid
flowchart TD
    A["Developer Pushes to 'develop'"] --> B["GitHub Actions Runner (ubuntu-latest)"]
    B --> C["Run ESLint & Build Checks"]
    
    C -->|All Checks PASS| D["Check Open Failure Tickets in Jira via JQL"]
    D -->|Ticket Exists| E["Auto-Resolve Ticket to 'Done' + Add Comment"]
    D -->|No Ticket| F["Pipeline Green & Exit"]

    C -->|Build / Lint FAILS| G["Extract Stack Trace & Redact Secrets / ANSI Codes"]
    G --> H["Request AI Root-Cause & Code Fix via Gemini API"]
    H --> I["Fetch Active Sprint ID via Jira Agile REST API"]
    I --> J{"Check Existing Open Ticket"}
    J -->|Open Ticket Exists| K["Add Comment with AI Fix Suggestion"]
    J -->|No Open Ticket| L["Create New Bug Ticket & Assign to Active Sprint"]
```

---

## 3. Technology Stack & Zero-Cost Budget

| Layer | Platform / Tool | Cost | Capability |
| :--- | :--- | :--- | :--- |
| **CI/CD Orchestration** | GitHub Actions | **$0** | 2,000 free runner minutes/month |
| **Issue Tracker** | Jira Cloud (Free Plan) | **$0** | Up to 10 free users + REST API v3 & Agile API access |
| **AI Diagnosis** | Google Gemini 2.5 Flash API | **$0** | Free Tier (15 Requests/Min, 1M Tokens/Min) |
| **Scripting Engine** | Node.js | **$0** | Pre-installed in GitHub Actions runner |

---

## 4. Key Capabilities & Edge Case Protections

1. **Smart Ticket Deduplication**:
   - *Problem*: Creating a new Jira ticket on every failed commit spams the team board with dozens of duplicate tickets.
   - *Solution*: Queries Jira via POST JQL (`/rest/api/3/search/jql`). If an open failure ticket exists for `develop`, it appends new error logs as a comment instead of creating duplicate issues.

2. **Auto-Resolution Engine**:
   - *Problem*: Fixed tickets stay open in Jira indefinitely after a developer pushes clean code.
   - *Solution*: When `npm run lint` and `npm run build` pass, the script automatically transitions open automation tickets to `Done` with a resolution comment (`✅ Automated checks passed on commit <SHA>`).

3. **Active Sprint Auto-Assignment**:
   - *Problem*: Newly created Jira tickets often get buried in the unassigned Backlog.
   - *Solution*: Uses Jira Agile REST API (`/rest/agile/1.0/sprint/{sprintId}/issue`) to assign created issues directly to your project's **Active Sprint** (e.g. Sprint 79).

4. **Sanitization & Secret Redaction**:
   - Strips ANSI terminal color escape sequences (`\u001b[...]`) so Jira API v3 accepts payloads cleanly.
   - Redacts API keys, JWT tokens, passwords, and authorization headers from stack traces before building ADF JSON payloads.

5. **AI Model Fallback Chain**:
   - Includes automatic model resolution fallback (`gemini-2.5-flash` → `gemini-2.0-flash` → `gemini-1.5-flash-latest`) to handle model deprecation gracefully.

---

## 5. One-Time Prerequisites & Setup Guide

### Step 1: Generate Jira API Token
1. Go to [id.atlassian.com/manage-profile/security/api-tokens](https://id.atlassian.com/manage-profile/security/api-tokens).
2. Click **Create API token**, label it `GitHub-Actions-Bot`, and copy the token string.

### Step 2: Generate Gemini API Key ($0)
1. Go to [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey).
2. Click **Create API Key** and copy the generated key.

### Step 3: Configure GitHub Repository Secrets
Navigate to your GitHub Repo: **Settings** → **Secrets and variables** → **Actions** → **New repository secret**:

| Secret Name | Example Value | Description |
| :--- | :--- | :--- |
| `JIRA_BASE_URL` | `https://hekma-ai.atlassian.net` | Your Jira Cloud workspace URL |
| `JIRA_PROJECT_KEY` | `HK` | Your Jira Project Key (uppercase) |
| `JIRA_USER_EMAIL` | `deepak.d@hekma.ai` | Atlassian admin login email |
| `JIRA_API_TOKEN` | `ATATT3xFfGF0...` | Atlassian API Token from Step 1 |
| `GEMINI_API_KEY` | `AIzaSy...` | Google AI Studio API Key from Step 2 |

---

## 6. Complete Source Code Reference

### A. GitHub Actions Workflow (`.github/workflows/develop-test-jira.yml`)

```yaml
name: Develop Branch Test & Jira Automation

on:
  push:
    branches:
      - develop

concurrency:
  group: develop-testing-pipeline
  cancel-in-progress: false

jobs:
  test-lint-jira:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Code
        uses: actions/checkout@v4
        with:
          fetch-depth: 1

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 18
          cache: 'npm'

      - name: Install Dependencies
        run: npm ci

      - name: Run Linter (ESLint)
        id: linting
        continue-on-error: true
        run: npm run lint -- --format json -o lint-report.json

      - name: Run Build Check
        id: building
        continue-on-error: true
        run: npm run build 2> build-error.log

      - name: Auto-Resolve Jira Ticket (On Pipeline Success)
        if: steps.linting.outcome == 'success' && steps.building.outcome == 'success'
        env:
          JIRA_BASE_URL: ${{ secrets.JIRA_BASE_URL }}
          JIRA_USER_EMAIL: ${{ secrets.JIRA_USER_EMAIL }}
          JIRA_API_TOKEN: ${{ secrets.JIRA_API_TOKEN }}
          JIRA_PROJECT_KEY: ${{ secrets.JIRA_PROJECT_KEY }}
          COMMIT_SHA: ${{ github.sha }}
          RUN_URL: ${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}
          PIPELINE_STATUS: 'success'
        run: node scripts/jira-report-automation.js

      - name: Report Failures & AI Analysis to Jira (On Pipeline Failure)
        if: steps.linting.outcome == 'failure' || steps.building.outcome == 'failure'
        env:
          JIRA_BASE_URL: ${{ secrets.JIRA_BASE_URL }}
          JIRA_USER_EMAIL: ${{ secrets.JIRA_USER_EMAIL }}
          JIRA_API_TOKEN: ${{ secrets.JIRA_API_TOKEN }}
          JIRA_PROJECT_KEY: ${{ secrets.JIRA_PROJECT_KEY }}
          GEMINI_API_KEY: ${{ secrets.GEMINI_API_KEY }}
          COMMIT_SHA: ${{ github.sha }}
          COMMIT_MSG: ${{ github.event.head_commit.message }}
          COMMIT_AUTHOR_EMAIL: ${{ github.event.head_commit.author.email }}
          COMMIT_AUTHOR_NAME: ${{ github.event.head_commit.author.name }}
          RUN_URL: ${{ github.server_url }}/${{ github.repository }}/actions/runs/${{ github.run_id }}
          PIPELINE_STATUS: 'failure'
        run: node scripts/jira-report-automation.js

      - name: Fail Workflow Status
        if: steps.linting.outcome == 'failure' || steps.building.outcome == 'failure'
        run: |
          echo "Build or lint checks failed. Jira ticket created."
          exit 1
```

### B. Jira Engine Script (`scripts/jira-report-automation.js`)

```javascript
const fs = require('fs');
const https = require('https');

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
  PIPELINE_STATUS
} = process.env;

if (!JIRA_BASE_URL || !JIRA_USER_EMAIL || !JIRA_API_TOKEN || !JIRA_PROJECT_KEY) {
  console.error('[ERROR] Missing required Jira environment variables.');
  process.exit(1);
}

const authHeader = 'Basic ' + Buffer.from(`${JIRA_USER_EMAIL}:${JIRA_API_TOKEN}`).toString('base64');

function cleanAndSanitizeText(text) {
  if (!text) return '';
  let cleaned = text
    .replace(/\u001b\[[0-9;]*[a-zA-Z]/g, '')
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
  cleaned = cleaned.replace(/(api[_-]?key|secret|token|password|auth|bearer)\s*[:=]\s*['"]?[a-zA-Z0-9_\-=.]+['"]?/gi, '$1: [REDACTED_SECRET]');
  return cleaned;
}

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

async function getGeminiAiAnalysis(errorLog) {
  if (!GEMINI_API_KEY) return null;

  const prompt = `You are a Senior Software Engineer inspecting a failed CI build for a Web/Mobile project.
Analyze the following error log and provide:
1. Root Cause Summary (max 2 short sentences).
2. Suggested Code Fix (concrete code snippet recommendation).

Error Log:
${errorLog.substring(0, 2500)}`;

  const bodyData = JSON.stringify({
    contents: [{ parts: [{ text: prompt }] }]
  });

  const models = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash-latest'];

  for (const model of models) {
    const url = new URL(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${GEMINI_API_KEY}`);
    const options = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    };

    const aiResult = await new Promise((resolve) => {
      const req = https.request(url, options, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try {
            const parsed = JSON.parse(data);
            const aiResponse = parsed.candidates?.[0]?.content?.parts?.[0]?.text;
            if (aiResponse) {
              console.log(`[AI] Received AI diagnosis using model ${model}.`);
              resolve(cleanAndSanitizeText(aiResponse));
            } else {
              resolve(null);
            }
          } catch (e) {
            resolve(null);
          }
        });
      });
      req.on('error', () => resolve(null));
      req.write(bodyData);
      req.end();
    });

    if (aiResult) return aiResult;
  }
  return null;
}

async function getJiraAccountId(email) {
  if (!email) return null;
  try {
    const users = await jiraApiRequest(`/rest/api/3/user/search?query=${encodeURIComponent(email)}`);
    if (users && users.length > 0) return users[0].accountId;
  } catch (err) {}
  return null;
}

async function getActiveSprintId() {
  try {
    const boards = await jiraApiRequest(`/rest/agile/1.0/board?projectKeyOrId=${JIRA_PROJECT_KEY}`);
    if (boards.values && boards.values.length > 0) {
      const boardId = boards.values[0].id;
      const sprints = await jiraApiRequest(`/rest/agile/1.0/board/${boardId}/sprint?state=active`);
      if (sprints.values && sprints.values.length > 0) return sprints.values[0].id;
    }
  } catch (err) {}
  return null;
}

async function moveIssueToSprint(issueKey, sprintId) {
  if (!issueKey || !sprintId) return;
  try {
    await jiraApiRequest(`/rest/agile/1.0/sprint/${sprintId}/issue`, 'POST', { issues: [issueKey] });
    console.log(`[JIRA] Assigned ${issueKey} to Active Sprint ID ${sprintId}`);
  } catch (err) {}
}

async function searchOpenFailureTickets() {
  const jql = `project = "${JIRA_PROJECT_KEY}" AND statusCategory != Done AND summary ~ "[DEV-FAIL-"`;
  try {
    const result = await jiraApiRequest('/rest/api/3/search/jql', 'POST', { jql });
    return result.issues || [];
  } catch (err) {
    try {
      const result = await jiraApiRequest('/rest/api/3/search', 'POST', { jql });
      return result.issues || [];
    } catch (err2) {
      return [];
    }
  }
}

async function handlePipelineSuccess(shortCommit) {
  console.log('[AUTO-RESOLVE] Pipeline passed! Resolving open failure tickets...');
  const openTickets = await searchOpenFailureTickets();

  for (const ticket of openTickets) {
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
      console.log(`[AUTO-RESOLVE] Resolved ticket ${ticket.key}`);
    } catch (err) {}
  }
}

async function handlePipelineFailure(shortCommit) {
  let failures = [];

  if (fs.existsSync('lint-report.json')) {
    try {
      const lintReport = JSON.parse(fs.readFileSync('lint-report.json', 'utf8'));
      if (Array.isArray(lintReport)) {
        lintReport.filter(file => file.errorCount > 0).forEach(file => {
          file.messages.filter(m => m.severity === 2).forEach(m => {
            failures.push(cleanAndSanitizeText(`[Lint Error] ${file.filePath}:${m.line}:${m.column} - ${m.message}`));
          });
        });
      }
    } catch (e) {}
  }

  if (fs.existsSync('build-error.log')) {
    try {
      const rawBuildLog = fs.readFileSync('build-error.log', 'utf8').trim();
      if (rawBuildLog) {
        const logLines = cleanAndSanitizeText(rawBuildLog).split('\n').slice(-25).join('\n');
        failures.push(`[Build Error Log]\n${logLines}`);
      }
    } catch (e) {}
  }

  if (failures.length === 0) {
    failures.push('[Pipeline Failure] Automated checks failed. See GitHub Actions log output.');
  }

  const failureDetailsText = failures.slice(0, 15).join('\n\n');
  const fingerprint = `[DEV-FAIL-${shortCommit}]`;
  const summaryText = `[Automation Review] Build/Test Failure on develop (${shortCommit})`;

  const aiDiagnosis = await getGeminiAiAnalysis(failureDetailsText);
  const assigneeAccountId = await getJiraAccountId(COMMIT_AUTHOR_EMAIL);
  const activeSprintId = await getActiveSprintId();

  const openTickets = await searchOpenFailureTickets();
  const existingTicket = openTickets.length > 0 ? openTickets[0] : null;

  if (existingTicket) {
    const contentNodes = [
      { type: 'paragraph', content: [{ type: 'text', text: `New failure details recorded for commit ${shortCommit}:` }] },
      { type: 'codeBlock', attrs: { language: 'text' }, content: [{ type: 'text', text: failureDetailsText }] }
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

    if (activeSprintId) await moveIssueToSprint(existingTicket.key, activeSprintId);
  } else {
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
      { type: 'heading', attrs: { level: 3 }, content: [{ type: 'text', text: 'Commit Message' }] },
      { type: 'paragraph', content: [{ type: 'text', text: cleanAndSanitizeText(COMMIT_MSG) || 'No commit message' }] },
      { type: 'heading', attrs: { level: 3 }, content: [{ type: 'text', text: 'Failure Details' }] },
      { type: 'codeBlock', attrs: { language: 'text' }, content: [{ type: 'text', text: failureDetailsText }] }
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
    console.log(`[JIRA] Created ticket: ${created.key}`);

    if (activeSprintId && created.key) {
      await moveIssueToSprint(created.key, activeSprintId);
    }
  }
}

async function main() {
  const shortCommit = COMMIT_SHA ? COMMIT_SHA.substring(0, 7) : 'HEAD';
  if (PIPELINE_STATUS === 'success') {
    await handlePipelineSuccess(shortCommit);
  } else {
    await handlePipelineFailure(shortCommit);
  }
}

main().catch(err => {
  console.error('[ERROR] Jira Bot failed:', err.message);
  process.exit(1);
});
```

---

## 7. Testing & Verification Procedures

### Test Case 1: Intentional Failure & AI Diagnosis
1. Introduce a broken line in `src/app/conditions/page.tsx`:
   ```typescript
   const testBroken = ;
   ```
2. Commit and push: `git commit -am "test: broken build" && git push origin develop`
3. **Verify**:
   - GitHub Actions workflow turns **Red**.
   - A Bug ticket is created in Jira assigned to **Sprint 79**.
   - Ticket description contains the build log + **AI Root-Cause Diagnosis & Code Fix**.

### Test Case 2: Clean Fix & Auto-Resolution
1. Remove `const testBroken = ;` to fix the syntax error.
2. Commit and push: `git commit -am "fix: clean build" && git push origin develop`
3. **Verify**:
   - GitHub Actions workflow turns **Green**.
   - Open Bug ticket in Jira automatically transitions to **`Done`** with a resolution comment.
