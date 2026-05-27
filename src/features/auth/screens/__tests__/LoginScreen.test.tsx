import React from 'react';
import { act, fireEvent, waitFor } from '@testing-library/react-native';
import LoginScreen from '../LoginScreen';
import { renderWithProviders, createTestStore } from '../../../../test-utils/renderWithProviders';

const renderScreen = () => renderWithProviders(<LoginScreen />);

describe('LoginScreen', () => {
  it('should render identifier input and sign-in button', () => {
    const { getByPlaceholderText, getByText } = renderScreen();
    expect(getByPlaceholderText('13-digit ID or 10-digit phone')).toBeTruthy();
    expect(getByText('Sign In')).toBeTruthy();
  });

  it('should show hint text when no input has been made', () => {
    const { getByText } = renderScreen();
    expect(getByText('Enter 13-digit national ID or 10-digit phone number')).toBeTruthy();
  });

  it('should show validation error when input is too short and form is submitted', async () => {
    const { getByPlaceholderText, getByText } = renderScreen();
    await act(async () => {
      fireEvent.changeText(getByPlaceholderText('13-digit ID or 10-digit phone'), '12345');
    });
    fireEvent.press(getByText('Sign In'));
    await waitFor(() => {
      expect(
        getByText('Enter a valid 13-digit national ID or a 10-digit phone number'),
      ).toBeTruthy();
    });
  });

  it('should dispatch login when a valid 10-digit phone number is submitted', async () => {
    const store = createTestStore();
    const { getByPlaceholderText } = renderWithProviders(<LoginScreen />, { store });
    const input = getByPlaceholderText('13-digit ID or 10-digit phone');
    await act(async () => {
      fireEvent.changeText(input, '0812345678');
    });
    fireEvent(input, 'submitEditing');
    await waitFor(() => {
      expect(store.getState().auth.identifier).toBe('0812345678');
    });
  });
});
