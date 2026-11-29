import { forwardRef } from 'react'
import { Link, LinkProps } from 'react-router-dom'
import { useLanguage } from './use-language'

export const LocaleLink = forwardRef<HTMLAnchorElement, LinkProps>(
  ({ to, ...props }, ref) => {
    const { localizePath } = useLanguage()
    const localizedTo = typeof to === 'string' ? localizePath(to) : to
    return <Link ref={ref} to={localizedTo} {...props} />
  }
)
