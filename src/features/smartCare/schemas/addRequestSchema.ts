import * as yup from 'yup';

export const addRequestSchema = yup.object({
  title: yup.string().trim().required('Title is required'),
  description: yup.string().trim().required('Description is required'),
});

export type AddRequestForm = yup.InferType<typeof addRequestSchema>;
