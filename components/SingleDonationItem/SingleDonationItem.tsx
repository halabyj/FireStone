import React, { FC } from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { scale, verticalScale } from 'react-native-size-matters';
import Badge from '../Badge/Badge';
import Header from '../Header/Header';

type ComponentProps = {
  onPress: (val: number) => any;
  donationItemId: number;
  badgeTitle: string;
  uri: string;
  donationTitle: string;
  price: number;
};

const SingleDonationItem: FC<ComponentProps> = ({
  onPress,
  donationItemId,
  badgeTitle,
  uri,
  donationTitle,
  price,
}) => {
  return (
    <>
      <View style={styles.container}>
        <Pressable onPress={() => onPress(donationItemId)}>
          <View>
            <View style={styles.badge}>
              <Badge title={badgeTitle} />
            </View>
            <Image
              resizeMode="cover"
              source={{ uri: uri }}
              style={styles.image}
            />
          </View>
          <View style={styles.donationInformation}>
            <Header
              title={donationTitle}
              type={3}
              color={'#0A043C'}
              numberOfLines={1}
            />
            <View style={styles.price}>
              <Header
                title={'$' + price.toFixed(2)}
                type={3}
                color={'#156CF7'}
              />
            </View>
          </View>
        </Pressable>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'whitesmoke',
    padding: scale(10),
    borderRadius: scale(10),
  },
  image: {
    width: scale(140),
    height: verticalScale(170),
    borderRadius: scale(20),
  },
  badge: {
    position: 'absolute',
    zIndex: 1,
    top: verticalScale(13),
    left: scale(10),
  },
  donationInformation: {
    marginTop: verticalScale(16),
  },
  price: {
    marginTop: verticalScale(5),
  },
});

export default SingleDonationItem;
