import { StyleSheet, Dimensions } from 'react-native';
import { useTheme } from '../context/ThemeContext';

const { width } = Dimensions.get('window');

const createStyles = (theme: any) => StyleSheet.create({
  // Auth Pages - Basic Login/Register Styles
  authContainer: {
    flex: 1,
    backgroundColor: theme.background,
  },
  authCard: {
    backgroundColor: theme.card,
    borderRadius: 16,
    padding: 25,
    margin: 20,
    shadowColor: theme.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  authTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  authSubtitle: {
    fontSize: 16,
    color: theme.textSecondary,
    textAlign: 'center',
    marginBottom: 20,
  },
  authInput: {
    borderWidth: 1,
    borderColor: theme.border,
    padding: 14,
    borderRadius: 12,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: theme.inputBackground,
    color: theme.text,
  },
  authButton: {
    backgroundColor: theme.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  authButtonDisabled: {
    opacity: 0.7,
  },
  authButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 17,
  },
  errorContainer: {
    backgroundColor: '#fee',
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: theme.error,
  },
  errorText: {
    color: theme.error,
    fontSize: 14,
    fontWeight: '500',
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 15,
  },
  signupText: {
    fontSize: 15,
    color: theme.textSecondary,
  },
  signupLink: {
    fontSize: 15,
    color: theme.primary,
    fontWeight: 'bold',
  },

  // Legacy styles for backward compatibility
  container: {
    flex: 1,
    backgroundColor: theme.background,
    justifyContent: "center",
    padding: 20,
  },
  card: {
    backgroundColor: theme.card,
    padding: 25,
    borderRadius: 16,
    shadowColor: theme.shadow,
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: theme.text,
    textAlign: "center",
  },
  subtitle: {
    textAlign: "center",
    marginBottom: 20,
    color: theme.textSecondary,
  },
  input: {
    borderWidth: 1,
    borderColor: theme.border,
    padding: 14,
    borderRadius: 12,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: theme.inputBackground,
    color: theme.text,
  },
  loginButton: {
    backgroundColor: theme.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  loginText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 17,
  },
  error: {
    color: theme.error,
    textAlign: "center",
    marginBottom: 10,
  },
  footerText: {
    textAlign: "center",
    marginTop: 15,
    color: theme.textSecondary,
  },
  link: {
    color: theme.primary,
    fontWeight: "bold",
  },
  button: {
    backgroundColor: theme.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  // Home Page Styles
  safeArea: {
    flex: 1,
    backgroundColor: theme.background,
  },
  scrollContainer: {
    flex: 1,
    backgroundColor: theme.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.background,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: theme.textSecondary,
    fontWeight: '500',
  },

  // Header Section
  headerSection: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: theme.text,
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 15,
    color: theme.textSecondary,
    fontWeight: '400',
  },

  // Category Section
  categorySection: {
    marginBottom: 20,
  },
  categoryScrollContent: {
    paddingHorizontal: 20,
    paddingVertical: 8,
  },
  categoryButton: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: theme.card,
    borderRadius: 25,
    marginRight: 10,
    borderWidth: 1.5,
    borderColor: theme.border,
    shadowColor: theme.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  categoryButtonActive: {
    backgroundColor: theme.primary,
    borderColor: theme.primary,
    shadowColor: theme.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  categoryButtonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.96 }],
  },
  categoryText: {
    fontSize: 14,
    color: theme.text,
    fontWeight: '600',
  },
  categoryTextActive: {
    color: '#fff',
    fontWeight: '700',
  },

  // Products Grid
  productsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  productCard: {
    backgroundColor: theme.card,
    borderRadius: 16,
    marginBottom: 16,
    width: (width - 48) / 2,
    marginHorizontal: 4,
    shadowColor: theme.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  productImageContainer: {
    width: '100%',
    height: 180,
    backgroundColor: theme.inputBackground,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  productInfo: {
    padding: 12,
  },
  productName: {
    fontSize: 14,
    fontWeight: '600',
    color: theme.text,
    lineHeight: 20,
    marginBottom: 8,
    minHeight: 40,
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  productPrice: {
    fontSize: 18,
    color: theme.primary,
    fontWeight: '700',
  },
  addButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: theme.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: theme.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    lineHeight: 20,
  },

  // Loading More
  loadingMoreContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  loadingMoreText: {
    marginLeft: 10,
    fontSize: 14,
    color: theme.textSecondary,
    fontWeight: '500',
  },

  // Bottom Spacing
  bottomSpacing: {
    height: 20,
  },
});

export default createStyles;
