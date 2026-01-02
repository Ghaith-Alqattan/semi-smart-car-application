// src/screens/LaneKeepingScreen.tsx
import React from 'react';
import {
 StyleSheet,
 Switch,
 Text,
 TouchableOpacity,
 View,
 ViewStyle,
} from 'react-native';
import { StatusBadge } from '../components/StatusBadge';
import { colors, radius, spacing } from '../constants/theme';
import { LaneKeepingState } from '../types/car';

interface Props {
 state: LaneKeepingState;
 setState: React.Dispatch<React.SetStateAction<LaneKeepingState>>;
 isEmergencyEngaged: boolean;
}

export const LaneKeepingScreen: React.FC<Props> = ({
 state,
 setState,
 isEmergencyEngaged,
}) => {
 const disabled = isEmergencyEngaged;

 const toggleEnabled = () => {
  if (disabled) return;
  setState((prev) => ({ ...prev, enabled: !prev.enabled }));
 };

 const adjustOffset = (delta: number) => {
  if (!state.enabled || disabled) return;
  setState((prev) => ({
   ...prev,
   laneOffset: Math.max(-1, Math.min(1, prev.laneOffset + delta)),
  }));
 };

 const offsetPercentage = state.laneOffset * 50; // -50% to 50%

 return (
  <View style={styles.container}>
   {isEmergencyEngaged && (
    <View style={styles.emergencyBanner}>
     <Text style={styles.emergencyText}>
      Emergency stop is active. Lane assist is paused.
     </Text>
    </View>
   )}

   <View style={styles.card}>
    <View style={styles.headerRow}>
     <Text style={styles.title}>Lane Keeping Assist</Text>
     <StatusBadge
      label={state.enabled ? 'Active' : 'Off'}
      variant={state.enabled ? 'success' : 'default'}
     />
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

    <Text style={styles.helper}>
     Lane assist gently steers to keep the vehicle centered in the lane.
    </Text>

    <View style={styles.visualContainer}>
     <View style={styles.laneLeft} />
     <View style={styles.laneRight} />
     <View
      style={[
       styles.car,
       {
        transform: [{ translateX: offsetPercentage }],
       },
      ]}
     >
      <Text style={styles.carEmoji}>🚗</Text>
     </View>
    </View>

    <View style={styles.controlsRow}>
     <TouchableOpacity
      style={[styles.button, disabled && styles.disabledButton]}
      onPress={() => adjustOffset(-0.1)}
      activeOpacity={0.8}
     >
      <Text style={styles.buttonText}>Nudge Left</Text>
     </TouchableOpacity>
     <TouchableOpacity
      style={[styles.button, disabled && styles.disabledButton]}
      onPress={() => adjustOffset(0.1)}
      activeOpacity={0.8}
     >
      <Text style={styles.buttonText}>Nudge Right</Text>
     </TouchableOpacity>
    </View>

    <Text style={styles.offsetLabel}>
     Lane offset: {state.laneOffset.toFixed(2)}
    </Text>
   </View>
  </View>
 );
};

const laneBase: ViewStyle = {
 position: 'absolute',
 width: 4,
 height: '90%',
 backgroundColor: colors.border,
};

const styles = StyleSheet.create({
 container: {
  flex: 1,
  padding: spacing.md,
 },
 emergencyBanner: {
  backgroundColor: colors.dangerSoft,
  borderRadius: radius.md,
  padding: spacing.sm,
  marginBottom: spacing.md,
 },
 emergencyText: {
  color: colors.danger,
  fontSize: 13,
 },
 card: {
  flex: 1,
  backgroundColor: colors.card,
  borderRadius: radius.lg,
  padding: spacing.md,
  borderWidth: 1,
  borderColor: colors.border,
 },
 headerRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: spacing.md,
 },
 title: {
  color: colors.textPrimary,
  fontSize: 18,
  fontWeight: '700',
 },
 row: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: spacing.sm,
 },
 label: {
  color: colors.textSecondary,
  fontSize: 13,
 },
 helper: {
  color: colors.textSecondary,
  fontSize: 12,
  marginBottom: spacing.md,
 },
 visualContainer: {
  flex: 1,
  marginTop: spacing.sm,
  backgroundColor: colors.cardSoft,
  borderRadius: radius.lg,
  overflow: 'hidden',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: spacing.md,
 },
 laneLeft: {
  ...laneBase,
  left: '25%',
 },
 laneRight: {
  ...laneBase,
  right: '25%',
 },
 car: {
  position: 'absolute',
  width: 60,
  height: 90,
  borderRadius: radius.md,
  backgroundColor: '#020617',
  alignItems: 'center',
  justifyContent: 'center',
 },
 carEmoji: {
  fontSize: 40,
 },
 controlsRow: {
  flexDirection: 'row',
  marginTop: spacing.sm,
  marginBottom: spacing.sm,
 },
 button: {
  flex: 1,
  paddingVertical: spacing.sm,
  borderRadius: radius.md,
  backgroundColor: colors.accentDark,
  alignItems: 'center',
  marginHorizontal: spacing.xs,
 },
 buttonText: {
  color: 'white',
  fontWeight: '600',
  fontSize: 13,
 },
 offsetLabel: {
  color: colors.textSecondary,
  fontSize: 12,
 },
 disabledButton: {
  opacity: 0.4,
 },
});
