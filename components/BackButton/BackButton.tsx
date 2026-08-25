import React, { FC } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { scale, verticalScale } from 'react-native-size-matters';

// arrow-circle-left
type ComponentProps = {
  onPress: () => void;
};

const BackButton: FC<ComponentProps> = ({ onPress }) => {
  return (
    <>
      <Pressable onPress={onPress} style={styles.container}>
        <Text>Left</Text>
      </Pressable>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#999',
    width: scale(44),
    height: scale(44),
    borderRadius: scale(26),
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default BackButton;
