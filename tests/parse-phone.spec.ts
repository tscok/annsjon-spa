import { expect, test } from '@playwright/test'
import { parsePhone } from '../app/utils/parse-phone'

const cases = [
  ['070 - 209 02 31', '+46702090231'],
  ['0647 - 710 94', '+4664771094'],
  ['(0647) 700 58', '+4664770058'],
  ['+46 (0)70 123 45 67', '+46701234567'],
  ['+46 70-123 45 67', '+46701234567'],
  ['0046 70 123 45 67', '+46701234567'],
  ['+47 22 33 44 55', '+4722334455'],
  ['+44 (0)20 7946 0018', '+442079460018'],
]

for (const [tel, expected] of cases) {
  test(`parsePhone("${tel}")`, () => {
    expect(parsePhone(tel)).toBe(expected)
  })
}
