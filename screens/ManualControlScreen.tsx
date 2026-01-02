//screens/ManualControlScreen.tsx

import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, spacing, radius } from '../constants/theme';
import { VirtualJoystick } from '../components/VirtualJoystick';
import { TelemetryPacket } from '../services/carSocket';
import { StatusBadge } from '../components/StatusBadge';

type Props = {
 connected: boolean;
 telemetry: TelemetryPacket | null;
 send: (obj: any) => void;
};

export const ManualControlScreen: React.FC<Props> = ({ connected, telemetry, send }) => {
 const yaw = telemetry?.sensors.yawDeg ?? 0;
 const front = telemetry?.sensors.frontCm ?? -1;

 return (
  <View style={styles.container}>
   <View style={styles.headerRow}>
    <Text style={styles.title}>Manual Control</Text>
    <StatusBadge label={connected ? 'Connected' : 'Offline'} variant={connected ? 'success' : 'danger'} />
   </View>

   <View style={styles.statsRow}>
    <View style={styles.statCard}>
     <Text style={styles.statLabel}>Yaw</Text>
     <Text style={styles.statValue}>{yaw.toFixed(1)}°</Text>
    </View>
    <View style={styles.statCard}>
     <Text style={styles.statLabel}>Front</Text>
     <Text style={styles.statValue}>{front > 0 ? `${front.toFixed(1)} cm` : '—'}</Text>
    </View>
   </View>

   <View style={styles.joyWrap}>
    <VirtualJoystick
     onChange={(x, y) => {
      send({ type: 'manual', x, y });
     }}
    />
   </View>

   <View style={styles.spinRow}>
    <TouchableOpacity
     style={styles.spinBtn}
     onPress={() => send({ type: 'spin', dir: 'left' })}
     activeOpacity={0.85}
    >
     <Text style={styles.spinTxt}>⟲ Spin 90°</Text>
     <Text style={styles.spinSub}>Left</Text>
    </TouchableOpacity>

    <TouchableOpacity
     style={styles.spinBtn}
     onPress={() => send({ type: 'spin', dir: 'right' })}
     activeOpacity={0.85}
    >
     <Text style={styles.spinTxt}>⟳ Spin 90°</Text>
     <Text style={styles.spinSub}>Right</Text>
    </TouchableOpacity>
   </View>

   <TouchableOpacity
    style={styles.resetHeading}
    onPress={() => send({ type: 'resetHeading' })}
    activeOpacity={0.85}
   >
    <Text style={styles.resetHeadingText}>Reset heading hold (match current yaw)</Text>
   </TouchableOpacity>
  </View>
 );
};

const styles = StyleSheet.create({
 container: { flex: 1, padding: spacing.md, gap: spacing.md },
 headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
 title: { color: colors.textPrimary, fontSize: 18, fontWeight: '800' },

 statsRow: { flexDirection: 'row', gap: spacing.sm },
 statCard: {
  flex: 1,
  backgroundColor: colors.card,
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: radius.lg,
  padding: spacing.md,
 },
 statLabel: { color: colors.textSecondary, fontSize: 12 },
 statValue: { color: colors.textPrimary, fontSize: 18, fontWeight: '700', marginTop: spacing.xs },

 joyWrap: { alignItems: 'center', marginTop: spacing.sm },

 spinRow: { flexDirection: 'row', gap: spacing.sm },
 spinBtn: {
  flex: 1,
  backgroundColor: colors.card,
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: radius.lg,
  padding: spacing.md,
  alignItems: 'center',
 },
 spinTxt: { color: colors.textPrimary, fontWeight: '800' },
 spinSub: { color: colors.textSecondary, marginTop: 4 },

 resetHeading: {
  backgroundColor: colors.cardSoft,
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: radius.md,
  padding: spacing.sm,
  alignItems: 'center',
 },
 resetHeadingText: { color: colors.textSecondary, fontSize: 12 },
});
