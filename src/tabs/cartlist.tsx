import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";

const createStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },

    /* Empty Cart */
    center: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      padding: 20,
    },
    emptyText: {
      fontSize: 18,
      color: theme.textSecondary,
      fontWeight: "500",
      marginTop: 8,
    },

    /* List */
    list: {
      paddingHorizontal: 16,
      paddingTop: 12,
      paddingBottom: 20,
    },

    /* Cart Card */
    cartItem: {
      backgroundColor: theme.card,
      borderRadius: 16,
      padding: 12,
      marginBottom: 14,
      flexDirection: "row",
      alignItems: "center",
      shadowColor: theme.shadow,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 4,
    },

    /* Image */
    imageWrapper: {
      width: 90,
      height: 90,
      borderRadius: 12,
      backgroundColor: theme.inputBackground,
      alignItems: "center",
      justifyContent: "center",
      overflow: "hidden",
    },
    itemImage: {
      width: "100%",
      height: "100%",
      resizeMode: "contain",
    },

    /* Details */
    itemDetails: {
      flex: 1,
      marginLeft: 14,
    },
    itemTitle: {
      fontSize: 15,
      fontWeight: "600",
      color: theme.text,
      marginBottom: 6,
    },

    priceRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: 6,
    },
    itemPrice: {
      fontSize: 18,
      color: theme.primary,
      fontWeight: "700",
    },

    qtyBadge: {
      backgroundColor: theme.inputBackground,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 20,
    },
    itemQuantity: {
      fontSize: 13,
      color: theme.textSecondary,
      fontWeight: "600",
    },
  });

export default function CartList() {
  const { cart } = useCart();
  const { theme } = useTheme();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const styles = createStyles(theme);

  if (cart.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emptyText}>🛒 Your cart is empty</Text>
      </View>
    );
  }

  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      style={styles.cartItem}
      activeOpacity={0.85}
      onPress={() =>
        navigation.navigate("OrderPage", {
          item: {
            ...item.productId,
            quantity: item.quantity,
          },
        })
      }
    >
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: item.productId.image }}
          style={styles.itemImage}
        />
      </View>

      <View style={styles.itemDetails}>
        <Text style={styles.itemTitle} numberOfLines={2}>
          {item.productId.title}
        </Text>

        <View style={styles.priceRow}>
          <Text style={styles.itemPrice}>₹{item.productId.price}</Text>

          <View style={styles.qtyBadge}>
            <Text style={styles.itemQuantity}>
              Qty: {item.quantity}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        renderItem={renderItem}
        keyExtractor={(item) => item.productId._id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
