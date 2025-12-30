import React, { useState } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FontAwesome } from '@expo/vector-icons';
import { View, TextInput, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Home from './home';
import CartList from './cartlist';
import User from './user';

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <Tab.Navigator screenOptions={{ headerShown: true }}>
      <Tab.Screen
        name="Home"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) =>
            <FontAwesome name="home" size={24} color={color} />,
          header: () => (
            <SafeAreaView edges={['top']} style={{ backgroundColor: '#fff' }}>
              <View style={headerStyles.headerContainer}>
                <Text style={headerStyles.title}>🛒 ZS Store</Text>

                <View style={headerStyles.searchContainer}>
                  <FontAwesome
                    name="search"
                    size={16}
                    color="#999"
                    style={headerStyles.searchIcon}
                  />
                  <TextInput
                    style={headerStyles.searchInput}
                    placeholder="Search..."
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    placeholderTextColor="#999"
                  />
                </View>
              </View>
            </SafeAreaView>
            // <View style={headerStyles.headerContainer}>
            //   <Text style={headerStyles.title}>🛒 ZS Store</Text>
            //   <View style={headerStyles.searchContainer}>
            //     <FontAwesome name="search" size={16} color="#999" style={headerStyles.searchIcon} />
            //     <TextInput
            //       style={headerStyles.searchInput}
            //       placeholder="Search..."
            //       value={searchQuery}
            //       onChangeText={setSearchQuery}
            //       placeholderTextColor="#999"
            //     />
            //   </View>
            // </View>   
          ),
        }}
      >
        {(props) => <Home {...props} searchQuery={searchQuery} />}
      </Tab.Screen>
      <Tab.Screen
        name="Cart"
        component={CartList}
        options={{
          title: 'Cart',
          tabBarIcon: ({ color }) =>
            <FontAwesome name="shopping-bag" size={24} color={color} />,
        }}
      />
      <Tab.Screen
        name="User"
        component={User}
        options={{
          title: 'user',
          tabBarIcon: ({ color }) =>
            <FontAwesome name="user" size={24} color={color} />,
        }}
      />
    </Tab.Navigator>
  );
}

const headerStyles = StyleSheet.create({
  // headerContainer: {
  //   backgroundColor: '#fff',
  //   paddingTop: 30, 
  //   paddingBottom: 10,
  //   paddingHorizontal: 10,
  //   borderBottomWidth: 1,
  //   borderBottomColor: '#e0e0e0',

  //   flexDirection: 'row',
  //   alignContent:"center"
  // },
  headerContainer: {
  backgroundColor: '#fff',
  paddingTop: 10,
  paddingBottom: 10,
  paddingHorizontal: 10,
  borderBottomWidth: 1,
  borderBottomColor: '#e0e0e0',
  flexDirection: 'row',
  alignItems: 'center',
},
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 10,
    flex: 1, 
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 35,
    width:170,
    borderWidth: 0,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#333',
     width:110,

     borderWidth: 0,outlineStyle: 'none' as any,
     
  },
});