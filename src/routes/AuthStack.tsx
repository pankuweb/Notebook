import React, { FC, memo } from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "../screens/Auth/LoginScreen";
import RegisterationScreen from "../screens/Auth/RegisterationScreen";

export type AuthStackParamList = {
  Login: undefined;
  Registeration: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

const AuthStack: FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="Login"
    >
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen
        name="Registeration"
        component={RegisterationScreen}
      />
    </Stack.Navigator>
  );
};

export default memo(AuthStack);