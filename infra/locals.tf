locals {
  name_suffix = "${var.project}-${var.environment}"

  resource_group_name = "rg-${local.name_suffix}"
  static_web_app_name = "stapp-${local.name_suffix}"

  tags = merge(
    {
      project     = var.project
      environment = var.environment
      managed_by  = "terraform"
    },
    var.tags,
  )
}
