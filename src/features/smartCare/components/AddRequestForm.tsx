import React, { useCallback, useRef } from 'react';
import { TextInput } from 'react-native';
import styled from 'styled-components/native';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { addRequestSchema } from '../schemas/addRequestSchema';
import type { AddRequestForm as AddRequestFormValues } from '../schemas/addRequestSchema';
import { FormInput, FormTextArea } from '../../../shared/components/Form/FormInput';
import { FormLabel } from '../../../shared/components/Form/FormLabel';
import { FormErrorText } from '../../../shared/components/Form/FormErrorText';
import { Button, ButtonText } from '../../../shared/components/Button';
import KeyboardFormView from '../../../shared/components/Form/KeyboardFormView';

interface AddRequestFormProps {
  onSubmit: (data: AddRequestFormValues) => void;
}

const AddRequestForm = ({ onSubmit }: AddRequestFormProps) => {
  const descriptionRef = useRef<TextInput>(null);
  const handleFocusDescription = useCallback(() => descriptionRef.current?.focus(), []);

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<AddRequestFormValues>({
    resolver: yupResolver(addRequestSchema),
    mode: 'onChange',
    defaultValues: { title: '', description: '' },
  });

  const handleSubmitForm = useCallback(() => handleSubmit(onSubmit)(), [handleSubmit, onSubmit]);

  return (
    <KeyboardFormView>
      <Form>
        <FormLabel>Title</FormLabel>
        <Controller
          control={control}
          name='title'
          render={({ field: { onChange, onBlur, value } }) => (
            <FormInput
              $hasError={!!errors.title}
              placeholder='Short summary of the issue'
              returnKeyType='next'
              submitBehavior='submit'
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
              onSubmitEditing={handleFocusDescription}
            />
          )}
        />
        {errors.title && <FormErrorText>{errors.title.message}</FormErrorText>}

        <FormLabel $spaced>Description</FormLabel>
        <Controller
          control={control}
          name='description'
          render={({ field: { onChange, onBlur, value } }) => (
            <FormTextArea
              ref={descriptionRef}
              $hasError={!!errors.description}
              placeholder='Describe the problem in detail'
              multiline
              returnKeyType='done'
              submitBehavior='blurAndSubmit'
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
            />
          )}
        />
        {errors.description && <FormErrorText>{errors.description.message}</FormErrorText>}

        <SubmitButton disabled={!isValid} onPress={handleSubmitForm}>
          <ButtonText>Submit</ButtonText>
        </SubmitButton>
      </Form>
    </KeyboardFormView>
  );
};

export default AddRequestForm;

/* ----------------------------- styled UI ------------------------------ */

const Form = styled.ScrollView.attrs({
  contentContainerStyle: { padding: 20 },
  keyboardShouldPersistTaps: 'handled',
})``;

const SubmitButton = styled(Button)`
  margin-top: 28px;
`;
