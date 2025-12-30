import React, { useEffect, useState } from 'react';
import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Pressable,
  NativeSyntheticEvent,
  NativeScrollEvent,
  StatusBar,
  Platform,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';
import createStyles from '../component/style';
import { SafeAreaView } from 'react-native-safe-area-context';

type Product = {
  _id: string;
  title: string;
  price: number;
  image: string;
  category: string;
  subCategory: string;
};

export default function Home({ navigation, searchQuery = '' }: any) {
  console.log("search",searchQuery)
  const route = useRoute();
  const { theme, isDark } = useTheme();
  const styles = createStyles(theme);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currentLimit, setCurrentLimit] = useState(10);

  const categories = [
    'All',
    'electronics',
    'jewelry',
    "womens-clothing",
    "mens-clothing",
  ];

  const MAX_LIMIT = 30;

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch(
        `http://192.168.1.53:3000/test?limit=${currentLimit}`
        // `https://fakestoreapi.com/products?limit=${currentLimit}`
      );
      const data = await response.json();
      const productsArray = Array.isArray(data) ? data : (data.products || []);
    setProducts(productsArray);
    console.log("products data", productsArray);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { layoutMeasurement, contentOffset, contentSize } =
      event.nativeEvent;

    const isCloseToBottom =
      layoutMeasurement.height + contentOffset.y >=
      contentSize.height - 20;

    if (isCloseToBottom && !loadingMore && currentLimit < MAX_LIMIT) {
      loadMoreProducts();
    }
  };

  const loadMoreProducts = async () => {
    if (loadingMore || currentLimit >= MAX_LIMIT) return;

    setLoadingMore(true);
    const newLimit = Math.min(currentLimit + 10, MAX_LIMIT);

    try {
      const response = await fetch(
        `http://192.168.1.53:3000/test?limit=${newLimit}`
        // `https://fakestoreapi.com/products?limit=${newLimit}`
      );
      const data = await response.json();
      // setProducts(data.products);
      const productsArray = Array.isArray(data) ? data : (data.products || []);
      setProducts(productsArray);
      setCurrentLimit(newLimit);
    } catch (error) {
      console.error('Error loading more products:', error);
    } finally {
      setLoadingMore(false);
    }
  };

  // const filteredProducts = products.filter(product => {
  //   const matchesCategory =
  //     selectedCategory === 'All' ||
  //     product.category === selectedCategory;

  //   const matchesSearch =
  //     searchQuery === '' ||
  //     product.title.toLowerCase().includes(searchQuery.toLowerCase());

  //   return matchesCategory && matchesSearch;
  // });
  const filteredProducts = products.filter(product => {
  const matchesCategory =
    selectedCategory === 'All' ||
    product.category === selectedCategory;

  const query = searchQuery.toLowerCase();

  const matchesSearch =
    query === '' ||
    product.title?.toLowerCase().includes(query) ||
    product.subCategory?.toLowerCase().includes(query) ||
    product.category?.toLowerCase().includes(query);

  return matchesCategory && matchesSearch;
});

  const goToDetail = (productId: string) => {
    navigation.navigate('CartDetail', { productId });
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <Text style={styles.loadingText}>Loading products...</Text>
      </View>
    );
  }

  return (
    <>
      {/* ✅ STATUS BAR FIX */}
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={theme.background}
        translucent={false}
      />

      {/* ✅ SAFE AREA FIX */}
      <SafeAreaView
        edges={['top', 'bottom']}
        style={[
          styles.safeArea,
          Platform.OS === 'android' && { paddingTop: 8 },
        ]}
      >
        <ScrollView
          style={styles.scrollContainer}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Categories */}
          <View style={styles.categorySection}>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoryScrollContent}
            >
              {categories.map(category => (
                <Pressable
                  key={category}
                  onPress={() => setSelectedCategory(category)}
                  style={({ pressed }) => [
                    styles.categoryButton,
                    selectedCategory === category &&
                      styles.categoryButtonActive,
                    pressed && styles.categoryButtonPressed,
                  ]}
                >
                  <Text
                    style={[
                      styles.categoryText,
                      selectedCategory === category &&
                        styles.categoryTextActive,
                    ]}
                  >
                    {category.charAt(0).toUpperCase() +
                      category.slice(1)}
                  </Text>
                </Pressable>
              ))}
            </ScrollView>
          </View>

          {/* Products */}
          <View style={styles.productsGrid}>
            {filteredProducts.map(product => (
              <TouchableOpacity
                key={product._id}
                style={styles.productCard}
                onPress={() => goToDetail(product._id)}
                activeOpacity={0.8}
              >
                <View style={styles.productImageContainer}>
                  {/* <Image
                    source={{ uri: product.image }}
                    style={styles.productImage}
                    resizeMode="contain"
                  /> */}
                  <Image
                    source={{ uri: product.image }}
                    style={styles.productImage}
                    resizeMode="contain"
                  />
                </View>

                <View style={styles.productInfo}>
                  <Text numberOfLines={2} style={styles.productName}>
                    {product.title}
                  </Text>

                  <View style={styles.productFooter}>
                    <Text style={styles.productPrice}>
                      {/* ${product.price.toFixed(2)} */}
                      ₹{product.price}
                    </Text>

                    {/* <View style={styles.addButton}>
                      <Text style={styles.addButtonText}>+</Text>
                    </View> */}
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Loading more */}
          {loadingMore && (
            <View style={styles.loadingMoreContainer}>
              <ActivityIndicator size="small" color="#007AFF" />
              <Text style={styles.loadingMoreText}>
                Loading more...
              </Text>
            </View>
          )}

          <View style={styles.bottomSpacing} />
        </ScrollView>
      </SafeAreaView>
    </>
  );
}
