import React, { useCallback } from 'react';
import styled from 'styled-components/native';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { loginSchema, LoginForm as LoginFormValues } from '../schemas/loginSchema';
import { FormInput } from '../../../shared/components/Form/FormInput';
import { FormLabel } from '../../../shared/components/Form/FormLabel';
import { FormErrorText } from '../../../shared/components/Form/FormErrorText';
import { Button, ButtonText } from '../../../shared/components/Button';
import KeyboardFormView from '../../../shared/components/Form/KeyboardFormView';

interface LoginFormProps {
  onSubmit: (data: LoginFormValues) => void;
}

const LoginForm = ({ onSubmit }: LoginFormProps) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    defaultValues: { identifier: '' },
  });

  const handleSignIn = useCallback(() => handleSubmit(onSubmit)(), [handleSubmit, onSubmit]);

  return (
    <KeyboardFormView>
      <Content>
        <Brand>Smart Care</Brand>
        <Subtitle>Report office issues and request help</Subtitle>

        <FormLabel>National ID or Phone Number</FormLabel>
        <Controller
          control={control}
          name='identifier'
          render={({ field: { onChange, onBlur, value } }) => (
            <FormInput
              $hasError={!!errors.identifier}
              placeholder='13-digit ID or 10-digit phone'
              keyboardType='number-pad'
              returnKeyType='go'
              maxLength={13}
              value={value}
              onBlur={onBlur}
              onChangeText={onChange}
              onSubmitEditing={handleSignIn}
            />
          )}
        />
        {errors.identifier ? (
          <FormErrorText>{errors.identifier.message}</FormErrorText>
        ) : (
          <HintText>Enter 13-digit national ID or 10-digit phone number</HintText>
        )}

        <SignInButton onPress={handleSignIn}>
          <ButtonText>Sign In</ButtonText>
        </SignInButton>
      </Content>
    </KeyboardFormView>
  );
};

export default LoginForm;

/* ----------------------------- styled UI ------------------------------ */

const Content = styled.View`
  flex: 1;
  justify-content: flex-start;
  padding-top: 72px;
  padding-horizontal: 24px;
`;

const Brand = styled.Text`
  font-size: 32px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
`;

const Subtitle = styled.Text`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-top: 4px;
  margin-bottom: 32px;
`;

const HintText = styled.Text`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 12px;
  margin-top: 6px;
`;

const SignInButton = styled(Button)`
  margin-top: 24px;
`;
