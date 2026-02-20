import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function StyledButton({ 
  title, 
  onPress, 
  variant = 'primary',  // Pilihan: primary, secondary, outline, danger
  size = 'medium',      // Pilihan: small, medium, large
  disabled = false,
}) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        styles[variant], // Memanggil style sesuai variant
        styles[size],    // Memanggil style sesuai ukuran
        disabled && styles.disabled, // Conditional styling jika disabled
      ]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      <Text style={[
        styles.text,
        styles[`${variant}Text`],
        styles[`${size}Text`],
      ]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Varian Warna
  primary: { backgroundColor: '#3498db' },
  secondary: { backgroundColor: '#2ecc71' },
  outline: { 
    backgroundColor: 'transparent', 
    borderWidth: 2, 
    borderColor: '#3498db' 
  },
  danger: { backgroundColor: '#e74c3c' },
  
  // Ukuran
  small: { paddingVertical: 8, paddingHorizontal: 16 },
  medium: { paddingVertical: 12, paddingHorizontal: 24 },
  large: { paddingVertical: 16, paddingHorizontal: 32 },
  
  // Text Styles
  text: { fontWeight: '600' },
  primaryText: { color: 'white' },
  secondaryText: { color: 'white' },
  outlineText: { color: '#3498db' },
  dangerText: { color: 'white' },
  smallText: { fontSize: 12 },
  mediumText: { fontSize: 14 },
  largeText: { fontSize: 16 },
  
  // State
  disabled: { opacity: 0.5 },
});