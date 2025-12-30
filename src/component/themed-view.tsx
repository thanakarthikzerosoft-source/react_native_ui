import { useColorScheme, View, Text, ViewProps, TextProps } from 'react-native';

export function useThemeColor(
  colors: { light?: string; dark?: string },
  colorName: 'background' | 'text'
) {
  const theme = useColorScheme();

  if (theme === 'dark') {
    return colors.dark ?? '#000';
  }

  return colors.light ?? '#fff';
}

export function ThemedView(props: ViewProps) {
  const backgroundColor = useThemeColor({ light: '#f4f6fa', dark: '#000' }, 'background');
  return <View {...props} style={[{ backgroundColor }, props.style]} />;
}

export function ThemedText(props: TextProps) {
  const color = useThemeColor({ light: '#333', dark: '#fff' }, 'text');
  return <Text {...props} style={[{ color }, props.style]} />;
}
