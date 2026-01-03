import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FontAwesome } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const createStyles = (theme: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.background,
    padding: 20,
  },
  card: {
    backgroundColor: theme.card,
    borderRadius: 16,
    padding: 25,
    alignItems: 'center',
    elevation: 6,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: 15,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
    color: theme.text,
  },
  iconstyle:{
        marginLeft:30,
  },
  email: {
    fontSize: 14,
    color: theme.textSecondary,
    marginBottom: 20,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: theme.border,
    marginBottom: 15,
  },
  infoRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  label: {
    fontSize: 16,
    color: theme.textSecondary,
  },
  value: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.text,
  },
  logoutButton: {
    backgroundColor: theme.error,
    width: '70%',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  logoutText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginRight:10
  },
  themeToggle: {
    padding: 5,
  },
});

export default function User() {
  const navigation = useNavigation();
  const { isDark, toggleTheme, theme } = useTheme();
  const { logout } = useAuth();
  const styles = createStyles(theme);
  const [user, setUser] = useState({ name: '', email: '' });

  useEffect(() => {
    const loadUserData = async () => {
      const userData = await AsyncStorage.getItem('user');
      console.log("user",userData)
      if (userData) {
        setUser(JSON.parse(userData));
      }
    };
    loadUserData();
  }, []);

  // const handleLogout = async () => {  
  //   await logout();
  //   navigation.dispatch(
  //     CommonActions.reset({
  //       index: 0,
  //       routes: [{ name: 'Login' }],
  //     })
  //   );
  // };
  const handleLogout = async () => {
  try {
    // clear auth data
    await AsyncStorage.multiRemove(['token', 'user']);

    // if your AuthContext has cleanup logic
    await logout();

    // reset navigation to Login
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      })
    );
  } catch (error) {
    console.log('Logout error:', error);
  }
};


  return (
    <View style={styles.container}>
      {/* Profile Card */}
      <View style={styles.card}>
        <Image
          source={{ uri: 'https://i.pravatar.cc/150' }}
          style={styles.avatar}
        />

        <Text style={styles.name}>
          {user.name || 'User Name'}
        </Text>
        <Text style={styles.email}>
          {user.email || 'user@email.com'}
        </Text>

        <View style={styles.divider} />

        <View style={styles.infoRow}>
          <Text style={styles.label}>Phone</Text>
          <Text style={styles.value}>123-456-7890</Text>
        </View>



        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout              
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}



