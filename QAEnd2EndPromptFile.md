# End-to-End QA Workflow with Natural Language

## Workflow Overview
This prompt guides you through a complete 7-step QA workflow using MCP servers and AI agents to go from user story to committed automated test scripts.

---

## STEP 1: Read User Story

Read `user-stories/SCRUM-101-ecommerce-checkout.md` and summarize the requirements, acceptance criteria, application URL, test credentials, and testing scope.

## STEP 2: Create Test Plan

Use the `playwright-test-planner` agent to read the application URL and test credentials, explore the acceptance-criteria workflows, and create a comprehensive test plan. Cover happy paths, negative validation, edge and boundary cases, navigation, and UI checks. Save the plan as `specs/saucedemo-checkout-test-plan.md`. Each case should have a title, detailed steps, expected results, and test data requirements.

## STEP 3: Perform Exploratory Testing

Read the test plan and manually run each scenario with Playwright MCP browser tools. Verify expected versus actual results, capture screenshots at key states, and record execution results, inconsistencies, missing validations, defects, and evidence.

## STEP 4: Generate Automation Scripts

Use `playwright-test-generator` with the test plan and exploratory findings. Generate Playwright JavaScript test scripts under `tests/saucedemo-checkout/`, using stable selectors and observed wait strategies. Include descriptive names, assertions, hooks, and multiple browser coverage. Run the scripts after generation.

## STEP 5: Execute and Heal Tests

Run all generated scripts. Use `playwright-test-healer` to diagnose and fix test-code failures; rerun after changes. Do not mask actual product defects as passing tests. Document initial and final results, healing changes, and unresolved failures.

## STEP 6: Create Test Report

Write `test-results/SCRUM-101-checkout-test-report.md` with an executive summary, manual and automated results, pass/fail/blocked status, healing summary, defect details, coverage analysis, gaps, and recommendations.

## STEP 7: Commit to Git Repository

Repository: `https://github.com/deolas/QaAgent-Playwright.git`

Publish the relevant QA source and artifacts with a descriptive conventional commit. Exclude secrets, MCP credentials, generated dependencies, and unrelated local configuration. Confirm the GitHub integration has repository write access before publishing.

## Complete Workflow Prompt

Execute these steps in order, reading the user story first and reporting status after each step:

1. Read `user-stories/SCRUM-101-ecommerce-checkout.md` and summarize the requirements.
2. Use `playwright-test-planner` to explore the application and save `specs/saucedemo-checkout-test-plan.md`.
3. Run the plan manually using Playwright browser tools and record evidence and findings.
4. Use `playwright-test-generator` to create tests in `tests/saucedemo-checkout/` using the plan and exploration results.
5. Run the tests and use `playwright-test-healer` to diagnose and fix automation problems while preserving real application failures.
6. Compile the results into `test-results/SCRUM-101-checkout-test-report.md`.
7. Publish the QA artifacts to GitHub, excluding local secrets and credentials.

Provide a final summary with test results, defects, artifacts, and publication status.
