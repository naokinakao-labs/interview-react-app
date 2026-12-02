variable "subscription_id" {
  description = "Azure subscription ID to deploy into."
  type        = string
}

variable "project" {
  description = "Project name used in resource names."
  type        = string
}

variable "environment" {
  description = "Deployment environment."
  type        = string

  validation {
    condition     = contains(["dev", "qa", "stg", "prd"], var.environment)
    error_message = "environment must be one of: dev, qa, stg, prd."
  }
}

variable "location" {
  description = "Azure region for the resource group."
  type        = string
}

variable "static_web_app_location" {
  description = "Azure region for the Static Web App."
  type        = string
}

variable "sku_tier" {
  description = "Static Web App SKU (Free or Standard)."
  type        = string
  default     = "Free"
}

variable "tags" {
  description = "Extra tags merged with the default ones."
  type        = map(string)
  default     = {}
}
