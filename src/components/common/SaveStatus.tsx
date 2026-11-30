import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import { GameTheme } from '../../constants/gameTheme';
import { SaveState } from '../../types/score';

const { colors } = GameTheme;

type Props = {
  state: SaveState;
  error: string;
  onRetry: () => void;
};

export default function SaveStatus({ state, error, onRetry }: Props) {
  if (state === 'idle') return null;

  if (state === 'saving') {
    return (
      <View style={styles.row}>
        <ActivityIndicator size="small" color={colors.accent} />
        <Text style={styles.text}>Saving your score...</Text>
      </View>
    );
  }

  if (state === 'saved') {
    return (
      <View style={styles.row}>
        <Text style={styles.text}>✅ Score saved</Text>
      </View>
    );
  }

  if (state === 'queued') {
    return (
      <View style={styles.row}>
        <Text style={styles.text}>📡 You are offline. Your score will sync when you reconnect.</Text>
      </View>
    );
  }

  return (
    <View style={styles.errorBox}>
      <Text style={styles.errorText}>{error}</Text>
      <TouchableOpacity onPress={onRetry} style={styles.retry} activeOpacity={0.85}>
        <Text style={styles.retryText}>Retry</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 16,
  },
  text: { color: colors.textMuted, fontSize: 13, textAlign: 'center', flexShrink: 1 },
  errorBox: {
    backgroundColor: 'rgba(255,92,122,0.12)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    alignItems: 'center',
  },
  errorText: { color: colors.danger, fontSize: 13, textAlign: 'center' },
  retry: {
    marginTop: 8,
    borderWidth: 1,
    borderColor: colors.danger,
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 18,
  },
  retryText: { color: colors.danger, fontWeight: '700' },
});