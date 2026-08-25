import React, { FC } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Header from '../components/Header/Header';

type ComponentProps = {
  name?: string;
};

const Home: FC<ComponentProps> = ({}) => {
  return (
    <>
      <View style={styles.container}>
        <Header type={1} title={'Jordan is Ready'} />
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  title: {
    color: 'red',
    fontSize: 16,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Home;
