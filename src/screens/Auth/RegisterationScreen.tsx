import React, { useEffect, useState, useCallback } from "react";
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

const RegisterationScreen = () => {
  const { width, height } = useWindowDimensions();
  const dispatch = useDispatch();
  const navigation = useNavigation<any>();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  const isButtonDisabled =
    !email || !password || !confirmPassword || isCreating;

  useEffect(() => {
    if (error) {
      const timer = setTimeout(() => setError(""), 2000);
      return () => clearTimeout(timer);
    }
  }, [error]);

  const getAuthErrorMessage = useCallback((code: string) => {
    switch (code) {
      case "auth/invalid-credential":
        return "Invalid email or password";
      case "auth/wrong-password":
        return "Incorrect password";
      case "auth/user-not-found":
        return "Account not found";
      case "auth/email-already-in-use":
        return "Email already in use";
      case "auth/too-many-requests":
        return "Too many requests";
      case "auth/invalid-email":
        return "Invalid email address";
      case "auth/weak-password":
        return "Password should be at least 6 characters";
      case "auth/network-request-failed":
        return "Network error. Try again";
      default:
        return "Something went wrong. Try again";
    }
  }, []);

  const handleCreateAccount = async () => {
    if (!email.includes("@")) {
      setError("Enter a valid email");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setIsCreating(true);

    try {
      const userCredential =
        await auth().createUserWithEmailAndPassword(
          email.trim(),
          password
        );

      if (userCredential?.user) {
        dispatch(loginSuccess(email.trim()));
        navigation.replace("AppStack");
      } else {
        setError("Account creation failed");
      }
    } catch (err: any) {
      setError(getAuthErrorMessage(err.code));
    } finally {
      setIsCreating(false);
    }
  };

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
        Create Account
      </Text>

      <TextInput
        placeholder="Email"
        value={email}
        placeholderTextColor="#000"
        onChangeText={setEmail}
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

      <TextInput
        placeholder="Confirm Password"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        placeholderTextColor="#000"
        style={styles.input}
        secureTextEntry
      />

      <Text style={styles.error}>{error || " "}</Text>

      <TouchableOpacity
        activeOpacity={0.85}
        style={[
          styles.button,
          isButtonDisabled && styles.disabledButton,
        ]}
        onPress={handleCreateAccount}
        disabled={isButtonDisabled}
      >
        <Text style={styles.buttonText}>
          {isCreating ? "Creating account..." : "Create Account"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => navigation.goBack()}
        style={styles.loginLink}
      >
        <Text style={styles.loginText}>
          Already have an account? Login
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default RegisterationScreen;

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
  loginLink: {
    marginTop: 20,
  },
  loginText: {
    textAlign: "center",
    color: "#005ba1",
    fontSize: 16,
    fontWeight: "500",
  },
});