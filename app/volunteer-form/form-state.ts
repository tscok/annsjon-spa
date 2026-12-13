export type FormState = {
  fname: string
  lname: string
  gender: 'female' | 'male' | 'other' | null
  birth: string
  about: string
  timeframe: string
  email: string
  phone: string
  city: string
  country: string
  car: boolean
  driver: boolean
}

export const formState: FormState = {
  fname: '',
  lname: '',
  gender: null,
  birth: '',
  about: '',
  timeframe: '',
  email: '',
  phone: '',
  city: '',
  country: '',
  car: false,
  driver: false,
}
