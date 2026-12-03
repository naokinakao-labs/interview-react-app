resource "azurerm_resource_group" "this" {
  name     = var.resource_group_name
  location = var.location
  tags     = var.tags
}

resource "azurerm_static_web_app" "this" {
  name                = var.static_web_app_name
  resource_group_name = azurerm_resource_group.this.name
  location            = var.static_web_app_location
  sku_tier            = var.sku_tier
  sku_size            = var.sku_tier
  tags                = var.tags

  lifecycle {
    ignore_changes = [repository_url, repository_branch]
  }
}
