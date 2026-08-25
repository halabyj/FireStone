import { createStackNavigator } from '@react-navigation/stack';

import { Routes, RootStackParamList } from './Routes.tsx';

import Home from '../screens/Home.tsx';
import Login from '../screens/Login.tsx';
import Registration from '../screens/Registration.tsx';

const Stack = createStackNavigator<RootStackParamList>();

const MainNavigation = () => {
  return (
    <Stack.Navigator
      initialRouteName={Routes.Login}
      screenOptions={{ header: () => null, headerShown: false }}
    >
      <Stack.Screen name={Routes.Login} component={Login} />
      <Stack.Screen name={Routes.Registration} component={Registration} />
    </Stack.Navigator>
  );
};

export default MainNavigation;
