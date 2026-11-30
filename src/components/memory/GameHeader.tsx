import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GameTheme } from '../../constants/gameTheme';
import { formatTime } from '../../utils/memoryMatch';

const { colors } = GameTheme;

const DANGER_COLOR = '#FF4757';
const LOW_TIME_SECONDS = 10;

type Props = {
  moves: number;
  seconds: number;
  pairsFound: number;
  totalPairs: number;
  levelLabel: string;
  timeLimit: number | null;
  mistakes: number;
  maxMistakes: number | null;
};

type StatProps = {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  value: string;
  label: string;
  danger?: boolean;
};

function Stat({ icon, value, label, danger }: StatProps) {
  return (
    <View style={[styles.stat, danger && styles.statDanger]}>
      <Ionicons name={icon} size={18} color={danger ? DANGER_COLOR : colors.accent} />
      <Text style={[styles.value, danger && { color: DANGER_COLOR }]}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

export default function GameHeader({
  moves, seconds, pairsFound, totalPairs, levelLabel, timeLimit, mistakes, maxMistakes,
}: Props) {
  const hasCountdown = timeLimit !== null;
  const timeValue = hasCountdown ? Math.max(0, timeLimit - seconds) : seconds;
  const lowTime = hasCountdown && timeValue <= LOW_TIME_SECONDS;

  return (
    <View>
      <Text style={styles.level}>{levelLabel.toUpperCase()}</Text>

      <View style={styles.row}>
        <Stat
          icon="time"
          value={formatTime(timeValue)}
          label={hasCountdown ? 'Time left' : 'Time'}
          danger={lowTime}
        />
        <Stat icon="footsteps" value={String(moves)} label="Moves" />
        <Stat icon="checkmark-done" value={`${pairsFound}/${totalPairs}`} label="Pairs" />
      </View>

      {maxMistakes !== null ? (
        <View style={styles.hearts}>
          {Array.from({ length: maxMistakes }, (_, index) => {
            const alive = index < maxMistakes - mistakes;
            return (
              <Ionicons
                key={index}
                name={alive ? 'heart' : 'heart-outline'}
                size={20}
                color={alive ? DANGER_COLOR : colors.textMuted}
              />
            );
          })}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  level: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 2,
    textAlign: 'center',
    marginBottom: 10,
  },
  row: { flexDirection: 'row', gap: 10 },
  stat: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    paddingVertical: 12,
  },
  statDanger: { borderColor: DANGER_COLOR, backgroundColor: 'rgba(255,71,87,0.12)' },
  value: { color: colors.text, fontSize: 20, fontWeight: '800', marginTop: 4 },
  label: { color: colors.textMuted, fontSize: 11, marginTop: 2 },
  hearts: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 4,
    marginTop: 12,
  },
});