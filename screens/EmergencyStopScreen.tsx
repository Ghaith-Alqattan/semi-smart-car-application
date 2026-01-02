// src/screens/EmergencyStopScreen.tsx
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { StatusBadge } from '../components/StatusBadge';
import { colors, radius, spacing } from '../constants/theme';
import { EmergencyStopState } from '../types/car';

interface Props {
 state: EmergencyStopState;
 engageEmergency: () => void;
 releaseEmergency: () => void;
}

export const EmergencyStopScreen: React.FC<Props> = ({
 state,
 engageEmergency,
 releaseEmergency,
}) => {
 return (
  <View style={styles.container}>
   <View style={styles.card}>
    <View style={styles.headerRow}>
     <Text style={styles.title}>Emergency Stop</Text>
     <StatusBadge
      label={state.engaged ? 'ENGAGED' : 'Standby'}
      variant={state.engaged ? 'danger' : 'default'}
     />
    </View>

    <Text style={styles.warningTitle}>For simulation only</Text>
    <Text style={styles.helper}>
     In a real vehicle, Emergency Stop would force braking, disable
     acceleration, and override all assistance systems. This screen only
     simulates that behaviour at UI level.
    </Text>

    <View style={styles.buttonWrapper}>
     <TouchableOpacity
      style={[
       styles.button,
       state.engaged ? styles.buttonRelease : styles.buttonEngage,
      ]}
      activeOpacity={0.9}
      onPress={state.engaged ? releaseEmergency : engageEmergency}
     >
      <Text style={styles.buttonLabel}>
       {state.engaged ? 'Release Emergency' : 'EMERGENCY STOP'}
      </Text>
     </TouchableOpacity>
    </View>

    <View style={styles.infoBox}>
     <Text style={styles.infoText}>
      When engaged, all systems (Cruise, Blind Spot, Lane, Parking) are
      forced off and controls are disabled until you release emergency
      mode.
     </Text>
    </View>
   </View>
  </View>
 );
};

const styles = StyleSheet.create({
 container: {
  flex: 1,
  padding: spacing.md,
 },
 card: {
  flex: 1,
  backgroundColor: colors.card,
  borderRadius: radius.lg,
  padding: spacing.md,
  borderWidth: 1,
  borderColor: colors.border,
  justifyContent: 'space-between',
  gap: spacing.md,
 },
 headerRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
 },
 title: {
  color: colors.textPrimary,
  fontSize: 20,
  fontWeight: '700',
 },
 warningTitle: {
  color: colors.danger,
  fontSize: 14,
  fontWeight: '600',
  textTransform: 'uppercase',
 },
 helper: {
  color: colors.textSecondary,
  fontSize: 13,
 },
 buttonWrapper: {
  alignItems: 'center',
 },
 button: {
  width: 220,
  height: 220,
  borderRadius: 110,
  alignItems: 'center',
  justifyContent: 'center',
  borderWidth: 6,
 },
 buttonEngage: {
  backgroundColor: colors.danger,
  borderColor: '#7f1d1d',
 },
 buttonRelease: {
  backgroundColor: '#16a34a',
  borderColor: '#065f46',
 },
 buttonLabel: {
  color: 'white',
  fontSize: 18,
  fontWeight: '800',
  textAlign: 'center',
 },
 infoBox: {
  backgroundColor: colors.cardSoft,
  borderRadius: radius.md,
  padding: spacing.sm,
  borderWidth: 1,
  borderColor: colors.border,
 },
 infoText: {
  color: colors.textSecondary,
  fontSize: 12,
 },
});
