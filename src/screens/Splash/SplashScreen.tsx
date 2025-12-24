import { useNavigation } from "@react-navigation/native";
import React, { useEffect, useMemo } from "react";
import {
  View,
  Animated,
  ActivityIndicator,
} from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { styles } from "./styles";

const SplashScreen = (): JSX.Element => {
  const logoOpacity = useMemo(() => new Animated.Value(0), []);
  const logoScale = useMemo(() => new Animated.Value(0), []);
  const navigation = useNavigation<any>();

  const isLoggedIn = useSelector(
    (state: RootState) => state.login.isLoggedIn
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isLoggedIn) {
        navigation.replace("AppStack");
      } else {
        navigation.replace("AuthStack");
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [navigation, isLoggedIn]);

  useEffect(() => {
    Animated.sequence([
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(logoScale, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, [logoOpacity, logoScale]);

  return (
    <View style={styles.container}>
      <Animated.Text
        style={[
          styles.appName,
          {
            opacity: logoOpacity,
            transform: [{ scale: logoScale }],
          },
        ]}
      >
        Todo App
      </Animated.Text>

      <View style={styles.bottomView}>
        <ActivityIndicator
          size="large"
          color="#005ba1"
          style={styles.activityIndicator}
        />
      </View>
    </View>
  );
};

export default SplashScreen;