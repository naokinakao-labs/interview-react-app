module "static_web_app" {
  source = "./modules/static-web-app"

  resource_group_name     = local.resource_group_name
  location                = var.location
  static_web_app_name     = local.static_web_app_name
  static_web_app_location = var.static_web_app_location
  sku_tier                = var.sku_tier
  tags                    = local.tags
}
