import styled from 'styled-components/native';

export const FormLabel = styled.Text<{ $spaced?: boolean }>`
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 6px;
  margin-top: ${({ $spaced }) => ($spaced ? '18px' : '0px')};
`;
