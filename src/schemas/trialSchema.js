import * as yup from 'yup';

export const bookTrialSchema = yup.object({
  reason: yup.string().required('Please select your main reason for learning'),
  fullName: yup
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .required('Full name is required'),
  email: yup
    .string()
    .trim()
    .email('Enter a valid email address')
    .required('Email is required'),
  phone: yup
    .string()
    .trim()
    .matches(/^\+?[0-9\s\-()]{7,20}$/, 'Enter a valid phone number')
    .required('Phone number is required'),
});