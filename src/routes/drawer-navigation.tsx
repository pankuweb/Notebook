import React, { FC, useCallback } from "react";
import {
  createDrawerNavigator,
  DrawerContentScrollView,
  DrawerContentComponentProps,
} from "@react-navigation/drawer";
import { View, TouchableOpacity, Text } from "react-native";
import Icon from "react-native-vector-icons/Feather";
import BackIcon from "react-native-vector-icons/Ionicons";
import { useDispatch, useSelector } from "react-redux";
import auth from "@react-native-firebase/auth";

import { drawerItems } from "../constants";
import styles from "./styles";
import { RootState } from "../redux/store";
import { logout } from "../redux/slices/loginSlice";

const Drawer = createDrawerNavigator();


const CustomDrawerContent: FC<DrawerContentComponentProps> = (props) => {
  const email = useSelector(
    (state: RootState) => state.login.email
  );

  return (
    <DrawerContentScrollView {...props}>
      <View style={styles.drawerHeader}>
        <Text style={styles.logo}>Todo App</Text>

        <Text style={styles.welcomeText}>Welcome</Text>

        {!!email && (
          <Text style={styles.welcomeText}>{email}</Text>
        )}
      </View>

      <View style={styles.separator} />

      <View style={styles.versionContainer}>
        <Text style={styles.versionText}>Version 1.0.0</Text>
      </View>
    </DrawerContentScrollView>
  );
};


const DrawerNavigation: FC = () => {
  const dispatch = useDispatch();

  const handleLogout = useCallback(
    async (navigation: any) => {
      try {
        await auth().signOut();
        dispatch(logout());

        navigation.reset({
          index: 0,
          routes: [{ name: "AuthStack" }],
        });
      } catch (error) {
        console.error("Logout failed:", error);
      }
    },
    [dispatch]
  );

  const renderHeaderLeft = useCallback(
    (navigation: any, isDashboard: boolean) => (
      <TouchableOpacity
        onPress={() =>
          isDashboard
            ? navigation.openDrawer()
            : navigation.goBack()
        }
        style={styles.headerLeft}
      >
        {isDashboard ? (
          <Icon name="menu" size={25} color="#fff" />
        ) : (
          <BackIcon name="arrow-back" size={25} color="#fff" />
        )}
      </TouchableOpacity>
    ),
    []
  );

  return (
    <Drawer.Navigator
      drawerContent={(props) => (
        <CustomDrawerContent {...props} />
      )}
      screenOptions={{
        headerStyle: styles.header,
        headerTintColor: "#fff",
        headerTitleStyle: styles.headerTitle,
        headerTitleAlign: "center",

        drawerStyle: styles.drawer,
        drawerActiveTintColor: "#005ba1",
        drawerInactiveTintColor: "#005ba1",
        drawerLabelStyle: styles.drawerLabel,
        drawerItemStyle: styles.drawerItem,
      }}
    >
      {drawerItems.map((item) => (
        <Drawer.Screen
          key={item.name}
          name={item.name}
          component={item.component}
          options={({ navigation }) => ({
            headerTitle: item.title,

            drawerItemStyle: item.hideFromDrawer
              ? { display: "none" }
              : undefined,

            headerLeft: () =>
              renderHeaderLeft(
                navigation,
                item.name === "Dashboard"
              ),

            headerRight: () => (
              <TouchableOpacity
                onPress={() => handleLogout(navigation)}
                style={styles.headerRight}
                accessibilityRole="button"
                accessibilityLabel="Logout"
              >
                <Icon
                  name="log-out"
                  size={22}
                  color="#fff"
                />
              </TouchableOpacity>
            ),

            drawerLabel: item.hideFromDrawer
              ? undefined
              : ({ color }) => (
                  <View style={styles.drawerLabelContainer}>
                    <Icon
                      name={item.icon}
                      size={23}
                      color={color}
                    />
                    <View style={styles.iconSpacing} />
                    <Text
                      style={[
                        styles.drawerLabelText,
                        { color },
                      ]}
                    >
                      {item.title}
                    </Text>
                  </View>
                ),
          })}
        />
      ))}
    </Drawer.Navigator>
  );
};

export default DrawerNavigation;