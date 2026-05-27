import React, { useCallback, useLayoutEffect, useMemo, useState } from 'react';
import { FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import styled from 'styled-components/native';
import { logout } from '../../auth/store/authSlice';
import { useAppDispatch, useAppSelector } from '../../../core/store/hooks';
import RequestCard from '../components/RequestCard';
import { Screen } from '../../../shared/components/Screen';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SMART_CARE_ROUTES, type SmartCareStackParamList } from '../navigation/routes';
import type { SmartCare } from '../store/smartCareSlice';

type MainScreenProps = NativeStackScreenProps<
  SmartCareStackParamList,
  typeof SMART_CARE_ROUTES.MAIN
>;

const MainScreen = ({ navigation }: MainScreenProps) => {
  const dispatch = useAppDispatch();
  const items = useAppSelector(state => state.smartCare.items);

  const [searchId, setSearchId] = useState('');
  const [searchError, setSearchError] = useState<string | null>(null);

  useFocusEffect(useCallback(() => { setSearchError(null); }, []));

  const handleLogout = useCallback(() => dispatch(logout()), [dispatch]);
  const handleNavigateAdd = useCallback(
    () => navigation.navigate(SMART_CARE_ROUTES.ADD_REQUEST),
    [navigation],
  );

  const renderHeaderRight = useCallback(
    () => (
      <TouchableOpacity onPress={handleLogout} style={styles.headerBtn}>
        <HeaderText>Logout</HeaderText>
      </TouchableOpacity>
    ),
    [handleLogout],
  );

  useLayoutEffect(() => {
    navigation.setOptions({ headerRight: renderHeaderRight });
  }, [navigation, renderHeaderRight]);

  const handleSearchChange = useCallback(
    (text: string) => {
      setSearchId(text);
      if (searchError) setSearchError(null);
    },
    [searchError],
  );

  const handleSearch = useCallback(() => {
    const query = searchId.trim();
    if (!query) {
      setSearchError('Please enter a Smart Care ID');
      return;
    }
    const found = items.find(item => item.id.toLowerCase() === query.toLowerCase());
    if (found) {
      setSearchError(null);
      navigation.navigate(SMART_CARE_ROUTES.REQUEST_DETAIL, { id: found.id });
    } else {
      setSearchError(`No Smart Care found for "${query}"`);
    }
  }, [searchId, items, navigation]);

  const renderItem = useCallback(
    ({ item }: { item: SmartCare }) => (
      <RequestCard
        item={item}
        onPress={() => navigation.navigate(SMART_CARE_ROUTES.REQUEST_DETAIL, { id: item.id })}
      />
    ),
    [navigation],
  );

  const listContentStyle = useMemo(
    () => (items.length === 0 ? styles.listContentEmpty : styles.listContent),
    [items.length],
  );

  return (
    <Screen edges={['bottom']}>
      <SearchRow>
        <SearchInput
          placeholder='Search by Smart Care ID'
          value={searchId}
          autoCapitalize='characters'
          onChangeText={handleSearchChange}
          onSubmitEditing={handleSearch}
        />
        <SearchButton onPress={handleSearch}>
          <SearchButtonText>Search</SearchButtonText>
        </SearchButton>
      </SearchRow>
      {searchError && <ErrorText>{searchError}</ErrorText>}

      <FlatList
        data={items}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        contentContainerStyle={listContentStyle}
        ListEmptyComponent={
          <EmptyWrap>
            <EmptyText>{'No Smart Care requests yet.\nTap "+ Add" to create one.'}</EmptyText>
          </EmptyWrap>
        }
      />

      <Fab testID='add-btn' onPress={handleNavigateAdd}>
        <FabText>+ Add</FabText>
      </Fab>
    </Screen>
  );
};

export default MainScreen;

/* ----------------------------- styled UI ------------------------------ */

const HeaderText = styled.Text`
  color: ${({ theme }) => theme.colors.surface};
  font-size: 15px;
  font-weight: 600;
`;

const SearchRow = styled.View`
  flex-direction: row;
  padding: 16px;
  gap: 8px;
`;

const SearchInput = styled.TextInput.attrs(({ theme }) => ({
  placeholderTextColor: theme.colors.placeholder,
}))`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.surface};
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.border};
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 15px;
  color: ${({ theme }) => theme.colors.text};
`;

const SearchButton = styled.TouchableOpacity.attrs(({ theme }) => ({
  activeOpacity: theme.opacity.button,
}))`
  background-color: ${({ theme }) => theme.colors.primary};
  border-radius: 8px;
  padding-horizontal: 18px;
  justify-content: center;
`;

const SearchButtonText = styled.Text`
  color: ${({ theme }) => theme.colors.surface};
  font-weight: 600;
`;

const ErrorText = styled.Text`
  color: ${({ theme }) => theme.colors.danger};
  font-size: 13px;
  padding-horizontal: 16px;
  margin-bottom: 4px;
`;

const EmptyWrap = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
`;

const EmptyText = styled.Text`
  text-align: center;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 14px;
`;

const Fab = styled.TouchableOpacity.attrs(({ theme }) => ({
  activeOpacity: theme.opacity.button,
}))`
  position: absolute;
  bottom: 28px;
  right: 20px;
  background-color: ${({ theme }) => theme.colors.primary};
  border-radius: 28px;
  padding-vertical: 12px;
  padding-horizontal: 20px;
  elevation: 4;
  shadow-color: #000;
  shadow-offset: 0px 2px;
  shadow-opacity: 0.2;
  shadow-radius: 4px;
`;

const FabText = styled.Text`
  color: ${({ theme }) => theme.colors.surface};
  font-size: 15px;
  font-weight: 700;
`;

const styles = StyleSheet.create({
  headerBtn: {
    paddingHorizontal: 4,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  listContentEmpty: {
    flexGrow: 1,
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
});
