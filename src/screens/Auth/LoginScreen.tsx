import React, { FC, useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from "react-native";
import auth from "@react-native-firebase/auth";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../redux/slices/loginSlice";
import { useNavigation } from "@react-navigation/native";

const LoginScreen: FC = () => {
  const { width, height } = useWindowDimensions();
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const isButtonDisabled = !email || !password || isLoading;

  useEffect(() => {
    if (!error) return;
    const timer = setTimeout(() => setError(""), 2000);
    return () => clearTimeout(timer);
  }, [error]);

  const getAuthErrorMessage = useCallback((code: string) => {
    switch (code) {
      case "auth/invalid-credential":
      case "auth/wrong-password":
        return "Invalid email or password";
      case "auth/user-not-found":
        return "Account not found";
      case "auth/email-already-in-use":
        return "Email already in use";
      case "auth/invalid-email":
        return "Invalid email address";
      case "auth/too-many-requests":
        return "Too many attempts. Try later";
      case "auth/network-request-failed":
        return "Network error. Try again";
      default:
        return "Something went wrong";
    }
  }, []);

  const validateForm = () => {
    if (!email.includes("@")) {
      setError("Enter a valid email");
      return false;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return false;
    }
    return true;
  };

  const handleLogin = useCallback(async () => {
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const result = await auth().signInWithEmailAndPassword(
        email.trim(),
        password
      );

      if (result?.user) {
        dispatch(loginSuccess(email.trim()));
        navigation.replace("AppStack");
      }
    } catch (err: any) {
      setError(getAuthErrorMessage(err.code));
    } finally {
      setIsLoading(false);
    }
  }, [email, password, dispatch, navigation, getAuthErrorMessage]);

  return (
    <View
      style={[
        styles.container,
        {
          paddingHorizontal: width * 0.08,
          paddingBottom: height * 0.05,
        },
      ]}
    >
      <Text style={[styles.title, { fontSize: width * 0.08 }]}>
        Login
      </Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        placeholderTextColor="#000"
        style={styles.input}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        placeholderTextColor="#000"
        style={styles.input}
        secureTextEntry
      />

      <Text style={styles.error}>{error || " "}</Text>

      <TouchableOpacity
        style={[
          styles.button,
          isButtonDisabled && styles.disabledButton,
        ]}
        onPress={handleLogin}
        disabled={isButtonDisabled}
        activeOpacity={0.85}
      >
        <Text style={styles.buttonText}>
          {isLoading ? "Logging in..." : "Login"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate("Registeration")}
        style={styles.createAccountBtn}
      >
        <Text style={styles.createAccountText}>
          Create a new account
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
    color: "#005ba1",
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
    fontSize: 16,
    color: "#000",
  },
  error: {
    color: "red",
    textAlign: "center",
    marginBottom: 10,
    minHeight: 22,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#005ba1",
    padding: 14,
    borderRadius: 8,
    marginTop: 10,
    alignItems: "center",
  },
  disabledButton: {
    opacity: 0.5,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 17,
  },
  createAccountBtn: {
    marginTop: 20,
  },
  createAccountText: {
    textAlign: "center",
    color: "#005ba1",
    fontSize: 16,
    fontWeight: "500",
  },
});
