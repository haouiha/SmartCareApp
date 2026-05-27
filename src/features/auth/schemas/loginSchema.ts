import * as yup from 'yup';
import { validateThaiId } from '../utils/thaiIdChecksum';

const digitsOnly = (value?: string) => !!value && /^\d+$/.test(value);

export const loginSchema = yup.object({
  identifier: yup
    .string()
    .required('Please enter your national ID or phone number')
    .test('id-or-phone', 'Enter a valid 13-digit national ID or a 10-digit phone number', value => {
      if (!value) return false;
      if (value.length === 10 && digitsOnly(value)) return true;
      if (value.length === 13 && digitsOnly(value)) return validateThaiId(value);
      return false;
    }),
});

export type LoginForm = yup.InferType<typeof loginSchema>;
