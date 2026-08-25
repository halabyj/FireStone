import React, { FC } from 'react';
import { View, Text, StyleSheet } from 'react-native';

type ComponentProps = {
  title: string;
  type: number;
  color?: string;
  numberOfLines?: number;
};

const Header: FC<ComponentProps> = ({
  title,
  type,
  color = 'chocolate',
  numberOfLines = 1,
}) => {
  const styleToApply = () => {
    switch (type) {
      case 1:
        return styles.title1;
      case 2:
        return styles.title2;
      case 3:
        return styles.title3;
    }
  };
  return (
    <>
      <View>
        <Text
          numberOfLines={numberOfLines}
          style={[styleToApply(), color && { color: color }]}
        >
          {title}
        </Text>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  title1: {
    fontSize: 24,
    lineHeight: 29,
    fontWeight: '600',
  },
  title2: {
    fontSize: 18,
    lineHeight: 22,
    fontWeight: '600',
  },
  title3: {
    fontSize: 16,
    lineHeight: 19,
    fontWeight: '600',
  },
});

export default Header;
