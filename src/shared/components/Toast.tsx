import React, { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import styled from 'styled-components/native';

interface ToastProps {
  visible: boolean;
  message: string;
  onHide: () => void;
}

const Toast = ({ visible, message, onHide }: ToastProps) => {
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!visible) return;

    Animated.sequence([
      Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.delay(1600),
      Animated.timing(opacity, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start(() => onHide());
  }, [visible, opacity, onHide]);

  return (
    <Wrapper style={{ opacity }} pointerEvents='none'>
      <Pill>
        <Message>{message}</Message>
      </Pill>
    </Wrapper>
  );
};

export default Toast;

/* ----------------------------- styled UI ------------------------------ */

const Wrapper = styled(Animated.View)`
  position: absolute;
  bottom: 32px;
  left: 0;
  right: 0;
  align-items: center;
`;

const Pill = styled.View`
  background-color: ${({ theme }) => theme.colors.text};
  padding-vertical: 10px;
  padding-horizontal: 20px;
  border-radius: 24px;
`;

const Message = styled.Text`
  color: ${({ theme }) => theme.colors.surface};
  font-size: 14px;
`;
