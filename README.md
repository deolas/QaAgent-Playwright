# 🚀 QA Agent — From User Stories to Automated Testing

### One user story. A complete, agent-assisted QA workflow.

QA Agent turns a user story into structured test scenarios, browser exploration, Playwright automation, execution results, and a report. It brings the repetitive QA steps together so testers can focus on product quality and risk.

The workflow tests the application described by the story. It does **not** implement application features or fix product defects.

---

## ✨ What the QA Agent Does

| Capability | What happens |
|---|---|
| 🧠 Story analysis | Extracts acceptance criteria, business rules, and testing scope. |
| 🔍 Exploratory testing | Uses a browser to follow key workflows and compare observed behavior with requirements. |
| 📝 Test planning | Creates positive, negative, boundary, navigation, and UI scenarios. |
| 🤖 Automation generation | Creates Playwright tests from the plan and exploration results. |
| ▶️ Cross-browser execution | Runs tests in Chromium, Firefox, and WebKit. |
| 🩹 Test healing | Investigates automation failures and repairs test code where appropriate. |
| 📊 Reporting | Records execution results, coverage, evidence, and discovered defects. |
| 🔗 GitHub publishing | Publishes selected text-based QA artifacts when the GitHub MCP has sufficient permissions. |

Real application failures must remain visible. Tests must not be weakened just to make a product defect appear to pass.

## 🔄 The QA Lifecycle

```text
USER STORY
    ↓
REQUIREMENT ANALYSIS
    ↓
TEST PLAN
    ↓
EXPLORATORY BROWSER TESTING
    ↓
PLAYWRIGHT TEST GENERATION
    ↓
CROSS-BROWSER EXECUTION AND HEALING
    ↓
TEST REPORT AND DEFECTS
    ↓
OPTIONAL GITHUB PUBLISHING
```

The detailed, seven-step instructions are in [`QAEnd2EndPromptFile.md`](./QAEnd2EndPromptFile.md).

## 🚀 Getting Started

### What You Provide

Provide **one Markdown user story**, for example:

```text
user-stories/
└── SCRUM-101-ecommerce-checkout.md
```

Include the story description, acceptance criteria, business rules, application URL, and test-only credentials if authentication is needed. No manually written test plan or automation is required as input.

Use demo or dedicated test accounts only. Never put production credentials, personal information, or secrets in a user story.

### What the Workflow Produces

| Output | Location |
|---|---|
| Test plan | `specs/` |
| Exploratory findings | Test report and plan notes |
| Screenshots | `evidence/` when captured |
| Playwright tests | `tests/<story-name>/` |
| Execution report and defect log | `test-results/` |
| Published artifacts | Configured GitHub repository, when permitted |

### Requirements

- VS Code with GitHub Copilot and support for the configured custom agents.
- Node.js 20 or newer and npm.
- The AI models named in `.github/agents/` must be available to the Copilot runtime.
- The MCP servers listed below, configured in the MCP file used by your host.

Install dependencies and browser binaries:

```powershell
npm install
npx playwright install
```

If a configured agent model is unavailable, choose a model supported by your Copilot runtime or perform that workflow step directly.

## 🛠️ Technology

- **AI agents:** GitHub Copilot custom agents
- **Browser automation:** Playwright
- **MCP servers:** Playwright MCP, Playwright Test MCP, and optionally GitHub MCP
- **Browsers:** Chromium, Firefox, and WebKit
- **Runtime:** Node.js and npm

## 🔌 MCP Server Configuration

The workspace uses two Playwright servers for browser work and test tooling. GitHub MCP is optional until you want to publish.

| MCP server | Type | Required configuration | Purpose |
|---|---|---|---|
| `playwright` | `stdio` | Command `npx`; args `["@playwright/mcp@latest"]` | Browser interaction and exploratory testing. |
| `playwright-test` | `stdio` | Command `npx`; args `["playwright", "run-test-mcp-server"]`; tools `["*"]` | Planner, generator, test runner, and healer tools. |
| `github` | `http` | URL `https://api.githubcopilot.com/mcp/`; tools `["*"]`; bearer token | Repository access and publishing. |

### Example Workspace Configuration

Use the configuration format supported by your MCP host. This redacted example follows the workspace `.mcp.json` structure:

```json
{
  "mcpServers": {
    "playwright": {
      "type": "stdio",
      "command": "npx",
      "args": ["@playwright/mcp@latest"]
    },
    "playwright-test": {
      "type": "stdio",
      "command": "npx",
      "args": ["playwright", "run-test-mcp-server"],
      "tools": ["*"]
    },
    "github": {
      "type": "http",
      "url": "https://api.githubcopilot.com/mcp/",
      "tools": ["*"],
      "headers": {
        "Authorization": "Bearer <YOUR_GITHUB_TOKEN>"
      }
    }
  }
}
```

`<YOUR_GITHUB_TOKEN>` is a placeholder. Store the real token using your MCP host's secret or secure-input mechanism. If your host requires a literal value in a local config file, keep it private. The workspace `.mcp.json` and `.vscode/mcp.json` are ignored by Git; do not remove those protections or publish populated MCP configuration.

### GitHub Token Permissions

For a fine-grained token, select the target repository and grant **Contents: Read and write** plus repository metadata access. A classic token needs the appropriate `repo` scope, especially for private repositories.

Publishing GitHub Actions workflow files under `.github/workflows/` can require additional workflow-specific permission (the `workflow` scope for classic tokens). Grant only what the publishing task needs. After changing credentials or permissions, reconnect the GitHub MCP server and verify write access before publishing.

## ▶️ Run the Checkout Tests

```powershell
npx playwright test tests/saucedemo-checkout --reporter=list
```

The test directory can be changed to the folder generated for your story. The configured Playwright projects cover Chromium, Firefox, and WebKit.

## 📁 Repository Structure

```text
.github/agents/       Planner, generator, and healer agent definitions
user-stories/         User stories supplied to the workflow
specs/                Test plans
tests/                Playwright tests and shared test setup
test-results/         Execution reports (may be gitignored locally)
evidence/             Exploratory screenshots when captured
QAEnd2EndPromptFile.md
                      Complete seven-step workflow instructions
playwright.config.ts  Browser projects and Playwright settings
```

## 🎯 Scope and Publishing Notes

QA Agent tests the application in the story; it does not implement features or repair application defects. A healer should fix automation problems, not hide unmet requirements.

Reports, screenshots, and generated files may be local or excluded from a particular publish operation. GitHub MCP file tools may publish text files but not binary screenshots. Review the selected files before publishing, and always exclude MCP credentials, secrets, generated dependencies, and unrelated local configuration.

### Explore. Plan. Automate. Execute. Report.
**One user story. A complete QA lifecycle.**
