import React from 'react';
import { View, Text, FlatList, Image, StyleSheet, Alert } from 'react-native';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';

type CartItem = {
  id: string;
  title: string;
  price: number;
  image: string;
  category: string;
  quantity: number;
};

const createStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    center: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
    },
    emptyText: {
      fontSize: 18,
      color: theme.textSecondary,
    },
    list: {
      padding: 10,
    },
    cartItem: {
      backgroundColor: theme.card,
      borderRadius: 12,
      padding: 12,
      marginBottom: 10,
      flexDirection: 'row',
      shadowColor: '#000',
      shadowOpacity: theme.shadowOpacity ?? 0.1,
      shadowRadius: 5,
      elevation: 4,
    },
    itemImage: {
      width: 80,
      height: 80,
      borderRadius: 8,
    },
    itemDetails: {
      flex: 1,
      marginLeft: 12,
    },
    itemTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: theme.text,
      marginBottom: 5,
    },
    itemPrice: {
      fontSize: 14,
      color: theme.primary,
      marginBottom: 5,
    },
    itemQuantity: {
      fontSize: 14,
      color: theme.textSecondary,
    },
  });

export default function CartList() {
  const { cart } = useCart();
  const { theme } = useTheme();
  const styles = createStyles(theme);

  if (cart.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyText}>Your cart is empty.</Text>
      </View>
    );
  }

  const renderItem = ({ item }: { item: CartItem }) => (
    <View style={styles.cartItem}>
      <Image source={{ uri: item.image }} style={styles.itemImage} />
      <View style={styles.itemDetails}>
        <Text style={styles.itemTitle}>{item.title}</Text>
        <Text style={styles.itemPrice}>₹{item.price}</Text>
        <Text style={styles.itemQuantity}>
          Quantity: {item.quantity}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}
