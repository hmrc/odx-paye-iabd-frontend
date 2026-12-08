export interface GovUkLogo {
  brandRefresh?: boolean
  href?: string
  linkClassName?: string
}

export interface ServiceName {
  label?: React.ReactNode
  href?: string
  onClick?: () => void
  onKeyDown?: () => void
}

export interface HeaderProps {
  govUkLogo?: GovUkLogo
  serviceName?: ServiceName | string
  rightSlot?: React.ReactNode
  className?: string
}
