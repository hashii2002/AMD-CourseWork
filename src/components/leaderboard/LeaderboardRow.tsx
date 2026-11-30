import { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GameTheme } from '../../constants/gameTheme';
import { formatTime } from '../../utils/memoryMatch';
import { GameId } from '../../types/score';
import { formatEffort } from '../../utils/scoreText';

const { colors } = GameTheme;

const MEDALS = ['🥇', '🥈', '🥉'];
const RANK_COLORS = ['#FFC93C', '#C0C7D1', '#CD7F32'];

type Props = {
  rank: number;
  name: string;
  score: number;
  moves: number;
  seconds: number;
  isMe: boolean;
  game: GameId;
};

function LeaderboardRowBase({ rank, name, score, moves, seconds, isMe, game }: Props) {
  const topThree = rank <= 3;
  const borderColor = topThree ? RANK_COLORS[rank - 1] : isMe ? colors.accent : colors.border;

  return (
    <View style={[styles.row, { borderColor }, isMe && styles.rowMe]}>
      <View style={styles.rank}>
        {topThree ? (
          <Text style={styles.medal}>{MEDALS[rank - 1]}</Text>
        ) : (
          <Text style={styles.rankText}>{rank}</Text>
        )}
      </View>

      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>
            {name}
          </Text>
          {isMe ? (
            <View style={styles.youBadge}>
              <Text style={styles.youText}>YOU</Text>
            </View>
          ) : null}
        </View>
        <Text style={styles.details}>
          {formatEffort(game, moves)} · {formatTime(seconds)}
        </Text>
      </View>

      <Text style={styles.score}>{score}</Text>
    </View>
  );
}

export default memo(LeaderboardRowBase);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderRadius: 18,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 10,
  },
  rowMe: { backgroundColor: 'rgba(0,212,255,0.10)' },
  rank: { width: 40, alignItems: 'center' },
  medal: { fontSize: 26 },
  rankText: { color: colors.textMuted, fontSize: 18, fontWeight: '800' },
  info: { flex: 1, marginHorizontal: 8 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  name: { color: colors.text, fontSize: 16, fontWeight: '800', flexShrink: 1 },
  youBadge: {
    backgroundColor: colors.accent,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 1,
  },
  youText: { color: '#0B0B1E', fontSize: 10, fontWeight: '900' },
  details: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
  score: { color: colors.text, fontSize: 22, fontWeight: '900' },
});