import React, { FC } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { scale, verticalScale } from 'react-native-size-matters';

type ComponentProps = {
  isDisabled?: boolean;
  title: string;
  onPress: () => void;
};

const Button: FC<ComponentProps> = ({ isDisabled = false, onPress, title }) => {
  return (
    <>
      <Pressable
        disabled={isDisabled}
        style={[styles.button, isDisabled && styles.disabled]}
        onPress={() => onPress()}
      >
        <Text style={styles.title}>{title}</Text>
      </Pressable>
    </>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#2979F2',
    height: verticalScale(55),
    justifyContent: 'center',
    borderRadius: scale(50),
  },
  disabled: {
    opacity: 0.5,
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 19,
    color: '#ffffff',
    textAlign: 'center',
  },
});

export default Button;
