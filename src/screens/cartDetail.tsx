import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  Modal,
} from "react-native";
import { RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { RootStackParamList } from "../../App";

/* ===================== STYLES ===================== */
const createStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    center: {
      flex: 1,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: theme.background,
    },
    image: {
      width: "100%",
      height: 300,
      resizeMode: "contain",
    },
    details: {
      padding: 20,
    },
    title: {
      fontSize: 22,
      fontWeight: "bold",
      marginBottom: 10,
      color: theme.text,
    },
    price: {
      fontSize: 20,
      color: theme.primary,
      marginBottom: 10,
    },
    category: {
      fontSize: 16,
      marginBottom: 10,
      color: theme.textSecondary,
    },
    description: {
      fontSize: 16,
      lineHeight: 22,
      color: theme.text,
    },
    addButton: {
      backgroundColor: theme.primary,
      padding: 15,
      borderRadius: 10,
      marginTop: 20,
    },
    addButtonText: {
      color: "#fff",
      fontSize: 16,
      textAlign: "center",
      fontWeight: "bold",
    },

    /* MODAL */
    modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.5)",
      justifyContent: "center",
      alignItems: "center",
    },
    modalBox: {
      backgroundColor: theme.card,
      padding: 25,
      borderRadius: 15,
      width: "80%",
      alignItems: "center",
    },
    modalText: {
      fontSize: 18,
      marginBottom: 20,
      color: theme.text,
    },
    closeButton: {
      backgroundColor: theme.primary,
      paddingVertical: 10,
      paddingHorizontal: 30,
      borderRadius: 8,
    },
    closeButtonText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "bold",
    },
    qtyContainer: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: 20,
    },

    qtyButton: {
      backgroundColor: theme.primary,
      width: 40,
      height: 40,
      borderRadius: 8,
      justifyContent: "center",
      alignItems: "center",
    },

    qtyText: {
      fontSize: 18,
      fontWeight: "bold",
      color: "#fff",
    },

    qtyValue: {
      marginHorizontal: 20,
      fontSize: 18,
      fontWeight: "bold",
      color: theme.text,
    },
  });

/* ===================== TYPES ===================== */
// type RootStackParamList = {
//   CartDetail: { productId: string };
// };

type CartDetailRouteProp = RouteProp<RootStackParamList, "CartDetail">;
// type CartDetailNavigationProp = NativeStackNavigationProp<RootStackParamList>;
type CartDetailNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "CartDetail"
>;

type Props = {
  route: CartDetailRouteProp;
  navigation: CartDetailNavigationProp;
};

type Product = {
  _id: string;
  title: string;
  price: number;
  image: string;
  category: string;
  description: string;
  quantity: number;
};

/* ===================== COMPONENT ===================== */
export default function CartDetail({ route, navigation }: Props) {
  const { productId } = route.params;
  const { addToCart } = useCart();
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchProductDetails();
  }, []);

  const fetchProductDetails = async () => {
    try {
      const response = await fetch(
        `https://api.zsstroe.zerosoft.in/test?limit=100` // Fetch enough products to find the one we need
      );
      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }
      const products: Product[] = await response.json();
      const foundProduct = products.find((p) => p._id === productId);
      setProduct(foundProduct || null);
    } catch (error) {
      console.error("Error fetching product details:", error);
    } finally {
      setLoading(false);
    }
  };

  const increaseQty = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQty = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  // const handleAddToCart = () => {
  //   if (!product) return;

  //   addToCart({
  //     id: product._id,
  //     title: product.title,
  //     price: product.price,
  //     image: product.image,
  //     category: product.category,
  //     quantity: quantity,
  //   });

  //   setModalVisible(true);
  // };

  const handleAddToCart = async () => {
    if (!product) return;
    await addToCart(product._id, quantity);
    console.log("add cart",product._id, quantity)
    setModalVisible(true);
  };

  const handleClose = () => {
    setModalVisible(false);
    // navigation.goBack();
    navigation.navigate("Tabs", {
      screen: "Cart",
    });
  };

  /* ===================== STATES ===================== */
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={theme.primary} />
        <Text style={{ color: theme.text, marginTop: 10 }}>
          Loading product details...
        </Text>
      </View>
    );
  }

  if (!product) {
    return (
      <View style={styles.center}>
        <Text style={{ color: theme.text }}>Product not found</Text>
      </View>
    );
  }

  /* ===================== UI ===================== */
  return (
    <>
      <ScrollView style={styles.container}>
        <Image source={{ uri: product.image }} style={styles.image} />

        <View style={styles.details}>
          <Text style={styles.title}>{product.title}</Text>
          <Text style={styles.price}>₹{product.price}</Text>
          <Text style={styles.category}>Category: {product.category}</Text>
          <Text style={styles.description}>{product.description}</Text>

          <View style={styles.qtyContainer}>
            <TouchableOpacity style={styles.qtyButton} onPress={decreaseQty}>
              <Text style={styles.qtyText}>−</Text>
            </TouchableOpacity>

            <Text style={styles.qtyValue}>{quantity}</Text>

            <TouchableOpacity style={styles.qtyButton} onPress={increaseQty}>
              <Text style={styles.qtyText}>+</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity style={styles.addButton} onPress={handleAddToCart}>
            <Text style={styles.addButtonText}>Add to Cart</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* MODAL */}
      <Modal transparent animationType="fade" visible={modalVisible}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalText}>✅ Product added to cart</Text>

            <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
              <Text style={styles.closeButtonText}>Go to Cart</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}
