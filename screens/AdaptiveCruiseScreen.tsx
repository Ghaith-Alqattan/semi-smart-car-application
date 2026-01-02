// src/screens/AdaptiveCruiseScreen.tsx
import React from 'react';
import { StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { StatusBadge } from '../components/StatusBadge';
import { colors, radius, spacing } from '../constants/theme';
import { AdaptiveCruiseState, FollowingDistance } from '../types/car';

interface Props {
 state: AdaptiveCruiseState;
 setState: React.Dispatch<React.SetStateAction<AdaptiveCruiseState>>;
 isEmergencyEngaged: boolean;
}

export const AdaptiveCruiseScreen: React.FC<Props> = ({ state, setState, isEmergencyEngaged }) => {
 const disabled = isEmergencyEngaged;

 const changeSpeed = (delta: number) => {
  if (disabled) return;
  setState((prev) => ({
   ...prev,
   // ✅ realistic small car
   targetSpeed: Math.max(0, Math.min(10, prev.targetSpeed + delta)),
  }));
 };

 const setDistance = (distance: FollowingDistance) => {
  if (disabled) return;
  setState((prev) => ({ ...prev, followingDistance: distance }));
 };

 const toggleEnabled = () => {
  if (disabled) return;
  setState((prev) => ({ ...prev, enabled: !prev.enabled }));
 };

 return (
  <View style={styles.container}>
   {isEmergencyEngaged && (
    <View style={styles.emergencyBanner}>
     <Text style={styles.emergencyText}>
      Emergency stop is active. Cruise control is locked.
     </Text>
    </View>
   )}

   <View style={styles.card}>
    <View style={styles.row}>
     <Text style={styles.title}>Adaptive Cruise</Text>
     <StatusBadge label={state.enabled ? 'Active' : 'Off'} variant={state.enabled ? 'success' : 'default'} />
    </View>

    <View style={styles.row}>
     <Text style={styles.label}>System</Text>
     <Switch
      value={state.enabled && !disabled}
      onValueChange={toggleEnabled}
      thumbColor={state.enabled && !disabled ? colors.accent : '#fff'}
      trackColor={{ false: colors.border, true: colors.accentSoft }}
      disabled={disabled}
     />
    </View>

    <View style={styles.section}>
     <Text style={styles.label}>Target Speed</Text>
     <Text style={styles.speedValue}>{state.targetSpeed} km/h</Text>
     <View style={styles.speedButtonsRow}>
      <TouchableOpacity
       style={[styles.speedButton, disabled && styles.disabledButton]}
       onPress={() => changeSpeed(-1)}
       activeOpacity={0.8}
      >
       <Text style={styles.speedButtonText}>- 1</Text>
      </TouchableOpacity>
      <TouchableOpacity
       style={[styles.speedButton, disabled && styles.disabledButton]}
       onPress={() => changeSpeed(1)}
       activeOpacity={0.8}
      >
       <Text style={styles.speedButtonText}>+ 1</Text>
      </TouchableOpacity>
     </View>
     <Text style={styles.helper}>Max is 10 km/h (small car cap).</Text>
    </View>

    <View style={styles.section}>
     <Text style={styles.label}>Following Distance</Text>
     <View style={styles.chipRow}>
      {(['short', 'medium', 'long'] as FollowingDistance[]).map((distance) => {
       const isActive = state.followingDistance === distance;
       return (
        <TouchableOpacity
         key={distance}
         style={[
          styles.chip,
          isActive && styles.chipActive,
          disabled && styles.disabledButton,
         ]}
         onPress={() => setDistance(distance)}
         activeOpacity={0.8}
        >
         <Text style={[styles.chipText, isActive && styles.chipTextActive]}>
          {distance.toUpperCase()}
         </Text>
        </TouchableOpacity>
       );
      })}
     </View>
    </View>
   </View>
  </View>
 );
};

const styles = StyleSheet.create({
 container: { flex: 1, padding: spacing.md, gap: spacing.md },
 emergencyBanner: { backgroundColor: colors.dangerSoft, borderRadius: radius.md, padding: spacing.sm },
 emergencyText: { color: colors.danger, fontSize: 13 },
 card: { backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.md, borderWidth: 1, borderColor: colors.border, gap: spacing.md },
 row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
 title: { color: colors.textPrimary, fontSize: 18, fontWeight: '700' },
 label: { color: colors.textSecondary, fontSize: 13 },
 section: { gap: spacing.sm },
 speedValue: { color: colors.textPrimary, fontSize: 28, fontWeight: '700' },
 speedButtonsRow: { flexDirection: 'row', gap: spacing.sm },
 speedButton: { flex: 1, paddingVertical: spacing.sm, borderRadius: radius.md, backgroundColor: colors.accentDark, alignItems: 'center', justifyContent: 'center' },
 speedButtonText: { color: 'white', fontWeight: '600' },
 chipRow: { flexDirection: 'row', gap: spacing.sm },
 chip: { flex: 1, paddingVertical: spacing.sm, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
 chipActive: { backgroundColor: colors.accentSoft, borderColor: colors.accent },
 chipText: { color: colors.textSecondary, fontSize: 13, fontWeight: '500' },
 chipTextActive: { color: colors.accentDark },
 helper: { color: colors.textSecondary, fontSize: 12 },
 disabledButton: { opacity: 0.55 },
});
