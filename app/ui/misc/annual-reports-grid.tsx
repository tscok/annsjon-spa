import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { annualReports } from 'app/data/reports'
import { useLanguage } from 'app/i18n/use-language'

export const AnnualReportsGrid = () => {
  const { language } = useLanguage()

  const formatSize = (bytes: number) => {
    const megabytes = bytes / 1e6
    return new Intl.NumberFormat(language.dateLocale, {
      maximumFractionDigits: megabytes < 10 ? 1 : 0,
      style: 'unit',
      unit: 'megabyte',
    }).format(megabytes)
  }

  return (
    <Box
      component="ul"
      sx={{
        display: 'grid',
        gap: { xs: 3, sm: 4 },
        gridTemplateColumns: {
          xs: 'repeat(2, 1fr)',
          sm: 'repeat(4, 1fr)',
          md: 'repeat(5, 1fr)',
        },
        listStyle: 'none',
        m: 0,
        mb: 4,
        p: 0,
      }}
    >
      {annualReports.map(({ size, year }) => (
        <li key={year}>
          <Box
            component="a"
            download
            href={`/download/reports/annual-report-${year}.pdf`}
            sx={{
              color: 'inherit',
              display: 'block',
              textDecoration: 'none',
              '& img': { transition: 'transform 150ms ease-out' },
              '@media (hover: hover)': {
                '&:hover img': { transform: 'translateY(-4px)' },
                '&:hover .year': { textDecoration: 'underline' },
              },
            }}
          >
            <Box
              alt=""
              component="img"
              height={566}
              loading="lazy"
              src={`/images/reports/annual-report-${year}.jpg`}
              sx={{
                aspectRatio: '400 / 566',
                bgcolor: 'sand.main',
                boxShadow: 2,
                display: 'block',
                height: 'auto',
                objectFit: 'cover',
                width: '100%',
              }}
              width={400}
            />
            <Typography
              className="year"
              component="span"
              sx={{ display: 'block', mt: 1.5 }}
              variant="h5"
            >
              {year}
            </Typography>
            <Typography
              color="text.secondary"
              component="span"
              sx={{ display: 'block' }}
              variant="body2"
            >
              PDF · {formatSize(size)}
            </Typography>
          </Box>
        </li>
      ))}
    </Box>
  )
}
