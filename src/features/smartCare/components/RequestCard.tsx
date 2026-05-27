import React from 'react';
import styled from 'styled-components/native';
import dayjs from '../../../core/lib/dayjs';
import type { SmartCare } from '../store/smartCareSlice';

interface RequestCardProps {
  item: SmartCare;
  onPress: () => void;
}

const RequestCard = ({ item, onPress }: RequestCardProps) => (
  <Card onPress={onPress}>
    <CardId>{item.id}</CardId>
    <CardTitle numberOfLines={1}>{item.title}</CardTitle>
    <CardTime>{dayjs(item.createdAt).fromNow()}</CardTime>
  </Card>
);

export default RequestCard;

/* ----------------------------- styled UI ------------------------------ */

const Card = styled.TouchableOpacity.attrs(({ theme }) => ({
  activeOpacity: theme.opacity.card,
}))`
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: 10px;
  padding: 16px;
  margin-bottom: 10px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.cardBorder};
`;

const CardId = styled.Text`
  font-size: 12px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 4px;
`;

const CardTitle = styled.Text`
  font-size: 15px;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 4px;
`;

const CardTime = styled.Text`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
`;
