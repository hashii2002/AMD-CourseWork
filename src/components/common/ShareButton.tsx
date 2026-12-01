import { useState } from 'react';
import { Text, TouchableOpacity, ActivityIndicator, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GameTheme } from '../../constants/gameTheme';
import { Difficulty } from '../../types/memoryMatch';
import { GameId } from '../../types/score';
import { shareScore } from '../../utils/share';

const { colors } = GameTheme;

type Props = {
  game: GameId;
  difficulty: Difficulty;
  score: number;
};

export default function ShareButton({ game, difficulty, score }: Props) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handlePress = async () => {
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      await shareScore(game, difficulty, score);
    } catch (e) {
      console.warn('[share] failed', e);
      setError("Couldn't open the share menu. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <View>
      <TouchableOpacity style={styles.button} onPress={handlePress} activeOpacity={0.85} disabled={busy}>
        {busy ? (
          <ActivityIndicator size="small" color={colors.accent} />
        ) : (
          <>
            <Ionicons name="share-social-outline" size={20} color={colors.accent} />
            <Text style={styles.text}>Share score</Text>
          </>
        )}
      </TouchableOpacity>
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1.5,
    borderColor: colors.accent,
    borderRadius: 14,
    paddingVertical: 14,
    marginTop: 12,
  },
  text: { color: colors.accent, fontSize: 16, fontWeight: '700' },
  error: { color: colors.danger, fontSize: 12, textAlign: 'center', marginTop: 6 },
});