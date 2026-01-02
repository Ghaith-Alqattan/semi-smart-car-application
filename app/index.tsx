import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { SafeAreaView, StyleSheet, View } from 'react-native';

import { BottomTabs } from '@/components/BottomTabs';
import { TopBar } from '@/components/TopBar';
import { colors } from '@/constants/theme';
import { RootScreen } from '@/types/navigation';

import { AdaptiveCruiseScreen } from '@/screens/AdaptiveCruiseScreen';
import { AutoParkingScreen } from '@/screens/AutoParkingScreen';
import { BlindSpotScreen } from '@/screens/BlindSpotScreen';
import { DashboardScreen } from '@/screens/DashboardScreen';
import { EmergencyStopScreen } from '@/screens/EmergencyStopScreen';
import { ManualControlScreen } from '@/screens/ManualControlScreen';
import { useCarSocket } from '@/services/carSocket';

// your laptop ip
const WS_URL = 'ws://192.168.1.105:8765';

function resolveSetState<T>(prev: T, action: React.SetStateAction<T>): T {
  return typeof action === 'function' ? (action as (prev: T) => T)(prev) : action;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = React.useState<RootScreen>('Dashboard');
  const { connected, telemetry, send } = useCarSocket(WS_URL);

  const [uiCruise, setUiCruise] = React.useState({
    enabled: false,
    targetSpeed: 8,
    followingDistance: 'medium' as any,
  });

  const [uiBlindSpot, setUiBlindSpot] = React.useState({
    enabled: false,
    leftWarning: false,
    rightWarning: false,
  });

  const [uiAutoParking, setUiAutoParking] = React.useState<any>({
    enabled: false,
    mode: 'idle' as any,
    progress: 0,
    stage: 'idle',
    side: 'none',
  });

  React.useEffect(() => {
    if (!telemetry) return;

    setUiCruise((p) => ({
      ...p,
      enabled: telemetry.features.adaptiveCruise,
      targetSpeed: telemetry.cruise?.targetSpeedKmh ?? p.targetSpeed,
      followingDistance: telemetry.cruise?.followingDistance ?? p.followingDistance,
    }));

    setUiBlindSpot((p) => ({
      ...p,
      enabled: telemetry.features.blindSpot,
      leftWarning: telemetry.blindSpot?.leftWarning ?? false,
      rightWarning: telemetry.blindSpot?.rightWarning ?? false,
    }));

    const stage = telemetry.autopark?.stage ?? 'idle';
    const active = telemetry.autopark?.active ?? false;

    setUiAutoParking((p: any) => ({
      ...p,
      enabled: telemetry.features.autoParking,
      mode: stage === 'parked' ? 'parked' : active ? 'parking' : 'idle',
      progress: telemetry.autopark?.progress ?? 0,
      stage,
      side: telemetry.autopark?.side ?? 'none',
    }));
  }, [telemetry]);

  const titleForScreen: Record<RootScreen, string> = {
    Dashboard: 'Dashboard',
    ManualControl: 'Manual Control',
    AdaptiveCruise: 'Adaptive Cruise',
    BlindSpot: 'Blind Spot',
    AutoParking: 'Auto Parking',
    EmergencyStop: 'Emergency Stop',
  };

  const emergencyEngaged = telemetry?.features.emergencyStop ?? false;

  const renderScreen = () => {
    switch (currentScreen) {
      case 'Dashboard':
        return (
          <DashboardScreen
            adaptiveCruise={uiCruise as any}
            blindSpot={uiBlindSpot as any}
            laneKeeping={{ enabled: false, laneOffset: 0 }}
            autoParking={uiAutoParking as any}
            emergencyStop={{ engaged: emergencyEngaged }}
            onNavigate={setCurrentScreen}
          />
        );

      case 'ManualControl':
        return <ManualControlScreen connected={connected} telemetry={telemetry} send={send} />;

      case 'AdaptiveCruise':
        return (
          <AdaptiveCruiseScreen
            state={uiCruise as any}
            setState={(action) => {
              setUiCruise((prev) => {
                const next = resolveSetState(prev, action);

                send({ type: 'setFeature', feature: 'adaptiveCruise', enabled: next.enabled });
                send({
                  type: 'cruiseConfig',
                  targetSpeed: next.targetSpeed,
                  followingDistance: next.followingDistance,
                });

                return next;
              });
            }}
            isEmergencyEngaged={emergencyEngaged}
          />
        );

      case 'BlindSpot':
        return (
          <BlindSpotScreen
            state={uiBlindSpot as any}
            setState={(action) => {
              setUiBlindSpot((prev) => {
                const next = resolveSetState(prev, action);
                send({ type: 'setFeature', feature: 'blindSpot', enabled: next.enabled });
                return next;
              });
            }}
            isEmergencyEngaged={emergencyEngaged}
          />
        );

      case 'AutoParking':
        return (
          <AutoParkingScreen
            state={uiAutoParking}
            setState={(action) => {
              setUiAutoParking((prev: any) => {
                const next = resolveSetState(prev, action);
                send({ type: 'setFeature', feature: 'autoParking', enabled: next.enabled });
                return next;
              });
            }}
            isEmergencyEngaged={emergencyEngaged}
            send={send}
          />
        );

      case 'EmergencyStop':
        return (
          <EmergencyStopScreen
            state={{ engaged: emergencyEngaged }}
            engageEmergency={() => send({ type: 'setFeature', feature: 'emergencyStop', enabled: true })}
            releaseEmergency={() => send({ type: 'setFeature', feature: 'emergencyStop', enabled: false })}
          />
        );

      default:
        return null;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <View style={styles.container}>
        <TopBar title={titleForScreen[currentScreen]} emergencyEngaged={emergencyEngaged} />
        <View style={styles.screenContainer}>{renderScreen()}</View>
        <BottomTabs current={currentScreen} onChange={setCurrentScreen} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.background, paddingTop: 50 },
  container: { flex: 1, backgroundColor: colors.background },
  screenContainer: { flex: 1 },
});
