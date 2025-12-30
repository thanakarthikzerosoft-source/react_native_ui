import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CartProvider } from './src/context/CartContext';
import { ThemeProvider } from './src/context/ThemeContext';

import Login from './src/auth/login';
import Register from './src/auth/register';
import TabNavigator from './src/tabs/tabNavigator';
import CartDetail from './src/screens/cartDetail';

type RootStackParamList = {  //any informationis dont need if use undefind use is add(productId)
  Login: undefined;
  Register: undefined;
  Tabs: undefined;
  CartDetail: { productId: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Login">
            <Stack.Screen
              name="Login"
              component={Login}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Register"
              component={Register}
            />
            <Stack.Screen
              name="Tabs"
              
              component={TabNavigator}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="CartDetail"
              component={CartDetail}
              options={{ title: 'Product Details' }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </CartProvider>
    </ThemeProvider>
  );
}
