import React, { FC, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  KeyboardTypeOptions,
} from 'react-native';
import { verticalScale } from 'react-native-size-matters';

type ComponentProps = {
  label: string;
  placeholder?: string;
  onChangeText: (val: string) => void;
  keyboardType?: KeyboardTypeOptions;
  secureTextEntry?: boolean;
};

const Input: FC<ComponentProps> = ({
  label,
  placeholder,
  onChangeText,
  keyboardType,
  secureTextEntry = false,
}) => {
  const [value, setValue] = useState('');

  return (
    <>
      <View>
        <Text style={styles.label}>{label}</Text>
        <TextInput
          style={styles.input}
          value={value}
          onChangeText={val => {
            setValue(val);
            onChangeText(val);
          }}
          placeholder={placeholder}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
        />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  label: {
    fontWeight: 400,
    fontSize: 18,
    lineHeight: 30,
    color: '#36455A',
  },
  input: {
    paddingVertical: verticalScale(8),
    borderBottomWidth: 1,
    borderColor: 'rgba(167, 167, 167, 0.5)',
  },
});

export default Input;
