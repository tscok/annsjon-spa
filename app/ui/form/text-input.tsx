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
  const year = new Date().getFullYear()
  const min = year - 100
  const max = year - 16
  const range = `${min}\u2013${max}`
  const outOfRange = (input: string) =>
    input.length === 4 && (Number(input) < min || Number(input) > max)

  return (
    <MuiTextField
      {...props}
      autoComplete="bday-year"
      error={outOfRange(value)}
      fullWidth
      helperText={outOfRange(value) ? range : helperText}
      onChange={(event) => {
        event.target.setCustomValidity(
          outOfRange(event.target.value) ? range : '',
        )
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
