variable "resource_group_name" {
  description = "Name of the resource group."
  type        = string
}

variable "location" {
  description = "Azure region for the resource group."
  type        = string
}

variable "static_web_app_name" {
  description = "Name of the Static Web App."
  type        = string
}

variable "static_web_app_location" {
  description = "Azure region for the Static Web App (only a few regions support it)."
  type        = string

  validation {
    condition     = contains(["westus2", "centralus", "eastus2", "westeurope", "eastasia"], var.static_web_app_location)
    error_message = "Static Web App location must be one of: westus2, centralus, eastus2, westeurope, eastasia."
  }
}

variable "sku_tier" {
  description = "Static Web App SKU (Free or Standard)."
  type        = string
  default     = "Free"

  validation {
    condition     = contains(["Free", "Standard"], var.sku_tier)
    error_message = "sku_tier must be Free or Standard."
  }
}

variable "tags" {
  description = "Tags applied to all resources."
  type        = map(string)
  default     = {}
}
