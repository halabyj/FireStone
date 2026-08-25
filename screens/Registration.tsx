import React, { FC, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  KeyboardTypeOptions,
  Pressable,
} from 'react-native';
import globalStyle from '../assets/styles/globalStyles';
import Input from '../components/Input/Input';
import { scale, verticalScale } from 'react-native-size-matters';
import Header from '../components/Header/Header';
import Button from '../components/Button/Button';
import BackButton from '../components/BackButton/BackButton';

type ComponentProps = {
  navigation: any;
};

const Registration: FC<ComponentProps> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  return (
    <>
      <SafeAreaView style={[globalStyle.backgroundWhite, globalStyle.flex]}>
        <View style={styles.backButton}>
          <BackButton onPress={() => navigation.goBack()} />
        </View>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.container}
        >
          <View style={globalStyle.marginBottom24}>
            <Header type={1} title="Hello, and Welcome" />
          </View>

          <View style={globalStyle.marginBottom24}>
            <Input
              label="First & Last Name"
              onChangeText={(val: string) => setName(val)}
              placeholder="Enter Your Full Name"
              keyboardType="default"
            />
          </View>

          <View style={globalStyle.marginBottom24}>
            <Input
              label="Email"
              onChangeText={(val: string) => setEmail(val)}
              placeholder="Email Address"
              keyboardType="email-address"
            />
          </View>

          <View style={globalStyle.marginBottom24}>
            <Input
              label="Password"
              onChangeText={(val: string) => setPassword(val)}
              secureTextEntry={true}
              keyboardType="default"
              placeholder="******"
            />
          </View>

          <View style={globalStyle.marginBottom24}>
            <Button onPress={() => {}} title="Register!" />
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    marginHorizontal: scale(15),
  },
  registerButton: {
    alignItems: 'center',
  },
  backButton: {
    marginLeft: scale(14),
    marginTop: verticalScale(7),
  },
});

export default Registration;
