import MuiTextField from '@mui/material/TextField'

type TextFieldProps = {
  helperText?: string
  id: string
  label: string
  name: string
  onChange?: (value: string) => void
  required?: boolean
  type?: 'email' | 'tel'
  value?: string
}

type YearFieldProps = Omit<TextFieldProps, 'type'>

type TextAreaProps = TextFieldProps & {
  defaultValue?: string
  minRows?: number
}

export const TextField = ({ onChange, value, ...props }: TextFieldProps) => (
  <MuiTextField
    {...props}
    autoComplete="off"
    fullWidth
    onChange={(event) => onChange?.(event.target.value)}
    value={value}
  />
)

export const YearField = ({
  helperText,
  onChange,
  value = '',
  ...props
}: YearFieldProps) => {
  const latest = new Date().getFullYear() - 15
  const hint = `\u2264 ${latest}`
  const tooYoung = (input: string) =>
    input.length === 4 && Number(input) > latest

  return (
    <MuiTextField
      {...props}
      autoComplete="bday-year"
      error={tooYoung(value)}
      fullWidth
      helperText={tooYoung(value) ? hint : helperText}
      onChange={(event) => {
        event.target.setCustomValidity(tooYoung(event.target.value) ? hint : '')
        onChange?.(event.target.value)
      }}
      slotProps={{
        htmlInput: { inputMode: 'numeric', maxLength: 4, pattern: '\\d{4}' },
      }}
      value={value}
    />
  )
}

export const TextArea = ({
  minRows = 3,
  onChange,
  value,
  ...props
}: TextAreaProps) => (
  <MuiTextField
    {...props}
    autoComplete="off"
    fullWidth
    minRows={minRows}
    multiline
    onChange={(event) => onChange?.(event.target.value)}
    value={props.defaultValue ? undefined : value}
  />
)
