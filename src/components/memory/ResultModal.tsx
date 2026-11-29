import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { GameTheme } from '../../constants/gameTheme';
import { formatTime } from '../../utils/memoryMatch';
import GameButton from '../auth/GameButton';

const { colors } = GameTheme;

type Props = {
  visible: boolean;
  score: number;
  moves: number;
  seconds: number;
  hasNext: boolean;
  onNext: () => void;
  onRetry: () => void;
  onHome: () => void;
};

function ResultStat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export default function ResultModal({
  visible, score, moves, seconds, hasNext, onNext, onRetry, onHome,
}: Props) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onHome}>
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.emoji}>{hasNext ? '🎉' : '🏆'}</Text>
          <Text style={styles.title}>{hasNext ? 'Level Complete!' : 'You Mastered It!'}</Text>

          <View style={styles.statsRow}>
            <ResultStat label="Score" value={String(score)} />
            <ResultStat label="Moves" value={String(moves)} />
            <ResultStat label="Time" value={formatTime(seconds)} />
          </View>

          {hasNext ? <GameButton title="NEXT LEVEL" onPress={onNext} /> : null}

          <TouchableOpacity style={styles.secondary} onPress={onRetry} activeOpacity={0.85}>
            <Text style={styles.secondaryText}>Play again</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={onHome} style={styles.homeLink}>
            <Text style={styles.homeText}>Back to home</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.75)',
    justifyContent: 'center',
    padding: 24,
  },
  card: {
    backgroundColor: colors.bgMid,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 28,
    padding: 24,
    alignItems: 'stretch',
  },
  emoji: { fontSize: 56, textAlign: 'center' },
  title: { color: colors.text, fontSize: 26, fontWeight: '900', textAlign: 'center', marginTop: 8 },
  statsRow: { flexDirection: 'row', marginVertical: 22, gap: 10 },
  stat: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 14,
    paddingVertical: 14,
  },
  statValue: { color: colors.text, fontSize: 22, fontWeight: '800' },
  statLabel: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  secondary: {
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  secondaryText: { color: colors.text, fontSize: 16, fontWeight: '700' },
  homeLink: { alignItems: 'center', marginTop: 16 },
  homeText: { color: colors.textMuted, fontSize: 15 },
});