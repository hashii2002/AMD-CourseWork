import { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DifficultyColors, GameTheme } from '../../constants/gameTheme';
import { Difficulty } from '../../types/memoryMatch';
import { GameId } from '../../types/score';
import { formatPlayedAt } from '../../utils/date';
import { DIFFICULTY_CONFIG, formatTime } from '../../utils/memoryMatch';
import { formatEffort } from '../../utils/scoreText';

const { colors } = GameTheme;

const GAME_INFO: Record<GameId, { label: string; icon: React.ComponentProps<typeof Ionicons>['name'] }> = {
  'memory-match': { label: 'Memory Match', icon: 'grid' },
  'number-challenge': { label: 'Number Challenge', icon: 'calculator' },
};

type Props = {
  game: GameId;
  difficulty: Difficulty;
  score: number;
  moves: number;
  seconds: number;
  playedAt: Date;
};

function HistoryRowBase({ game, difficulty, score, moves, seconds, playedAt }: Props) {
  const info = GAME_INFO[game];
  const levelColor = DifficultyColors[difficulty];

  return (
    <View style={styles.row}>
      <View style={[styles.iconBox, { backgroundColor: levelColor }]}>
        <Ionicons name={info.icon} size={22} color="#fff" />
      </View>

      <View style={styles.info}>
        <View style={styles.titleRow}>
          <Text style={styles.title} numberOfLines={1}>
            {info.label}
          </Text>
          <View style={[styles.badge, { borderColor: levelColor }]}>
            <Text style={[styles.badgeText, { color: levelColor }]}>
              {DIFFICULTY_CONFIG[difficulty].label}
            </Text>
          </View>
        </View>
        <Text style={styles.details}>
          {formatEffort(game, moves)} · {formatTime(seconds)}
        </Text>
        <Text style={styles.date}>{formatPlayedAt(playedAt)}</Text>
      </View>

      <View style={styles.scoreBox}>
        <Text style={styles.score}>{score}</Text>
        <Text style={styles.scoreLabel}>points</Text>
      </View>
    </View>
  );
}

export default memo(HistoryRowBase);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    padding: 14,
    marginBottom: 10,
  },
  iconBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  info: { flex: 1, marginHorizontal: 12 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  title: { color: colors.text, fontSize: 16, fontWeight: '800', flexShrink: 1 },
  badge: { borderWidth: 1, borderRadius: 8, paddingHorizontal: 7, paddingVertical: 1 },
  badgeText: { fontSize: 10, fontWeight: '800', letterSpacing: 0.5 },
  details: { color: colors.textMuted, fontSize: 12, marginTop: 4 },
  date: { color: colors.textMuted, fontSize: 11, marginTop: 2 },
  scoreBox: { alignItems: 'flex-end' },
  score: { color: colors.text, fontSize: 22, fontWeight: '900' },
  scoreLabel: { color: colors.textMuted, fontSize: 11 },
});