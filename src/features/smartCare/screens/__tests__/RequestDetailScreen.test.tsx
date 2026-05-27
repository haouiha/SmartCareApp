import React from 'react';
import RequestDetailScreen from '../RequestDetailScreen';
import {
  renderWithProviders,
  createTestStore,
  mockNavigation,
  mockRoute,
} from '../../../../test-utils/renderWithProviders';

const nav = mockNavigation();

const renderScreen = (id: string, store = createTestStore()) =>
  renderWithProviders(
    <RequestDetailScreen
      navigation={nav as never}
      route={mockRoute({ id }) as never}
    />,
    { store },
  );

describe('RequestDetailScreen', () => {
  it('should display the Smart Care ID badge when given a valid ID', () => {
    const { getByText } = renderScreen('SC-0005');
    expect(getByText('SC-0005')).toBeTruthy();
  });

  it('should display title and description when item exists', () => {
    const { getByText } = renderScreen('SC-0001');
    expect(getByText('Request additional monitors for dev team')).toBeTruthy();
    expect(
      getByText(
        'Three developers on the backend team are currently working with a single monitor. Providing a second monitor per person would significantly improve their productivity.',
      ),
    ).toBeTruthy();
  });

  it('should display field labels when item exists', () => {
    const { getByText } = renderScreen('SC-0002');
    expect(getByText('Title')).toBeTruthy();
    expect(getByText('Description')).toBeTruthy();
    expect(getByText('Created At')).toBeTruthy();
  });

  it('should show not-found message when ID does not exist', () => {
    const { getByText } = renderScreen('SC-9999');
    expect(getByText('Smart Care request not found.')).toBeTruthy();
  });

  it('should not show detail fields when item is not found', () => {
    const { queryByText } = renderScreen('SC-9999');
    expect(queryByText('Title')).toBeNull();
    expect(queryByText('Description')).toBeNull();
  });
});
