import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GameTheme } from '../../constants/gameTheme';
import { Difficulty } from '../../types/memoryMatch';
import { DIFFICULTY_CONFIG } from '../../utils/memoryMatch';

const { colors } = GameTheme;

type Option = {
  key: Difficulty;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  color: string;
};

const OPTIONS: Option[] = [
  { key: 'easy', icon: 'leaf', color: '#2ED573' },
  { key: 'medium', icon: 'flash', color: '#FFA502' },
  { key: 'hard', icon: 'flame', color: '#FF4757' },
];

function buildHint(difficulty: Difficulty): string {
  const config = DIFFICULTY_CONFIG[difficulty];
  const first = config.stages[0];
  const last = config.stages[config.stages.length - 1];
  const parts = [`${config.pairs} pairs`];

  if (config.stages.length > 1) parts.push(`${config.stages.length} stages`);
  if (config.previewSeconds > 0) parts.push(`${config.previewSeconds}s preview`);

  if (first.maxMistakes !== null && last.maxMistakes !== null) {
    parts.push(
      first.maxMistakes === last.maxMistakes
        ? `${first.maxMistakes} lives`
        : `${first.maxMistakes}→${last.maxMistakes} lives`
    );
  }
  if (first.timeLimit !== null && last.timeLimit !== null) {
    parts.push(
      first.timeLimit === last.timeLimit
        ? `${first.timeLimit}s limit`
        : `${first.timeLimit}→${last.timeLimit}s limit`
    );
  }
  if (parts.length === 1) parts.push('relaxed');

  return parts.join(' · ');
}

type Props = { onSelect: (difficulty: Difficulty) => void };

export default function DifficultySelect({ onSelect }: Props) {
  return (
    <View>
      <Text style={styles.title}>Choose a level</Text>
      <Text style={styles.subtitle}>Beat a level to unlock the next one</Text>

      {OPTIONS.map((option) => (
        <TouchableOpacity
          key={option.key}
          style={[styles.card, { borderColor: option.color }]}
          activeOpacity={0.85}
          onPress={() => onSelect(option.key)}
        >
          <View style={[styles.iconBox, { backgroundColor: option.color }]}>
            <Ionicons name={option.icon} size={26} color="#fff" />
          </View>
          <View style={styles.textBox}>
            <Text style={styles.cardTitle}>{DIFFICULTY_CONFIG[option.key].label}</Text>
            <Text style={styles.cardHint}>{buildHint(option.key)}</Text>
          </View>
          <Ionicons name="chevron-forward" size={22} color={colors.textMuted} />
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.text, fontSize: 28, fontWeight: '900', textAlign: 'center' },
  subtitle: { color: colors.textMuted, fontSize: 14, textAlign: 'center', marginTop: 6, marginBottom: 28 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textBox: { flex: 1, marginHorizontal: 14 },
  cardTitle: { color: colors.text, fontSize: 20, fontWeight: '800' },
  cardHint: { color: colors.textMuted, fontSize: 13, marginTop: 2 },
});