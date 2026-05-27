import styled from 'styled-components/native';

export const FormInput = styled.TextInput.attrs(({ theme }) => ({
  placeholderTextColor: theme.colors.placeholder,
}))<{ $hasError?: boolean }>`
  border-width: 1px;
  border-color: ${({ theme, $hasError }) =>
    $hasError ? theme.colors.danger : theme.colors.border};
  border-radius: 8px;
  padding: 12px 14px;
  font-size: 16px;
  color: ${({ theme }) => theme.colors.text};
`;

export const FormTextArea = styled(FormInput)`
  height: 140px;
  text-align-vertical: top;
`;
