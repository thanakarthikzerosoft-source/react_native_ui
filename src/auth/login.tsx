import { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import createStyles from "../component/style";
import { FontAwesome } from "@expo/vector-icons";

export default function Login({ navigation }: any) {
  const { theme } = useTheme();
  const styles = createStyles(theme);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // const handleLogin = async () => {
  //     setError('');
  //     setLoading(true);

  //     // Simple validation
  //     if (!email.trim() || !password.trim()) {
  //         setError('Please fill in all fields');
  //         setLoading(false);
  //         return;
  //     }

  //     // Check hardcoded credentials
  //     if (email === 'admin@gmail.com' && password === 'admin@123') {
  //         const mockUser = {
  //             email: 'admin@gmail.com',
  //             name: 'Admin User',
  //             role: 'admin',
  //         };

  //         await AsyncStorage.setItem('token', 'dummy-token-123');
  //         await AsyncStorage.setItem('user', JSON.stringify(mockUser));

  //         navigation.replace('Tabs');
  //     } else {
  //         setError('Invalid email or password');
  //     }

  //     setLoading(false);
  // };
  const { login } = useAuth();

  const handleLogin = async () => {
    console.log("login working");
    setError("");
    setLoading(true);

    if (!email.trim() || !password.trim()) {
      setError("Please fill in all fields");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("https://api.zsstroe.zerosoft.in/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed");
        setLoading(false);
        return;
        console.log("login not working");
      }

      // ✅ Save token & user using AuthContext
      await login(data.token, data.user);
      console.log("login tab working");
      navigation.replace("Tabs");
    } catch (error) {
      setError("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Login</Text>
        <Text style={styles.subtitle}>Welcome back!</Text>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity
          style={styles.loginButton}
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.loginText}>Login</Text>
          )}
        </TouchableOpacity>

        <Text style={styles.footerText}>
          Don't have an account?{" "}
          <Text
            style={styles.link}
            onPress={() => navigation.navigate("Register")}
          >
            Sign Up
          </Text>
        </Text>
      </View>
    </View>
  );
}
