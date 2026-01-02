//components/VirtualJoystick.tsx
import React from 'react';
import { View, StyleSheet, PanResponder, Animated } from 'react-native';
import { colors } from '../constants/theme';

type Props = {
 size?: number;
 onChange: (x: number, y: number) => void; // [-1..1], y=forward
 onRelease?: () => void;
};

export const VirtualJoystick: React.FC<Props> = ({
 size = 220,
 onChange,
 onRelease,
}) => {
 const radius = size / 2;
 const knobSize = size * 0.38;
 const knobRadius = knobSize / 2;

 const pos = React.useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;

 const emit = React.useRef({ lastMs: 0 });
 const emitThrottled = (x: number, y: number) => {
  const now = Date.now();
  if (now - emit.current.lastMs < 40) return; // ~25Hz
  emit.current.lastMs = now;
  onChange(x, y);
 };

 const panResponder = React.useMemo(
  () =>
   PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderMove: (_, g) => {
     let dx = g.dx;
     let dy = g.dy;

     const dist = Math.sqrt(dx * dx + dy * dy);
     const max = radius - knobRadius;
     if (dist > max) {
      const scale = max / dist;
      dx *= scale;
      dy *= scale;
     }

     pos.setValue({ x: dx, y: dy });

     const nx = dx / max;      // right positive
     const ny = -dy / max;     // up = forward
     emitThrottled(nx, ny);
    },
    onPanResponderRelease: () => {
     Animated.spring(pos, {
      toValue: { x: 0, y: 0 },
      useNativeDriver: false,
     }).start();
     onChange(0, 0);
     onRelease?.();
    },
   }),
  [onChange, onRelease, pos, radius, knobRadius],
 );

 return (
  <View style={[styles.base, { width: size, height: size, borderRadius: radius }]}>
   <View style={styles.crosshair} />
   <Animated.View
    {...panResponder.panHandlers}
    style={[
     styles.knob,
     {
      width: knobSize,
      height: knobSize,
      borderRadius: knobRadius,
      transform: [{ translateX: pos.x }, { translateY: pos.y }],
     },
    ]}
   />
  </View>
 );
};

const styles = StyleSheet.create({
 base: {
  backgroundColor: colors.card,
  borderWidth: 1,
  borderColor: colors.border,
  alignItems: 'center',
  justifyContent: 'center',
  overflow: 'hidden',
 },
 crosshair: {
  position: 'absolute',
  width: '80%',
  height: 1,
  backgroundColor: colors.border,
 },
 knob: {
  backgroundColor: colors.accentDark,
  borderWidth: 1,
  borderColor: colors.accent,
 },
});
