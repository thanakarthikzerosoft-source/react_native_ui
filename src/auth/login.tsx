import { useState,useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useTheme } from '../context/ThemeContext';
import createStyles from '../component/style';
import { FontAwesome } from '@expo/vector-icons';


export default function Login({ navigation }: any) {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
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
    const handleLogin = async () => {
        console.log("login working")
        setError('');
        setLoading(true);

        if (!email.trim() || !password.trim()) {
            setError('Please fill in all fields');
            setLoading(false);
            return;
        }

        try {
            const response = await fetch('http://192.168.1.53:3000/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email,
                password,
            }),
            });

            const data = await response.json();

            if (!response.ok) {
            setError(data.message || 'Login failed');
            setLoading(false);
            return;
            }

            // ✅ Save token & user
            await AsyncStorage.setItem('token', data.token);
            await AsyncStorage.setItem('user', JSON.stringify(data.user));

            navigation.replace('Tabs');
        } catch (error) {
            setError('Server error. Please try again.');
        } finally {
            setLoading(false);
        }
        };

    
    useEffect(() => {
        fetchProducts();
      }, []);
    
      const fetchProducts = async () => {
        try {
          const response = await fetch(
            `http://192.168.1.53:3000/test`
          );
          const data = await response.json();
          console.log("login data",data)
        } catch (error) {
          console.error('Error fetching products:', error);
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
                    Don't have an account?{' '}
                    <Text
                        style={styles.link}
                        onPress={() => navigation.navigate('Register')}
                    >
                        Sign Up
                    </Text>
                </Text>
            </View>
        </View>
    );
}
