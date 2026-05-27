import React, { useCallback } from 'react';
import { useAppDispatch } from '../../../core/store/hooks';
import { login } from '../store/authSlice';
import type { LoginForm } from '../schemas/loginSchema';
import LoginFormComponent from '../components/LoginForm';
import { ScreenSurface } from '../../../shared/components/Screen';

const LoginScreen = () => {
  const dispatch = useAppDispatch();

  const handleLogin = useCallback(
    (data: LoginForm) => dispatch(login(data.identifier)),
    [dispatch],
  );

  return (
    <ScreenSurface>
      <LoginFormComponent onSubmit={handleLogin} />
    </ScreenSurface>
  );
};

export default LoginScreen;
