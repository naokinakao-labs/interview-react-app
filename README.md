# Example CRM

React + Vite CRM deployed to Azure Static Web Apps with Terraform.

## Structure

- `app/` — React app
- `infra/` — Terraform (resource group + Static Web App), environments in `infra/envs/{dev,qa,stg,prd}`

## App

```bash
cd app
npm install
npm run dev
VITE_APP_ENV=<env> npm run build   # header shows "Example CRM - <env>" (except prd)
```

## Infra

```bash
cd infra
terraform init -reconfigure -backend-config=envs/<env>/<env>.tfbackend
terraform apply -var-file=envs/<env>/<env>.tfvars
```

## Deploy

```bash
npx @azure/static-web-apps-cli deploy ./app/dist \
  --deployment-token "$(terraform -chdir=infra output -raw static_web_app_api_key)" \
  --env production
```
