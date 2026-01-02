// src/screens/BlindSpotScreen.tsx
import React from 'react';
import { StyleSheet, Switch, Text, View, ViewStyle } from 'react-native';
import { StatusBadge } from '../components/StatusBadge';
import { colors, radius, spacing } from '../constants/theme';
import { BlindSpotState } from '../types/car';

interface Props {
  state: BlindSpotState;
  setState: React.Dispatch<React.SetStateAction<BlindSpotState>>;
  isEmergencyEngaged: boolean;
}

export const BlindSpotScreen: React.FC<Props> = ({ state, setState, isEmergencyEngaged }) => {
  const disabled = isEmergencyEngaged;

  const toggleEnabled = () => {
    if (disabled) return;
    setState((prev) => ({ ...prev, enabled: !prev.enabled }));
  };

  return (
    <View style={styles.container}>
      {isEmergencyEngaged && (
        <View style={styles.emergencyBanner}>
          <Text style={styles.emergencyText}>
            Emergency stop is active. Monitoring is paused.
          </Text>
        </View>
      )}

      <View style={styles.card}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Blind Spot Monitoring</Text>
          <StatusBadge label={state.enabled ? 'Monitoring' : 'Off'} variant={state.enabled ? 'warning' : 'default'} />
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>System</Text>
          <Switch
            value={state.enabled && !disabled}
            onValueChange={toggleEnabled}
            thumbColor={state.enabled && !disabled ? colors.warning : '#fff'}
            trackColor={{ false: colors.border, true: '#fbbf24' }}
            disabled={disabled}
          />
        </View>

        <Text style={styles.helper}>
          Zones turn red automatically when an obstacle is detected.
        </Text>

        <View style={styles.visualContainer}>
          <View style={styles.lane} />
          <View style={styles.car}>
            <Text style={styles.carEmoji}>🚗</Text>
          </View>

          <View
            style={[
              styles.blindZoneLeft,
              state.enabled && state.leftWarning && styles.blindZoneActive,
            ]}
          >
            <Text style={styles.zoneLabel}>Left</Text>
          </View>

          <View
            style={[
              styles.blindZoneRight,
              state.enabled && state.rightWarning && styles.blindZoneActive,
            ]}
          >
            <Text style={styles.zoneLabel}>Right</Text>
          </View>
        </View>

        <View style={styles.warningRow}>
          <Text style={styles.warningText}>
            {state.enabled
              ? state.leftWarning || state.rightWarning
                ? 'Obstacle detected in blind spot.'
                : 'No obstacles detected.'
              : 'System is off.'}
          </Text>
        </View>
      </View>
    </View>
  );
};

const zoneBase: ViewStyle = {
  position: 'absolute',
  width: '30%',
  height: '70%',
  borderRadius: radius.md,
  borderWidth: 1,
  borderColor: colors.border,
  alignItems: 'center',
  justifyContent: 'center',
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.md },
  emergencyBanner: { backgroundColor: colors.dangerSoft, borderRadius: radius.md, padding: spacing.sm, marginBottom: spacing.md },
  emergencyText: { color: colors.danger, fontSize: 13 },
  card: { flex: 1, backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.md, borderWidth: 1, borderColor: colors.border },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.md },
  title: { color: colors.textPrimary, fontSize: 18, fontWeight: '700' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.sm },
  label: { color: colors.textSecondary, fontSize: 13 },
  helper: { color: colors.textSecondary, fontSize: 12, marginBottom: spacing.md },
  visualContainer: { flex: 1, backgroundColor: colors.cardSoft, borderRadius: radius.lg, marginTop: spacing.sm, overflow: 'hidden', justifyContent: 'center', alignItems: 'center' },
  lane: { width: 4, height: '90%', backgroundColor: colors.border },
  car: { position: 'absolute', width: 60, height: 90, borderRadius: radius.md, backgroundColor: '#020617', alignItems: 'center', justifyContent: 'center' },
  carEmoji: { fontSize: 40 },
  blindZoneLeft: { ...zoneBase, left: spacing.sm, backgroundColor: '#020617' },
  blindZoneRight: { ...zoneBase, right: spacing.sm, backgroundColor: '#020617' },
  blindZoneActive: { backgroundColor: '#7f1d1d', borderColor: colors.danger },
  zoneLabel: { color: colors.textSecondary, fontSize: 12 },
  warningRow: { paddingVertical: spacing.sm, marginTop: spacing.sm },
  warningText: { color: colors.textSecondary, fontSize: 13 },
});
