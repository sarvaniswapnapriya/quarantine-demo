# Quarantine lane demo

A tiny Playwright project plus three Testkube Test Workflows for the flaky test quarantine post.

- `tests/checkout.spec.ts` has three stable tests and one flaky test tagged `@quarantine` (fails about half the time).
- `testkube/checkout-e2e-gate.yaml` runs everything except `@quarantine` (label `lane: gate`).
- `testkube/checkout-e2e-quarantine.yaml` runs only `@quarantine` (label `lane: quarantine`).
- `testkube/quarantine-lane.yaml` runs every workflow labeled `lane: quarantine`.

## Setup

1. Create a public GitHub repo named `quarantine-demo` and push this folder to it.
2. In the three YAML files, replace `YOUR-USERNAME` with your GitHub username.
3. Install and start a local Kubernetes cluster (Docker running, then `kind create cluster`).
4. Install the Testkube CLI, then run `testkube init demo` and `testkube dashboard`.
5. In the dashboard, create each workflow with "Import from YAML" and paste the file contents, or run
   `testkube create testworkflow -f testkube/<file>.yaml` for each file.
6. Run `checkout-e2e-gate` once (it should pass), then run `quarantine-lane` six to ten times.
