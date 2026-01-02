// src/screens/DashboardScreen.tsx
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { FeatureTile } from '../components/FeatureTile';
import { colors, spacing } from '../constants/theme';
import {
  AdaptiveCruiseState,
  AutoParkingState,
  BlindSpotState,
  EmergencyStopState,
  LaneKeepingState,
} from '../types/car';
import { RootScreen } from '../types/navigation';

interface Props {
  adaptiveCruise: AdaptiveCruiseState;
  blindSpot: BlindSpotState;
  laneKeeping: LaneKeepingState;
  autoParking: AutoParkingState;
  emergencyStop: EmergencyStopState;
  onNavigate: (screen: RootScreen) => void;
}

export const DashboardScreen: React.FC<Props> = ({
  adaptiveCruise,
  blindSpot,
  laneKeeping,
  autoParking,
  emergencyStop,
  onNavigate,
}) => {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.heading}>Overview</Text>
      <Text style={styles.subheading}>
        Monitor and configure driver assistance systems.
      </Text>

      <View style={styles.grid}>
        <FeatureTile
          title="Adaptive Cruise"
          description={`Target ${adaptiveCruise.targetSpeed} km/h • ${adaptiveCruise.followingDistance
            } gap`}
          icon="🛣️"
          statusLabel={adaptiveCruise.enabled ? 'Active' : 'Off'}
          statusVariant={adaptiveCruise.enabled ? 'success' : 'default'}
          onPress={() => onNavigate('AdaptiveCruise')}
        />
        <FeatureTile
          title="Blind Spot"
          description={
            blindSpot.enabled
              ? 'Side radar monitoring your blind spots.'
              : 'Disabled — swipe to enable.'
          }
          icon="👁️"
          statusLabel={blindSpot.enabled ? 'Monitoring' : 'Off'}
          statusVariant={blindSpot.enabled ? 'warning' : 'default'}
          onPress={() => onNavigate('BlindSpot')}
        />
        <FeatureTile
          title="Auto Parking"
          description={
            autoParking.mode === 'idle'
              ? 'Tap to start scanning for a parking spot.'
              : `Mode: ${autoParking.mode} • ${autoParking.progress}%`
          }
          icon="🅿️"
          statusLabel={
            autoParking.mode === 'parked'
              ? 'Parked'
              : autoParking.mode === 'idle'
                ? 'Idle'
                : 'Running'
          }
          statusVariant={
            autoParking.mode === 'parked'
              ? 'success'
              : autoParking.mode === 'idle'
                ? 'default'
                : 'warning'
          }
          onPress={() => onNavigate('AutoParking')}
        />
        <FeatureTile
          title="Emergency Stop"
          description={
            emergencyStop.engaged
              ? 'All systems overridden. Vehicle forced to a stop.'
              : 'Instantly stop and override all assist systems.'
          }
          icon="⛔"
          statusLabel={emergencyStop.engaged ? 'Engaged' : 'Standby'}
          statusVariant={emergencyStop.engaged ? 'danger' : 'default'}
          onPress={() => onNavigate('EmergencyStop')}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
    paddingTop: spacing.sm,
    gap: spacing.md,
  },
  heading: {
    color: colors.textPrimary,
    fontSize: 20,
    fontWeight: '700',
  },
  subheading: {
    color: colors.textSecondary,
    fontSize: 13,
    marginBottom: spacing.md,
  },
  grid: {
    gap: spacing.md,
  },
});
