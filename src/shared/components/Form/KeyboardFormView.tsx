import React from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, TouchableWithoutFeedback } from 'react-native';
import styled from 'styled-components/native';

interface KeyboardFormViewProps {
  children: React.ReactNode;
}

const KeyboardFormView = ({ children }: KeyboardFormViewProps) => (
  <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
    <KeyboardView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      {children}
    </KeyboardView>
  </TouchableWithoutFeedback>
);

export default KeyboardFormView;

const KeyboardView = styled(KeyboardAvoidingView)`
  flex: 1;
`;
