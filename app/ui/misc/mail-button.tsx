import Box from '@mui/material/Box'
import Button from '@mui/material/Button'

type MailButtonProps = {
  label: string
  lines: string[]
  subject: string
  to: string
}

export const MailButton = ({ label, lines, subject, to }: MailButtonProps) => {
  const body = encodeURIComponent(lines.join('\r\n'))
  return (
    <Box sx={{ my: 3 }}>
      <Button
        disableElevation
        href={`mailto:${to}?subject=${encodeURIComponent(subject)}&body=${body}`}
        size="large"
        variant="contained"
      >
        {label}
      </Button>
    </Box>
  )
}
