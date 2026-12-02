output "resource_group_name" {
  value = azurerm_resource_group.this.name
}

output "static_web_app_id" {
  value = azurerm_static_web_app.this.id
}

output "static_web_app_name" {
  value = azurerm_static_web_app.this.name
}

output "default_host_name" {
  value = azurerm_static_web_app.this.default_host_name
}

output "api_key" {
  value     = azurerm_static_web_app.this.api_key
  sensitive = true
}
