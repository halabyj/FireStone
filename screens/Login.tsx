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
import { scale } from 'react-native-size-matters';
import Header from '../components/Header/Header';
import Button from '../components/Button/Button';

import { Routes } from '../navigation/Routes';

type ComponentProps = {
  navigation: any;
};

const Login: FC<ComponentProps> = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <>
      <SafeAreaView style={[globalStyle.backgroundWhite, globalStyle.flex]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.container}
        >
          <View style={globalStyle.marginBottom24}>
            <Header type={1} title="Welcome Back!" />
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
            <Button onPress={() => {}} title="Login" />
          </View>

          <Pressable
            style={styles.registerButton}
            onPress={() => navigation.navigate(Routes.Registration)}
          >
            <Header color="#156CF7" type={3} title={"Don't Have An Account?"} />
          </Pressable>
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
});

export default Login;
