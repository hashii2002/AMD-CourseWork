import { memo, useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { GameTheme } from '../../constants/gameTheme';

const { colors } = GameTheme;

type Props = {
  id: number;
  symbol: string;
  faceUp: boolean;
  matched: boolean;
  size: number;
  onPress: (id: number) => void;
};

function MemoryCardBase({ id, symbol, faceUp, matched, size, onPress }: Props) {
  const progress = useRef(new Animated.Value(faceUp ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: faceUp ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [faceUp, progress]);

  const backRotate = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });
  const frontRotate = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg'],
  });

  return (
    <Pressable
      onPress={() => onPress(id)}
      disabled={faceUp}
      style={{ width: size, height: size, margin: 5 }}
    >
      {/* Back face (hidden side) */}
      <Animated.View
        style={[
          styles.face,
          { transform: [{ perspective: 1000 }, { rotateY: backRotate }] },
        ]}
      >
        <LinearGradient
          colors={[colors.primary, '#4B2FD1']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.back}
        >
          <Text style={[styles.backText, { fontSize: size * 0.4 }]}>?</Text>
        </LinearGradient>
      </Animated.View>

      {/* Front face (symbol) */}
      <Animated.View
        style={[
          styles.face,
          styles.front,
          matched && styles.frontMatched,
          { transform: [{ perspective: 1000 }, { rotateY: frontRotate }] },
        ]}
      >
        <Text style={{ fontSize: size * 0.48 }}>{symbol}</Text>
      </Animated.View>
    </Pressable>
  );
}

export default memo(MemoryCardBase);

const styles = StyleSheet.create({
  face: {
    ...StyleSheet.absoluteFill,
    borderRadius: 16,
    backfaceVisibility: 'hidden',
    overflow: 'hidden',
  },
  back: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  backText: { color: 'rgba(255,255,255,0.85)', fontWeight: '900' },
  front: {
    backgroundColor: '#1E1A4D',
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  frontMatched: {
    backgroundColor: 'rgba(46,213,115,0.18)',
    borderColor: '#2ED573',
  },
});