import styled from 'styled-components/native';

type Variant = 'primary';

export const Button = styled.TouchableOpacity.attrs(({ theme }) => ({
  activeOpacity: theme.opacity.button,
}))<{ variant?: Variant; disabled?: boolean }>`
  background-color: ${({ theme, disabled }) =>
    disabled ? theme.colors.primaryLight : theme.colors.primary};
  border-radius: 8px;
  padding-vertical: 14px;
  align-items: center;
`;

export const ButtonText = styled.Text`
  color: ${({ theme }) => theme.colors.surface};
  font-size: 16px;
  font-weight: 600;
`;
