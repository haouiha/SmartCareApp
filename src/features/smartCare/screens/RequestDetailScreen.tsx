import React, { useMemo } from 'react';
import styled from 'styled-components/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import dayjs from '../../../core/lib/dayjs';
import { useAppSelector } from '../../../core/store/hooks';
import { ScreenSurface } from '../../../shared/components/Screen';
import { SMART_CARE_ROUTES, type SmartCareStackParamList } from '../navigation/routes';

type RequestDetailScreenProps = NativeStackScreenProps<
  SmartCareStackParamList,
  typeof SMART_CARE_ROUTES.REQUEST_DETAIL
>;

const RequestDetailScreen = ({ route }: RequestDetailScreenProps) => {
  const { id } = route.params;
  const item = useAppSelector(state => state.smartCare.items.find(request => request.id === id));

  const createdAt = item?.createdAt;
  const absolute = useMemo(
    () => (createdAt ? dayjs(createdAt).format('DD MMM YYYY, HH:mm') : ''),
    [createdAt],
  );
  const relative = useMemo(() => (createdAt ? dayjs(createdAt).fromNow() : ''), [createdAt]);

  if (!item) {
    return (
      <ScreenSurface edges={['bottom']}>
        <Centered>
          <MissingText>Smart Care request not found.</MissingText>
        </Centered>
      </ScreenSurface>
    );
  }

  return (
    <ScreenSurface edges={['bottom']}>
      <Content>
        <IdBadge>
          <IdText>{item.id}</IdText>
        </IdBadge>

        <FieldLabel>Title</FieldLabel>
        <Title>{item.title}</Title>

        <FieldLabel>Description</FieldLabel>
        <Description>{item.description}</Description>

        <FieldLabel>Created At</FieldLabel>
        <Timestamp>{absolute}</Timestamp>
        <RelativeTime>{relative}</RelativeTime>
      </Content>
    </ScreenSurface>
  );
};

export default RequestDetailScreen;

/* ----------------------------- styled UI ------------------------------ */

const Content = styled.ScrollView.attrs({
  contentContainerStyle: { padding: 20 },
})``;

const Centered = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
`;

const MissingText = styled.Text`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 15px;
`;

const IdBadge = styled.View`
  align-self: flex-start;
  background-color: ${({ theme }) => theme.colors.badgeBg};
  border-radius: 6px;
  padding: 4px 10px;
  margin-bottom: 20px;
`;

const IdText = styled.Text`
  color: ${({ theme }) => theme.colors.primary};
  font-weight: 700;
  font-size: 13px;
`;

const FieldLabel = styled.Text`
  font-size: 12px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.label};
  text-transform: uppercase;
  margin-top: 18px;
  margin-bottom: 4px;
`;

const Title = styled.Text`
  font-size: 20px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`;

const Description = styled.Text`
  font-size: 15px;
  color: ${({ theme }) => theme.colors.textBody};
  line-height: 22px;
`;

const Timestamp = styled.Text`
  font-size: 15px;
  color: ${({ theme }) => theme.colors.textBody};
`;

const RelativeTime = styled.Text`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-top: 2px;
`;
