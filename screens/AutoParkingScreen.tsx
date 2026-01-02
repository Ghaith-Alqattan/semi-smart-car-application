// src/screens/AutoParkingScreen.tsx
import React from 'react';
import { StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import { StatusBadge } from '../components/StatusBadge';
import { colors, radius, spacing } from '../constants/theme';

interface Props {
  state: any; // keep compatible with your existing state object (we add stage/side from telemetry)
  setState: React.Dispatch<React.SetStateAction<any>>;
  isEmergencyEngaged: boolean;
  send: (obj: any) => void;
}

export const AutoParkingScreen: React.FC<Props> = ({ state, setState, isEmergencyEngaged, send }) => {
  const disabled = isEmergencyEngaged;

  const toggleEnabled = () => {
    if (disabled) return;
    setState((prev: any) => ({ ...prev, enabled: !prev.enabled }));
  };

  const running = state.mode === 'scanning' || state.mode === 'parking';

  const start = (side: 'left' | 'right') => {
    if (!state.enabled || disabled || running) return;
    send({ type: 'autopark', action: 'start', side });
    // optimistic UI
    setState((p: any) => ({ ...p, mode: 'scanning', progress: 5, stage: 'scanning', side }));
  };

  const cancel = () => {
    if (disabled) return;
    send({ type: 'autopark', action: 'cancel' });
    setState((p: any) => ({ ...p, mode: 'idle', progress: 0, stage: 'idle', side: 'none' }));
  };

  return (
    <View style={styles.container}>
      {isEmergencyEngaged && (
        <View style={styles.emergencyBanner}>
          <Text style={styles.emergencyText}>
            Emergency stop is active. Parking is cancelled.
          </Text>
        </View>
      )}

      <View style={styles.card}>
        <View style={styles.headerRow}>
          <Text style={styles.title}>Auto Parking</Text>
          <StatusBadge
            label={state.mode === 'parked' ? 'Parked' : running ? 'Running' : 'Idle'}
            variant={state.mode === 'parked' ? 'success' : state.mode === 'idle' ? 'default' : 'warning'}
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
          Choose parking direction. Autopark runs alone and disables other features.
        </Text>

        <View style={styles.lot}>
          <View style={styles.progressBarOuter}>
            <View style={[styles.progressBarInner, { width: `${state.progress ?? 0}%` }]} />
          </View>

          <Text style={styles.progressLabel}>
            {state.mode === 'idle'
              ? 'Idle — press Left or Right to start.'
              : state.mode === 'scanning'
                ? `Scanning (${state.side ?? '—'})...`
                : state.mode === 'parking'
                  ? `Parking (${state.side ?? '—'}) • ${state.progress ?? 0}%`
                  : 'Parking complete.'}
          </Text>

          {!!state.stage && state.mode !== 'idle' && (
            <Text style={styles.stageText}>Stage: {state.stage}</Text>
          )}
        </View>

        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={[styles.actionButton, (!state.enabled || disabled || running) && styles.disabledButton]}
            onPress={() => start('left')}
            activeOpacity={0.8}
          >
            <Text style={styles.actionButtonText}>Park Left</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, (!state.enabled || disabled || running) && styles.disabledButton]}
            onPress={() => start('right')}
            activeOpacity={0.8}
          >
            <Text style={styles.actionButtonText}>Park Right</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.cancelBtn, (!running || disabled) && styles.disabledButton]}
          onPress={cancel}
          activeOpacity={0.8}
          disabled={!running || disabled}
        >
          <Text style={styles.cancelTxt}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.md, gap: spacing.md },
  emergencyBanner: { backgroundColor: colors.dangerSoft, borderRadius: radius.md, padding: spacing.sm },
  emergencyText: { color: colors.danger, fontSize: 13 },
  card: { flex: 1, backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.md, borderWidth: 1, borderColor: colors.border, gap: spacing.md },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { color: colors.textPrimary, fontSize: 18, fontWeight: '700' },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  label: { color: colors.textSecondary, fontSize: 13 },
  helper: { color: colors.textSecondary, fontSize: 12 },
  lot: { backgroundColor: colors.cardSoft, borderRadius: radius.lg, padding: spacing.md, gap: spacing.sm },
  progressBarOuter: { height: 10, borderRadius: 999, backgroundColor: '#0b1220', overflow: 'hidden', borderWidth: 1, borderColor: colors.border },
  progressBarInner: { height: '100%', backgroundColor: colors.accent },
  progressLabel: { color: colors.textSecondary, fontSize: 13 },
  stageText: { color: colors.textSecondary, fontSize: 12, opacity: 0.9 },
  actionsRow: { flexDirection: 'row', gap: spacing.sm },
  actionButton: { flex: 1, paddingVertical: spacing.sm, borderRadius: radius.md, backgroundColor: colors.accentDark, alignItems: 'center', justifyContent: 'center' },
  actionButtonText: { color: 'white', fontWeight: '700' },
  cancelBtn: { paddingVertical: spacing.sm, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  cancelTxt: { color: colors.textSecondary, fontWeight: '700' },
  disabledButton: { opacity: 0.5 },
});
