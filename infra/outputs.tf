output "resource_group_name" {
  value = module.static_web_app.resource_group_name
}

output "static_web_app_name" {
  value = module.static_web_app.static_web_app_name
}

output "static_web_app_url" {
  value = "https://${module.static_web_app.default_host_name}"
}

output "static_web_app_api_key" {
  description = "Deployment token for the Static Web App."
  value       = module.static_web_app.api_key
  sensitive   = true
}
