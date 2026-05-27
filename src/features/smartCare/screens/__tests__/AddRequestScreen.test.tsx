import React from 'react';
import { act, fireEvent, waitFor } from '@testing-library/react-native';
import AddRequestScreen from '../AddRequestScreen';
import {
  renderWithProviders,
  createTestStore,
  mockNavigation,
  mockRoute,
} from '../../../../test-utils/renderWithProviders';
import { SMART_CARE_ROUTES } from '../../navigation/routes';

const route = mockRoute<Record<string, never>>();

const renderScreen = (nav = mockNavigation(), store = createTestStore()) =>
  renderWithProviders(
    <AddRequestScreen
      navigation={nav as never}
      route={route as never}
    />,
    { store },
  );

describe('AddRequestScreen', () => {
  it('should render title input, description input, and submit button', () => {
    const { getByPlaceholderText, getByText } = renderScreen();
    expect(getByPlaceholderText('Short summary of the issue')).toBeTruthy();
    expect(getByPlaceholderText('Describe the problem in detail')).toBeTruthy();
    expect(getByText('Submit')).toBeTruthy();
  });

  it('should show validation error when title is empty on submit', async () => {
    const { getByPlaceholderText, getByText } = renderScreen();
    await act(async () => {
      fireEvent.changeText(getByPlaceholderText('Short summary of the issue'), '');
      fireEvent.changeText(getByPlaceholderText('Describe the problem in detail'), 'Some description');
    });
    fireEvent.press(getByText('Submit'));
    await waitFor(() => {
      expect(getByText('Title is required')).toBeTruthy();
    });
  });

  it('should show validation error when description is empty on submit', async () => {
    const { getByPlaceholderText, getByText } = renderScreen();
    await act(async () => {
      fireEvent.changeText(getByPlaceholderText('Short summary of the issue'), 'Some title');
      fireEvent.changeText(getByPlaceholderText('Describe the problem in detail'), '');
    });
    fireEvent.press(getByText('Submit'));
    await waitFor(() => {
      expect(getByText('Description is required')).toBeTruthy();
    });
  });

  it('should dispatch addRequest and navigate back when form is valid', async () => {
    const nav = mockNavigation();
    const store = createTestStore();
    const { getByPlaceholderText, getByText } = renderScreen(nav, store);
    await act(async () => {
      fireEvent.changeText(getByPlaceholderText('Short summary of the issue'), 'Broken printer');
      fireEvent.changeText(
        getByPlaceholderText('Describe the problem in detail'),
        'The printer on floor 4 is jammed.',
      );
    });
    fireEvent.press(getByText('Submit'));
    await waitFor(() => {
      const items = store.getState().smartCare.items;
      expect(items[0].title).toBe('Broken printer');
      expect(items[0].description).toBe('The printer on floor 4 is jammed.');
      expect(nav.goBack).toHaveBeenCalled();
    });
  });

  it('should assign an incremented ID when request is added', async () => {
    const store = createTestStore();
    const { getByPlaceholderText, getByText } = renderScreen(mockNavigation(), store);
    await act(async () => {
      fireEvent.changeText(getByPlaceholderText('Short summary of the issue'), 'New issue');
      fireEvent.changeText(getByPlaceholderText('Describe the problem in detail'), 'Details here');
    });
    fireEvent.press(getByText('Submit'));
    await waitFor(() => {
      expect(store.getState().smartCare.items[0].id).toBe('SC-0006');
    });
  });
});
