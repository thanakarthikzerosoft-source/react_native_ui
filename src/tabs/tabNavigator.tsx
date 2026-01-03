import React, { useState, useEffect } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { FontAwesome } from "@expo/vector-icons";
import { View, TextInput, StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useCart } from "../context/CartContext";
import { Platform, StatusBar } from "react-native";


import Home from "./home";
import CartList from "./cartlist";
import User from "./user";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  const [searchQuery, setSearchQuery] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [user, setUser] = useState({ name: "" });

  const { cart } = useCart();

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  useEffect(() => {
    const loadData = async () => {
      const userData = await AsyncStorage.getItem("user");
      if (userData) setUser(JSON.parse(userData));
    };
    loadData();
  }, []);

  return (
    <Tab.Navigator screenOptions={{ headerShown: true }}>
      <Tab.Screen
        name="Home"
        options={{
          tabBarIcon: ({ color }) => (
            <FontAwesome name="home" size={24} color={color} />
          ),
          // header: () => (
          //   <SafeAreaView edges={["top"]} style={{ backgroundColor: "#fff" }}>
          //     <View style={styles.headerContainer}>
          //       <View style={{ flex: 1 }}>
          //         <Text style={styles.title}>🛒 ZS Store</Text>
          //         <Text style={styles.welcome}>Welcome {user.name}</Text>
          //       </View>

          //       <View style={styles.searchContainer}>
          //         <FontAwesome name="search" size={14} color="#999" />
          //         <TextInput
          //           style={styles.searchInput}
          //           placeholder="Search..."
          //           value={searchQuery}
          //           onChangeText={setSearchQuery}
          //           placeholderTextColor="#999"
          //         />
          //       </View>

          //       {/* 🔽 SEARCH SUGGESTIONS */}
          //       {suggestions.length > 0 && (
          //         <View style={styles.dropdown}>
          //           {suggestions.map((item, index) => (
          //             <Text
          //               key={index}
          //               style={styles.dropdownItem}
          //               onPress={() => {
          //                 setSearchQuery(item);
          //                 setSuggestions([]);
          //               }}
          //             >
          //               {item}
          //             </Text>
          //           ))}
          //         </View>
          //       )}
          //     </View>
          //   </SafeAreaView>
          // ),
          header: () => (
  <SafeAreaView
    edges={["top"]}
    style={[
      styles.safeHeader,
      Platform.OS === "android" && {
        paddingTop: StatusBar.currentHeight,
      },
    ]}
  >
    <View style={styles.headerContainer}>
      {/* Title */}
      <View>
        <Text style={styles.title}>🛒 ZS Store</Text>
        <Text style={styles.welcome}>Welcome {user.name}</Text>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <FontAwesome name="search" size={14} color="#999" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#999"
        />
      </View>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <View style={styles.dropdown}>
          {suggestions.map((item, index) => (
            <Text
              key={index}
              style={styles.dropdownItem}
              onPress={() => {
                setSearchQuery(item);
                setSuggestions([]);
              }}
            >
              {item}
            </Text>
          ))}
        </View>
      )}
    </View>
  </SafeAreaView>
)

        }}
      >
        {(props) => (
          <Home
            {...props}
            searchQuery={searchQuery}
            setSuggestions={setSuggestions}
          />
        )}
      </Tab.Screen>

      <Tab.Screen
        name="Cart"
        component={CartList}
        options={{
          tabBarIcon: ({ color }) => (
            <FontAwesome name="shopping-bag" size={24} color={color} />
          ),
          tabBarBadge: cartCount || undefined,
        }}
      />

      <Tab.Screen
        name="User"
        component={User}
        options={{
          tabBarIcon: ({ color }) => (
            <FontAwesome name="user" size={24} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  safeHeader: {
    backgroundColor: "#fff",
  },

  headerContainer: {
    paddingHorizontal: 16,
    paddingBottom: 12,
    shadowColor: "#000",
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#007AFF",
  },

  welcome: {
    fontSize: 12,
    color: "#666",
    marginTop: 2,
  },

  searchContainer: {
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f0f0f0",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 38,
  },

  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
  },

  dropdown: {
    marginTop: 6,
    backgroundColor: "#fff",
    borderRadius: 10,
    elevation: 6,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },

  dropdownItem: {
    padding: 12,
    borderBottomWidth: 0.5,
    borderColor: "#eee",
    fontSize: 14,
  },
});

