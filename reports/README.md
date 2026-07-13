# reports/

Generated test-run output. **Everything in this directory except this README is gitignored** and
recreated on every run — never hand-edit or commit anything under it.

| Path (created on demand) | Contents |
|---|---|
| `html-report/` | The Playwright HTML report (`npm run report:show` to open it) |
| `test-results/` | Per-test artifacts: screenshots/videos/traces on failure (`trace: retain-on-failure`) |
| `results/results.json` | Machine-readable JSON summary (for external dashboards/CI parsing) |
| `results/results.xml` | JUnit XML summary (for CI test-result integrations, e.g. GitHub/Jenkins/Azure DevOps) |

See `README-AUTOMATION.md` → "How to generate reports" for the exact commands.
