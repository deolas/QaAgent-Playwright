# End-to-End QA with Playwright MCP

This repository turns a user story into a documented, explored, and automated end-to-end QA workflow. It contains the QA workflow instructions, Playwright agent definitions, test setup, and generated checkout test artifacts. It does not contain the application under test.

## What You Provide

Provide a single Markdown user story under `user-stories/`, for example:

```text
user-stories/SCRUM-101-ecommerce-checkout.md
```

The story should include:

- Story description and acceptance criteria
- Business rules and relevant technical requirements
- Application URL
- Test-only credentials, if login is required

Use demo or dedicated test accounts only. Do not put production credentials, personal information, or secrets in a story. No separate test plan or automation scripts are required as input.

## What the Workflow Produces

Following `QAEnd2EndPromptFile.md`, the workflow:

1. Summarizes the story and identifies its acceptance criteria and scope.
2. Explores the application and creates a test plan under `specs/`.
3. Performs exploratory browser testing and records findings and evidence.
4. Generates Playwright tests under `tests/<story-name>/`.
5. Runs the suite in Chromium, Firefox, and WebKit; investigates and corrects test issues while retaining real application failures.
6. Writes an execution report under `test-results/`, including results, defects, and coverage.
7. Can publish the selected QA artifacts to the configured GitHub repository when GitHub write access is available.

The workflow tests the application described by the story; it does not implement application features or fix application defects. Reported mismatches should remain visible as failures or documented defects rather than being changed to false passes.

## Requirements

- VS Code with Copilot and support for the configured custom agents.
- Node.js 20 or newer and npm.
- The project dependencies installed with `npm install`.
- Playwright browser binaries installed with `npx playwright install`.
- The models named in `.github/agents/` must be available to the Copilot runtime. If they are not, select supported models or run the affected workflow steps directly.

## MCP Servers

The workspace MCP configuration uses three servers. The two Playwright servers support local exploration and test planning/generation. GitHub is needed only for repository publishing.

| Server | Type | Configuration | Purpose |
|---|---|---|---|
| `playwright` | `stdio` | Command `npx`; args `["@playwright/mcp@latest"]` | General-purpose browser interaction for exploratory testing. |
| `playwright-test` | `stdio` | Command `npx`; args `["playwright", "run-test-mcp-server"]`; tools `["*"]` | Playwright planning, test generation, execution, and healing tools. |
| `github` | `http` | URL `https://api.githubcopilot.com/mcp/`; tools `["*"]` | Read repository information and publish files/commits. Requires GitHub write permission to publish. |

### GitHub Authentication

The GitHub server expects an HTTP `Authorization` header using a GitHub personal access token:

```text
Authorization: Bearer <YOUR_GITHUB_TOKEN>
```

Configure the token through the MCP host's supported secret or secure-input mechanism. If the host requires a literal value in a local config file, keep that file private and never commit or paste the token into chat. For a fine-grained token, select the target repository and grant **Contents: Read and write** (and the required repository metadata access). A classic token generally needs the appropriate `repo` permission, especially for private repositories.

After changing credentials or permissions, reconnect/reload the GitHub MCP server and verify it can access the target repository before publishing. A successful read does not necessarily mean the token has write permission.

### Local MCP Configuration

Use the structure already present in the workspace `.mcp.json` and fill in the GitHub token using your MCP host's secure-value mechanism. A redacted example of the relevant shape is:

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

`<YOUR_GITHUB_TOKEN>` is a placeholder, not a usable token. Do not commit the populated config. The workspace `.mcp.json` and `.vscode/mcp.json` paths are ignored by Git.

## Run the Generated Tests

After installing dependencies and browsers:

```powershell
npm install
npx playwright install
npx playwright test tests/saucedemo-checkout --reporter=list
```

The Playwright configuration defines Chromium, Firefox, and WebKit projects. Replace the test directory with the directory generated for the story you are testing.

## Repository Layout

```text
.github/agents/       Planner, generator, and healer agent definitions
user-stories/         User stories supplied to the workflow
specs/                Generated test plans
tests/                Playwright tests and shared test setup
test-results/         Execution report and generated test output
evidence/             Exploratory screenshots (when captured)
QAEnd2EndPromptFile.md
                      Seven-step workflow instructions
playwright.config.ts  Browser projects and Playwright test settings
```

Test reports and screenshots may be generated locally and are not necessarily part of a GitHub MCP text-file publish. Review the intended files and exclude local secrets and unrelated workspace configuration before publishing.
