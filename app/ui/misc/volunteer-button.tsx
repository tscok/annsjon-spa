import { LocaleLink } from 'app/i18n/locale-link'
import Button, { ButtonProps } from '@mui/material/Button'
import { useDictionary } from 'app/i18n/use-dictionary'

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
