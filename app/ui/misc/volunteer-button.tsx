import { LocaleLink } from 'app/i18n/locale-link'
import Button, { ButtonProps } from '@mui/material/Button'
import { useDictionary } from 'app/i18n/use-dictionary'
import { useLanguage } from 'app/i18n/use-language'

type VolunteerButtonProps = {
  disabled?: boolean
  size?: ButtonProps['size']
  variant?: ButtonProps['variant']
}

export const VolunteerButton = ({
  disabled,
  size,
  variant,
}: VolunteerButtonProps) => {
  const t = useDictionary('pages')
  const { pathname } = useLanguage()

  const params = new URLSearchParams()
  const parts = pathname.split('/')

  if (parts.includes('projects')) {
    params.append('p', parts.pop() as string)
  }

  // TODO: Append params to get current project in query
  return (
    <Button
      disabled={disabled}
      disableElevation
      component={LocaleLink}
      size={size}
      to="/volunteer/application"
      variant={variant}
    >
      {t('volunteer.info.button')}
    </Button>
  )
}
