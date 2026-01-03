import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
} from "react-native";
import { RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useTheme } from "../context/ThemeContext";

/* ===================== TYPES ===================== */
type RootStackParamList = {
  OrderPage: { item: any };
};

type OrderPageRouteProp = RouteProp<RootStackParamList, "OrderPage">;
type OrderPageNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "OrderPage"
>;

type Props = {
  route: OrderPageRouteProp;
  navigation: OrderPageNavigationProp;
};

/* ===================== COMPONENT ===================== */
export default function OrderPage({ route, navigation }: Props) {
  const { item } = route.params;
  console.log("item qty",item)
  const { theme } = useTheme();
  const [modalVisible, setModalVisible] = useState(false);

  const quantity = item.quantity;
  const totalPrice = quantity * item.price;

  const styles = createStyles(theme);

  const handleOrderNow = () => {
    setModalVisible(true);
  };

  const handleCloseModal = () => {
    setModalVisible(false);
  };

  return (
    <>
      <ScrollView style={styles.container}>
        <Image source={{ uri: item.image }} style={styles.image} />

        <View style={styles.details}>
          {/* <Text style={styles.id}>ID: {item.id}</Text>
          <Text style={styles.category}>Category: {item.category}</Text> */}
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.quantity}>Quantity: {quantity}</Text>
          {/* <Text style={styles.price}>Price: ₹{totalPrice.toFixed(2)}</Text> */}

          <View style={styles.priceTable}>
            {/* Table Header */}
            <View style={[styles.tableRow, styles.tableHeader]}>
              <Text style={[styles.tableCell, styles.headerText]}>Price</Text>
              <Text style={[styles.tableCell, styles.headerText]}>
                Quantity
              </Text>
              <Text style={[styles.tableCell, styles.headerText]}>Total</Text>
            </View>

            {/* Table Body */}
            <View style={styles.tableRow}>
              <Text style={styles.tableCell}>₹{item.price.toFixed(2)}</Text>
              <Text style={styles.tableCell}>{quantity}</Text>
              <Text style={styles.tableCell}>₹{totalPrice.toFixed(2)}</Text>
            </View>
          </View>

          <TouchableOpacity style={styles.orderButton} onPress={handleOrderNow}>
            <Text style={styles.orderButtonText}>Order Now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* MODAL */}
      <Modal transparent animationType="fade" visible={modalVisible}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalText}>Order successful!</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={handleCloseModal}
            >
              <Text style={styles.closeButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
}

/* ===================== STYLES ===================== */
const createStyles = (theme: any) =>
  StyleSheet.create({
    container: {
      flex: 1,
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
    id: {
      fontSize: 16,
      color: theme.textSecondary,
      marginBottom: 10,
    },
    category: {
      fontSize: 16,
      color: theme.textSecondary,
      marginBottom: 10,
    },
    title: {
      fontSize: 22,
      fontWeight: "bold",
      color: theme.text,
      marginBottom: 10,
    },
    quantity: {
      fontSize: 18,
      color: theme.text,
      marginBottom: 10,
    },
    price: {
      fontSize: 20,
      color: theme.primary,
      marginBottom: 20,
    },
    orderButton: {
      backgroundColor: theme.primary,
      padding: 15,
      borderRadius: 10,
      alignItems: "center",
    },
    orderButtonText: {
      color: "#fff",
      fontSize: 16,
      fontWeight: "bold",
    },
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
    priceTable: {
      borderWidth: 1,
      borderColor: theme.border || "#ddd",
      borderRadius: 8,
      overflow: "hidden",
      marginBottom: 20,
    },

    tableRow: {
      flexDirection: "row",
      justifyContent: "space-between",
    },

    tableHeader: {
      backgroundColor: theme.primary + "20",
    },

    tableCell: {
      flex: 1,
      paddingVertical: 12,
      textAlign: "center",
      color: theme.text,
      fontSize: 16,
    },

    headerText: {
      fontWeight: "bold",
      color: theme.primary,
    },
  });
