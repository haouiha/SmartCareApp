import React from 'react';
import { fireEvent, waitFor } from '@testing-library/react-native';
import MainScreen from '../MainScreen';
import {
  renderWithProviders,
  createTestStore,
  mockNavigation,
  mockRoute,
} from '../../../../test-utils/renderWithProviders';
import { SMART_CARE_ROUTES } from '../../navigation/routes';

const buildNav = () => mockNavigation();
const route = mockRoute();

const renderScreen = (nav = buildNav(), store = createTestStore()) =>
  renderWithProviders(<MainScreen navigation={nav as never} route={route as never} />, { store });

describe('MainScreen', () => {
  it('should render search input and search button', () => {
    const { getByPlaceholderText, getByText } = renderScreen();
    expect(getByPlaceholderText('Search by Smart Care ID')).toBeTruthy();
    expect(getByText('Search')).toBeTruthy();
  });

  it('should show list of Smart Care items when items exist', () => {
    const { getByText } = renderScreen();
    expect(getByText('Broken air conditioner in meeting room B')).toBeTruthy();
    expect(getByText('Request additional monitors for dev team')).toBeTruthy();
  });

  it('should show empty state when there are no items', () => {
    const emptyStore = createTestStore({ smartCare: { items: [], counter: 0 } });
    const { getByText } = renderScreen(buildNav(), emptyStore);
    expect(getByText('No Smart Care requests yet.\nTap "+ Add" to create one.')).toBeTruthy();
  });

  it('should navigate to Request Detail when a list item is pressed', () => {
    const nav = buildNav();
    const { getByText } = renderScreen(nav);
    fireEvent.press(getByText('Broken air conditioner in meeting room B'));
    expect(nav.navigate).toHaveBeenCalledWith(SMART_CARE_ROUTES.REQUEST_DETAIL, { id: 'SC-0005' });
  });

  it('should navigate to matching item when search ID is found', () => {
    const nav = buildNav();
    const { getByPlaceholderText, getByText } = renderScreen(nav);
    fireEvent.changeText(getByPlaceholderText('Search by Smart Care ID'), 'SC-0003');
    fireEvent.press(getByText('Search'));
    expect(nav.navigate).toHaveBeenCalledWith(SMART_CARE_ROUTES.REQUEST_DETAIL, { id: 'SC-0003' });
  });

  it('should show error when search ID is not found', () => {
    const { getByPlaceholderText, getByText } = renderScreen();
    fireEvent.changeText(getByPlaceholderText('Search by Smart Care ID'), 'SC-9999');
    fireEvent.press(getByText('Search'));
    expect(getByText('No Smart Care found for "SC-9999"')).toBeTruthy();
  });

  it('should show error when search is submitted empty', () => {
    const { getByText } = renderScreen();
    fireEvent.press(getByText('Search'));
    expect(getByText('Please enter a Smart Care ID')).toBeTruthy();
  });

  it('should navigate to Add Request when FAB is pressed', () => {
    const nav = buildNav();
    const { getByTestId } = renderScreen(nav);
    fireEvent.press(getByTestId('add-btn'));
    expect(nav.navigate).toHaveBeenCalledWith(SMART_CARE_ROUTES.ADD_REQUEST);
  });

  it('should set only headerRight option when rendered', async () => {
    const nav = buildNav();
    renderScreen(nav);
    await waitFor(() => {
      expect(nav.setOptions).toHaveBeenCalledWith(
        expect.objectContaining({ headerRight: expect.any(Function) }),
      );
    });
  });

  it('should dispatch logout when headerRight button is pressed', async () => {
    const nav = buildNav();
    const store = createTestStore({ auth: { identifier: '0812345678' } });
    renderWithProviders(<MainScreen navigation={nav as never} route={route as never} />, { store });
    await waitFor(() => expect(nav.setOptions).toHaveBeenCalled());
    const { headerRight: HeaderRight } = nav.setOptions.mock.calls[0][0] as {
      headerRight: () => React.ReactElement;
    };
    const { getByText } = renderWithProviders(<HeaderRight />);
    fireEvent.press(getByText('Logout'));
    expect(store.getState().auth.identifier).toBeNull();
  });
});
