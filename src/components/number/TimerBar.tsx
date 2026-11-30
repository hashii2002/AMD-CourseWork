import { useEffect, useRef } from 'react';
import { Animated, Text, View, StyleSheet } from 'react-native';
import { GameTheme } from '../../constants/gameTheme';

const { colors } = GameTheme;

type Props = { timeLeft: number; total: number };

export default function TimerBar({ timeLeft, total }: Props) {
  const progress = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: total > 0 ? timeLeft / total : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [timeLeft, total, progress]);

  const width = progress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  const color = timeLeft <= 3 ? '#FF4757' : timeLeft <= total / 2 ? '#FFA502' : colors.accent;

  return (
    <View style={styles.row}>
      <View style={styles.track}>
        <Animated.View style={[styles.bar, { width, backgroundColor: color }]} />
      </View>
      <Text style={[styles.time, { color }]}>{timeLeft}s</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  track: {
    flex: 1,
    height: 12,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 6,
    overflow: 'hidden',
  },
  bar: { height: 12, borderRadius: 6 },
  time: { width: 40, fontSize: 18, fontWeight: '900', textAlign: 'right' },
});