import { SubmitEvent, useMemo } from 'react'
import { useNavigate } from 'react-router'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import Typography from '@mui/material/Typography'
import { useDictionary } from 'app/i18n/use-dictionary'
import { useForm } from 'app/form/use-form'
import { useHydrated } from 'app/hooks/use-hydrated'
import { useLanguage } from 'app/i18n/use-language'
import {
  Autocomplete,
  Checkbox,
  Fieldset,
  Select,
  TextArea,
  TextField,
  YearField,
} from 'app/ui/form'
import { H1 } from 'app/ui/text/heading'
import { countryCodes } from 'app/data/countries'
import { FormState } from './form-state'

export const Form = () => {
  const t = useDictionary('form')
  const navigate = useNavigate()
  const { language, localizePath } = useLanguage()
  const { onSubmit, onUpdate, state, status } = useForm<FormState>()
  const hydrated = useHydrated()
  const countries = useMemo(() => {
    const names = new Intl.DisplayNames(language.locale, { type: 'region' })
    return countryCodes
      .map((code) => names.of(code) ?? code)
      .sort((a, b) => a.localeCompare(b, language.locale))
  }, [language.locale])

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    await onSubmit(new FormData(event.currentTarget))
    navigate(localizePath('/volunteer/application/sent'), { replace: true })
  }

  return (
    <form onSubmit={handleSubmit}>
      <meta name="description" content={t('description')} />
      <H1>{t('title')}</H1>
      {/* The pre-rendered form can't be used until it is hydrated: hydration
          would reset what was typed, and an early click would submit it
          without the app. */}
      <Box
        component="fieldset"
        disabled={!hydrated}
        sx={{ border: 0, m: 0, minWidth: 0, p: 0 }}
      >
        {/* Honeypot: service.php rejects the application if this is filled in.
          Moved off-screen rather than display: none, which some bots skip,
          and named so browser autofill leaves it alone. */}
        <Box aria-hidden sx={{ position: 'absolute', left: '-10000px' }}>
          <input autoComplete="off" name="extra" tabIndex={-1} type="text" />
        </Box>
        <Stack spacing={{ xs: 2, md: 4 }}>
          <Fieldset>
            <TextField
              id="fname-text-field"
              label={t('first-name')}
              name="fname"
              onChange={(value) => onUpdate('fname', value)}
              required
              value={state.fname}
            />
            <TextField
              id="lname-text-field"
              label={t('last-name')}
              name="lname"
              onChange={(value) => onUpdate('lname', value)}
              required
              value={state.lname}
            />
          </Fieldset>
          <Fieldset>
            <Select
              label={t('gender')}
              name="gender"
              onChange={(value) => onUpdate('gender', value)}
              options={[
                { label: t('gender.female'), value: 'female' },
                { label: t('gender.male'), value: 'male' },
                { label: t('gender.other'), value: 'other' },
              ]}
              value={state.gender}
            />
            <YearField
              id="dob-year-field"
              label={t('dob')}
              name="birth"
              onChange={(value) => onUpdate('birth', value)}
              value={state.birth}
            />
          </Fieldset>
          <TextArea
            helperText={t('about.hint')}
            id="about-text-area"
            label={t('about')}
            name="about"
            onChange={(value) => onUpdate('about', value)}
            required
            value={state.about}
          />
          <TextArea
            helperText={t('timeframe.hint')}
            id="timeframe-text-area"
            label={t('timeframe')}
            minRows={2}
            name="timeframe"
            onChange={(value) => onUpdate('timeframe', value)}
            value={state.timeframe}
          />
          <Fieldset>
            <TextField
              id="email-text-field"
              label={t('email')}
              name="email"
              onChange={(value) => onUpdate('email', value)}
              required
              type="email"
              value={state.email}
            />
            <TextField
              id="phone-text-field"
              label={t('phone')}
              name="phone"
              onChange={(value) => onUpdate('phone', value)}
              type="tel"
              value={state.phone}
            />
          </Fieldset>
          <Fieldset>
            <Autocomplete
              label={t('country')}
              name="country"
              onChange={(value) => onUpdate('country', value)}
              options={countries}
            />
            <TextField
              id="city-text-field"
              label={t('city')}
              name="city"
              onChange={(value) => onUpdate('city', value)}
              value={state.city}
            />
          </Fieldset>
          <Fieldset>
            <Checkbox
              checked={state.car}
              label={t('car')}
              name="car"
              onChange={(value) => onUpdate('car', value)}
            />
            <Checkbox
              checked={state.driver}
              label={t('driver')}
              name="driver"
              onChange={(value) => onUpdate('driver', value)}
            />
          </Fieldset>
        </Stack>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={{ xs: 2 }}
          sx={{ justifyContent: 'space-between', mt: 2 }}
        >
          <Typography component="span" variant="body2">
            {t('mandatory-fields')}
          </Typography>
          <Button
            disabled={!hydrated || status !== 'idle'}
            size="large"
            type="submit"
            variant="contained"
          >
            {t('submit')}
          </Button>
        </Stack>
      </Box>
    </form>
  )
}
