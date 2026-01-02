import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, radius, spacing } from '../constants/theme';
import { RootScreen } from '../types/navigation';

const TABS: { id: RootScreen; label: string; icon: string }[] = [
 { id: 'Dashboard', label: 'Home', icon: '🏠' },
 { id: 'ManualControl', label: 'Drive', icon: '🕹️' },
 { id: 'AdaptiveCruise', label: 'Cruise', icon: '🛣️' },
 { id: 'BlindSpot', label: 'Blind', icon: '👁️' },
 { id: 'AutoParking', label: 'Park', icon: '🅿️' },
 { id: 'EmergencyStop', label: 'Emergency', icon: '⛔' },
];

export const BottomTabs: React.FC<{ current: RootScreen; onChange: (s: RootScreen) => void }> = ({
 current,
 onChange,
}) => {
 return (
  <View style={styles.container}>
   {TABS.map((t) => {
    const active = t.id === current;
    return (
     <TouchableOpacity
      key={t.id}
      style={[styles.tab, active && styles.tabActive]}
      onPress={() => onChange(t.id)}
      activeOpacity={0.85}
     >
      <Text style={styles.icon}>{t.icon}</Text>
      <Text style={[styles.label, active && styles.labelActive]} numberOfLines={1}>
       {t.label}
      </Text>
     </TouchableOpacity>
    );
   })}
  </View>
 );
};

const styles = StyleSheet.create({
 container: {
  flexDirection: 'row',
  backgroundColor: '#020617',
  paddingHorizontal: spacing.sm,
  paddingTop: spacing.sm,
  paddingBottom: spacing.lg,
  borderTopWidth: 1,
  borderTopColor: colors.border,
 },
 tab: {
  flex: 1,
  borderRadius: radius.lg,
  paddingVertical: spacing.sm,
  marginHorizontal: spacing.xs,
  alignItems: 'center',
  justifyContent: 'center',
  gap: 2,
 },
 tabActive: { backgroundColor: colors.card },
 icon: { fontSize: 16 },
 label: { fontSize: 11, color: colors.textSecondary },
 labelActive: { color: colors.textPrimary, fontWeight: '700' },
});
