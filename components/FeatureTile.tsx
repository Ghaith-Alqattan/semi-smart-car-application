// src/components/FeatureTile.tsx
import React from 'react';
import {
 StyleSheet,
 Text,
 TouchableOpacity,
 View,
 ViewStyle,
} from 'react-native';
import { colors, radius, shadow, spacing } from '../constants/theme';
import { StatusBadge } from './StatusBadge';

interface Props {
 title: string;
 description: string;
 icon: string;
 statusLabel: string;
 statusVariant?: 'default' | 'success' | 'warning' | 'danger';
 onPress?: () => void;
 style?: ViewStyle;
}

export const FeatureTile: React.FC<Props> = ({
 title,
 description,
 icon,
 statusLabel,
 statusVariant = 'default',
 onPress,
 style,
}) => {
 return (
  <TouchableOpacity
   style={[styles.container, style]}
   activeOpacity={0.9}
   onPress={onPress}
  >
   <View style={styles.iconCircle}>
    <Text style={styles.icon}>{icon}</Text>
   </View>
   <View style={styles.content}>
    <View style={styles.headerRow}>
     <Text style={styles.title}>{title}</Text>
     <StatusBadge label={statusLabel} variant={statusVariant} />
    </View>
    <Text style={styles.description}>{description}</Text>
   </View>
  </TouchableOpacity>
 );
};

const styles = StyleSheet.create({
 container: {
  backgroundColor: colors.card,
  borderRadius: radius.lg,
  padding: spacing.md,
  flexDirection: 'row',
  gap: spacing.md,
  borderWidth: 1,
  borderColor: colors.border,
  ...shadow.card,
 },
 iconCircle: {
  width: 46,
  height: 46,
  borderRadius: 23,
  backgroundColor: colors.cardSoft,
  alignItems: 'center',
  justifyContent: 'center',
 },
 icon: {
  fontSize: 24,
 },
 content: {
  flex: 1,
  gap: spacing.xs,
 },
 headerRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
 },
 title: {
  color: colors.textPrimary,
  fontSize: 16,
  fontWeight: '700',
 },
 description: {
  color: colors.textSecondary,
  fontSize: 13,
 },
});
