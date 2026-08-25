import React, { FC, useRef, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { scale, verticalScale } from 'react-native-size-matters';

type ComponentProps = {
  title?: string;
  isInactive?: boolean | undefined;
};

const Badge: FC<ComponentProps> = ({ isInactive = false, title }) => {
  const [width, setWidth] = useState(0);
  const textRef = useRef(null);
  const paddingHorizontal = 10;
  const badgeWidth = {
    width: scale(paddingHorizontal * 2 + width),
  };

  return (
    <>
      <View style={[styles.badge, badgeWidth]}>
        <Text
          onTextLayout={evetn => {
            setWidth(evetn.nativeEvent.lines[0].width);
          }}
          ref={textRef}
          style={styles.title}
        >
          {title}
        </Text>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  badge: {
    backgroundColor: '#145855',
    height: verticalScale(22),
    justifyContent: 'center',
    borderRadius: scale(50),
  },
  title: {
    fontSize: 10,
    fontWeight: '600',
    lineHeight: scale(12),
    color: '#ffffff',
    textAlign: 'center',
  },
});

export default Badge;
