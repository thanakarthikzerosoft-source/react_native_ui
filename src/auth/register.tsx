import { View ,Text,TextInput,TouchableOpacity,KeyboardAvoidingView,Platform,ActivityIndicator} from "react-native";
import { useTheme } from '../context/ThemeContext';
import createStyles from '../component/style';
import { useState } from "react";


export default function Register({navigation}:any) {
    const { theme } = useTheme();
    const styles = createStyles(theme);
    const[error,setError]=useState("");
    const [username,setUsername] = useState ("")
    const [useremail,setUseremail] = useState ("")
    const [userpassword,setUserpassword] = useState("")
    const [loading,setLoading] = useState (false)

    const validate = () => {
        if (!username.trim()) return "Name is required.";
        if (username.trim().length < 2) return "Name must be at least 2 characters.";

        if (!useremail.trim()) return "Email is required.";
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(useremail)) return "Invalid email format.";

        if (!userpassword.trim()) return "Password is required.";
        if (userpassword.length < 6) return "Password must be at least 6 characters.";

        return null;
    };
    const handleRegister = async () => {
        setError("");

        const validationError = validate();
        if (validationError) {
        setError(validationError);
        return;
        }

        setLoading(true);

        try {
        const response = await fetch("https://api.zsstroe.zerosoft.in/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
            name:username,
            email:useremail,
            password:userpassword,
            }),
        });

        const data = await response.json();

        if (response.ok && data.success) {
            alert("Registration successful! Please login.");
            navigation.replace("Login");
        } else {
            setError(data.message || "Registration failed.");
        }
        } catch (err) {
        setError("Cannot connect to server.");
        }

        setLoading(false);
    };

    return(
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.authContainer}
        >
            <View style={styles.authContainer}>
                <View style={styles.authCard}>
                    <Text style={styles.authTitle}>Create Account</Text>

            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <TextInput
                autoCorrect
                style={styles.authInput}
                placeholder="Full Name"
                value={username}
                onChangeText={setUsername}
            />

            <TextInput
                style={styles.authInput}
                placeholder="Email"
                autoCapitalize="none"
                value={useremail}
                onChangeText={setUseremail}
            />

            <TextInput
                style={styles.authInput}
                placeholder="Password"
                secureTextEntry
                value={userpassword}
                onChangeText={setUserpassword}
            />

            <TouchableOpacity style={styles.authButton} onPress={handleRegister}>
                {loading ? (
                <ActivityIndicator color="#fff" />
                ) : (
                <Text style={styles.authButtonText}>Register</Text>
                )}
            </TouchableOpacity>

            <View style={styles.signupContainer}>
                <Text style={styles.signupText}>
                    Already have an account?{" "}
                </Text>
                <Text style={styles.signupLink} onPress={() => navigation.navigate('Login')}>
                    Login
                </Text>
            </View>
                </View>
            </View>
        </KeyboardAvoidingView>

    );
}