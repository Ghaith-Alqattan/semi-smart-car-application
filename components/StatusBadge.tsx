// src/components/StatusBadge.tsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';

interface Props {
 label: string;
 variant?: 'default' | 'success' | 'warning' | 'danger';
}

export const StatusBadge: React.FC<Props> = ({ label, variant = 'default' }) => {
 const palette = {
  default: { bg: colors.cardSoft, text: colors.textSecondary },
  success: { bg: '#064e3b', text: colors.success },
  warning: { bg: '#451a03', text: colors.warning },
  danger: { bg: '#7f1d1d', text: colors.danger },
 }[variant];

 return (
  <View style={[styles.container, { backgroundColor: palette.bg }]}>
   <Text style={[styles.text, { color: palette.text }]}>{label}</Text>
  </View>
 );
};

const styles = StyleSheet.create({
 container: {
  paddingHorizontal: spacing.sm,
  paddingVertical: spacing.xs,
  borderRadius: radius.sm,
 },
 text: {
  fontSize: 12,
  fontWeight: '600',
 },
});
