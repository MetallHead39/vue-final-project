export interface SelectOption {
  value: string
  label: string
}

export interface BaseSelectProps {
  modelValue: string
  options: SelectOption[]
  placeholder?: string
  disabled?: boolean
  id?: string
  label?: string
  error?: string
  ariaLabel?: string
}

export type BadgeVariant = 'default' | 'success' | 'warning' | 'danger' | 'info'

export interface BaseBadgeProps {
  variant?: BadgeVariant
}
