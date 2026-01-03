import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { CartProvider } from "./src/context/CartContext";
import { ThemeProvider } from "./src/context/ThemeContext";
import { AuthProvider, useAuth } from "./src/context/AuthContext";

import Login from "./src/auth/login";
import Register from "./src/auth/register";
import TabNavigator from "./src/tabs/tabNavigator";
import CartDetail from "./src/screens/cartDetail";
import OrderPage from "./src/screens/OrderPage";

import { TouchableOpacity, View, ActivityIndicator } from "react-native";
import { FontAwesome } from "@expo/vector-icons";

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  Tabs:
    | {

        screen?: string;
        params?: any;
      }
    | undefined;
  CartDetail: { productId: string };
  OrderPage: { item: any };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function AppContent() {
  const { token, loading } = useAuth();

  // 🔄 Loader while checking token
  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {token ? (
          <>
            <Stack.Screen name="Tabs" component={TabNavigator} />
            <Stack.Screen
              name="CartDetail"
              component={CartDetail}
              options={({ navigation }) => ({
                headerShown: true,
                title: "Product Details",
                headerRight: () => (
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate("Tabs", { screen: "Cart" })
                    }
                    style={{ marginRight: 15 }}
                  >
                    <FontAwesome
                      name="shopping-cart"
                      size={22}
                      color="#000"
                    />
                  </TouchableOpacity>
                ),
              })}
            />
            <Stack.Screen
              name="OrderPage"
              component={OrderPage}
              options={{
                headerShown: true,
                title: "Billing",
              }}
            />
          </>
        ) : (
          <>
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="Register" component={Register} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}
