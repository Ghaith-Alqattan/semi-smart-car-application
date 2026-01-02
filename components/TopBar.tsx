// src/components/TopBar.tsx
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors, spacing } from '../constants/theme';
import { StatusBadge } from './StatusBadge';

interface Props {
 title: string;
 emergencyEngaged: boolean;
}

export const TopBar: React.FC<Props> = ({ title, emergencyEngaged }) => {
 return (
  <View style={styles.container}>
   <View style={styles.left}>
    <Text style={styles.logo}>🚗</Text>
    <View>
     <Text style={styles.subtitle}>Car Assist</Text>
     <Text style={styles.title}>{title}</Text>
    </View>
   </View>
   {emergencyEngaged && (
    <StatusBadge label="EMERGENCY STOP" variant="danger" />
   )}
  </View>
 );
};

const styles = StyleSheet.create({
 container: {
  paddingHorizontal: spacing.md,
  paddingTop: spacing.md,
  paddingBottom: spacing.sm,
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
 },
 left: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: spacing.sm,
 },
 logo: {
  fontSize: 28,
  marginRight: spacing.sm,
 },
 subtitle: {
  color: colors.textSecondary,
  fontSize: 12,
  textTransform: 'uppercase',
  letterSpacing: 1,
 },
 title: {
  color: colors.textPrimary,
  fontSize: 18,
  fontWeight: '700',
 },
});
