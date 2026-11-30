import { useEffect, useRef } from 'react';
import { Animated, Text, View, StyleSheet } from 'react-native';
import { GameTheme } from '../../constants/gameTheme';

const { colors } = GameTheme;

export default function PreviewBanner({ seconds }: { seconds: number }) {
  const progress = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const animation = Animated.timing(progress, {
      toValue: 0,
      duration: seconds * 1000,
      useNativeDriver: false,
    });
    animation.start();
    return () => animation.stop();
  }, [progress, seconds]);

  const width = progress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] });

  return (
    <View style={styles.container}>
      <Text style={styles.text}>👀 Memorize the cards!</Text>
      <View style={styles.track}>
        <Animated.View style={[styles.bar, { width }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(0,212,255,0.12)',
    borderWidth: 1,
    borderColor: colors.accent,
    borderRadius: 14,
    padding: 12,
    marginTop: 16,
  },
  text: { color: colors.accent, fontWeight: '800', textAlign: 'center', marginBottom: 8 },
  track: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  bar: { height: 6, backgroundColor: colors.accent, borderRadius: 3 },
});