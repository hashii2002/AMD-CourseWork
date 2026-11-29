import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GameTheme } from '../../constants/gameTheme';
import { formatTime } from '../../utils/memoryMatch';

const { colors } = GameTheme;

type Props = {
  moves: number;
  seconds: number;
  pairsFound: number;
  totalPairs: number;
  levelLabel: string;
};

function Stat({ icon, value, label }: { icon: React.ComponentProps<typeof Ionicons>['name']; value: string; label: string }) {
  return (
    <View style={styles.stat}>
      <Ionicons name={icon} size={18} color={colors.accent} />
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

export default function GameHeader({ moves, seconds, pairsFound, totalPairs, levelLabel }: Props) {
  return (
    <View>
      <Text style={styles.level}>{levelLabel.toUpperCase()}</Text>
      <View style={styles.row}>
        <Stat icon="time" value={formatTime(seconds)} label="Time" />
        <Stat icon="footsteps" value={String(moves)} label="Moves" />
        <Stat icon="checkmark-done" value={`${pairsFound}/${totalPairs}`} label="Pairs" />
      </View>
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
  value: { color: colors.text, fontSize: 20, fontWeight: '800', marginTop: 4 },
  label: { color: colors.textMuted, fontSize: 11, marginTop: 2 },
});