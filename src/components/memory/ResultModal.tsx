import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { GameTheme } from '../../constants/gameTheme';
import { formatTime } from '../../utils/memoryMatch';
import GameButton from '../auth/GameButton';
import SaveStatus from '../common/SaveStatus';
import { SaveState } from '../../types/score';
import ShareButton from '../common/ShareButton';
import { Difficulty } from '../../types/memoryMatch';

const { colors } = GameTheme;

export type Outcome = 'won' | 'time' | 'lives';

type Props = {
  visible: boolean;
  outcome: Outcome;
  score: number;
  moves: number;
  seconds: number;
  pairsFound: number;
  totalPairs: number;
  hasNext: boolean;
  onNext: () => void;
  onRetry: () => void;
  onHome: () => void;
  saveState: SaveState;
  saveError: string;
  onRetrySave: () => void;
  difficulty: Difficulty;
  winTitle: string;
  nextLabel: string;
};

function ResultStat({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function getContent(outcome: Outcome, hasNext: boolean, winTitle: string) {
  switch (outcome) {
    case 'won':
      return { emoji: hasNext ? '🎉' : '🏆', title: winTitle };
    case 'time':
      return { emoji: '⏰', title: "Time's Up!" };
    case 'lives':
      return { emoji: '💔', title: 'Out of Lives!' };
  }
}

export default function ResultModal({
  visible, outcome, score, moves, seconds, pairsFound, totalPairs, difficulty,
  hasNext, winTitle, nextLabel, saveState, saveError, onRetrySave, onNext, onRetry, onHome,
}: Props) {
  const won = outcome === 'won';
  const { emoji, title } = getContent(outcome, hasNext, winTitle);

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onHome}>
      <View style={styles.overlay}>
        <View style={styles.card}>
          <Text style={styles.emoji}>{emoji}</Text>
          <Text style={styles.title}>{title}</Text>
          {!won ? (
            <Text style={styles.subtitle}>
              You found {pairsFound} of {totalPairs} pairs. Give it another go!
            </Text>
          ) : null}

          <View style={styles.statsRow}>
            {won ? (
              <ResultStat label="Score" value={String(score)} />
            ) : (
              <ResultStat label="Pairs" value={`${pairsFound}/${totalPairs}`} />
            )}
            <ResultStat label="Moves" value={String(moves)} />
            <ResultStat label="Time" value={formatTime(seconds)} />
          </View>
          
          {won ? <SaveStatus state={saveState} error={saveError} onRetry={onRetrySave} /> : null}
          {won && hasNext ? <GameButton title={nextLabel} onPress={onNext} /> : null}
          {!won ? <GameButton title="TRY AGAIN" onPress={onRetry} /> : null}

          {won ? (
            <TouchableOpacity style={styles.secondary} onPress={onRetry} activeOpacity={0.85}>
              <Text style={styles.secondaryText}>Play again</Text>
            </TouchableOpacity>
          ) : null}

          {won ? <ShareButton game="memory-match" difficulty={difficulty} score={score} /> : null}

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
  },
  emoji: { fontSize: 56, textAlign: 'center' },
  title: { color: colors.text, fontSize: 26, fontWeight: '900', textAlign: 'center', marginTop: 8 },
  subtitle: { color: colors.textMuted, fontSize: 14, textAlign: 'center', marginTop: 6 },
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