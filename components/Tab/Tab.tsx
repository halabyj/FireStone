import React, { FC, useRef, useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { scale, verticalScale } from 'react-native-size-matters';

type ComponentProps = {
  isInactive: boolean;
  onPress: (value: string | number) => void;
  tabId: string | number;
  title: string;
};

const Tab: FC<ComponentProps> = ({ isInactive, onPress, tabId, title }) => {
  const [width, setWidth] = useState(0);
  const textRef = useRef(null);
  const paddingHorizontal = 33;
  const tabWidth = {
    width: scale(paddingHorizontal * 2 + width),
  };
  return (
    <>
      <Pressable
        style={[styles.tab, isInactive && styles.inactiveTab, tabWidth]}
        onPress={() => onPress(tabId)}
      >
        <Text
          onTextLayout={event => {
            setWidth(event.nativeEvent.lines[0].width);
          }}
          ref={textRef}
          style={[styles.title, isInactive && styles.inactiveTitle]}
        >
          {title}
        </Text>
      </Pressable>
    </>
  );
};

const styles = StyleSheet.create({
  tab: {
    backgroundColor: '#2979F2',
    height: verticalScale(50),
    justifyContent: 'center',
    borderRadius: scale(50),
  },
  inactiveTab: {
    backgroundColor: '#F3F5F9',
  },
  title: {
    fontSize: 14,
    fontWeight: '500',
    lineHeight: 17,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  inactiveTitle: {
    color: '#79869F',
  },
});

export default Tab;
