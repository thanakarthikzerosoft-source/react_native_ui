import React, { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import createStyles from "../component/style";

type Product = {
  _id: string;
  title: string;
  price: number;
  image: string;
  category: string;
  subCategory: string;
};

export default function Home({
  navigation,
  searchQuery = "",
  setSuggestions,
}: any) {
  const { theme } = useTheme();
  const styles = createStyles(theme);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [currentLimit, setCurrentLimit] = useState(10);

  const MAX_LIMIT = 30;

  /* ===== INITIAL LOAD ===== */
  useEffect(() => {
    fetchProducts(currentLimit);
  }, []);


  const fetchProducts = async (limit: number) => {
    try {
      const res = await fetch(`https://api.zsstroe.zerosoft.in/test`);
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : data.products || []);
    } catch (err) {
      console.log("Fetch products error", err);
    } finally {
      setLoading(false);
    }
  };

  /* ===== SEARCH SUGGESTIONS ===== */
  useEffect(() => {
    if (!searchQuery || searchQuery.length < 2) {
      setSuggestions([]);
      return;
    }

    const q = searchQuery.toLowerCase();

    const matched = products.filter(
      p =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subCategory.toLowerCase().includes(q)
    );

    const uniqueSuggestions = [
      ...new Set(matched.map(p => p.title)),
    ].slice(0, 6);

    setSuggestions(uniqueSuggestions);
  }, [searchQuery, products]);

  /* ===== SCROLL PAGINATION ===== */
  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { layoutMeasurement, contentOffset, contentSize } =
      event.nativeEvent;

    if (
      layoutMeasurement.height + contentOffset.y >=
        contentSize.height - 20 &&
      !loadingMore &&
      currentLimit < MAX_LIMIT
    ) {
      loadMoreProducts();
    }
  };

  const loadMoreProducts = async () => {
    setLoadingMore(true);
    const newLimit = Math.min(currentLimit + 10, MAX_LIMIT);
    await fetchProducts(newLimit);
    setCurrentLimit(newLimit);
    setLoadingMore(false);
  };

  /* ===== FILTER ===== */
  const filteredProducts = products.filter(product => {
    const q = searchQuery.toLowerCase();
    return (
      q === "" ||
      product.title.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q) ||
      product.subCategory.toLowerCase().includes(q)
    );
  });

  /* ===== NAVIGATION ===== */
  const goToDetail = (id: string) => {
    navigation.navigate("CartDetail", { productId: id });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={theme.primary} />
        <Text style={styles.loadingText}>Loading products...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.scrollContainer}
      onScroll={handleScroll}
      scrollEventThrottle={16}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.productsGrid}>
        {filteredProducts.map(item => (
          <TouchableOpacity
            key={item._id}
            style={styles.productCard}
            activeOpacity={0.85}
            onPress={() => goToDetail(item._id)}
          >
            <View style={styles.productImageContainer}>
              <Image
                source={{ uri: item.image }}
                style={styles.productImage}
                resizeMode="contain"
              />
            </View>

            <View style={styles.productInfo}>
              <Text style={styles.productName} numberOfLines={2}>
                {item.title}
              </Text>

              <View style={styles.productFooter}>
                <Text style={styles.productPrice}>₹{item.price}</Text>

                <View style={styles.addButton}>
                  <Text style={styles.addButtonText}>+</Text>
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {loadingMore && (
        <View style={styles.loadingMoreContainer}>
          <ActivityIndicator color={theme.primary} />
          <Text style={styles.loadingMoreText}>Loading more...</Text>
        </View>
      )}

      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
}
