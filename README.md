# Example CRM

React + Vite CRM deployed to Azure Static Web Apps with Terraform.

## Structure

- `app/` — React app
- `infra/` — Terraform (resource group + Static Web App), environments in `infra/envs/{dev,qa,stg,prd}`
- `.github/workflows/` — CI/CD pipelines

## App

```bash
cd app
npm install
npm run dev
VITE_APP_ENV=<env> npm run build
```

### Tests

```bash
npm run lint              # oxlint
npm test                  # Vitest unit tests
npm run test:coverage     # with coverage
npm run test:e2e          # Playwright against a local build
BASE_URL=<url> APP_ENV=<env> npm run test:e2e   # against a deployed environment
```

## Infra

State is stored in the `sttfstateinterviewreact` storage account (one container per environment).

```bash
cd infra
export TF_VAR_subscription_id=<subscription-id> TF_VAR_location=eastus2 TF_VAR_static_web_app_location=eastus2
terraform init -reconfigure -backend-config=envs/<env>/<env>.tfbackend
terraform apply -var-file=envs/<env>/<env>.tfvars
```

## CI/CD

Branches are promoted in order through pull requests: `dev → qa → stg → prd`.

| Workflow | Trigger | What it does |
|---|---|---|
| `enforce-branch-flow.yml` | PR to qa/stg/prd | Blocks PRs that skip the promotion order |
| `app.yml` | PR (app changes) | Lint, npm audit, unit tests and build; posts test results and coverage on the PR |
| `terraform.yml` | PR (infra changes) | fmt, TFLint, Trivy, validate and plan; posts the plan on the PR |
| `deploy.yml` | Merge | Single approval in prd, then `terraform apply` followed by the app deploy and post-deploy tests |
| `rollback.yml` | Manual / automatic | Redeploys a previous known-good version of the app |

### Tests and scanning

| Tool | Purpose | Branches |
|---|---|---|
| Vitest + React Testing Library | Unit and component tests | All branches |
| oxlint / npm audit | Linting and vulnerable dependencies | All branches |
| TFLint / Trivy | Terraform linting and misconfiguration scan | All branches |
| Playwright (smoke) | App loads with the right environment title | qa, stg, prd |
| Playwright (E2E) | Main user flows on the deployed app | qa, stg |
| Lighthouse CI | Performance, accessibility, best practices and SEO | stg |

### Rollback

Every deployment that passes its checks is tagged `deploy/<env>/<timestamp>`.

- **Automatic:** if the smoke test fails in prd, the last known-good version is redeployed.
- **Manual:** Actions → **Rollback** → Run workflow, choose the environment and optionally a tag, SHA or branch. Empty means the previous deployed version.

Rollback covers the app only; infrastructure changes are reverted with a PR.

## Manual deploy

```bash
npx @azure/static-web-apps-cli deploy ./app/dist \
  --deployment-token "$(terraform -chdir=infra output -raw static_web_app_api_key)" \
  --env production
```
