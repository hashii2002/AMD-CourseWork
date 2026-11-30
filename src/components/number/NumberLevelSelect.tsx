import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DifficultyColors, GameTheme } from '../../constants/gameTheme';
import { Difficulty } from '../../types/memoryMatch';
import { NUMBER_LEVELS } from '../../utils/numberChallenge';

const { colors } = GameTheme;

type Option = { key: Difficulty; icon: React.ComponentProps<typeof Ionicons>['name'] };

const OPTIONS: Option[] = [
  { key: 'easy', icon: 'leaf' },
  { key: 'medium', icon: 'flash' },
  { key: 'hard', icon: 'flame' },
];

function buildHint(level: Difficulty): string {
  const config = NUMBER_LEVELS[level];
  return `${config.questions} questions · ${config.secondsPerQuestion}s each · ${config.lives} lives`;
}

type Props = { onSelect: (difficulty: Difficulty) => void };

export default function NumberLevelSelect({ onSelect }: Props) {
  return (
    <View>
      <Text style={styles.emoji}>🔢</Text>
      <Text style={styles.title}>Number Challenge</Text>
      <Text style={styles.subtitle}>Spot the pattern and find the missing number</Text>

      {OPTIONS.map((option) => {
        const color = DifficultyColors[option.key];
        return (
          <TouchableOpacity
            key={option.key}
            style={[styles.card, { borderColor: color }]}
            activeOpacity={0.85}
            onPress={() => onSelect(option.key)}
          >
            <View style={[styles.iconBox, { backgroundColor: color }]}>
              <Ionicons name={option.icon} size={26} color="#fff" />
            </View>
            <View style={styles.textBox}>
              <Text style={styles.cardTitle}>{NUMBER_LEVELS[option.key].label}</Text>
              <Text style={styles.cardHint}>{buildHint(option.key)}</Text>
            </View>
            <Ionicons name="chevron-forward" size={22} color={colors.textMuted} />
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  emoji: { fontSize: 48, textAlign: 'center' },
  title: { color: colors.text, fontSize: 28, fontWeight: '900', textAlign: 'center', marginTop: 8 },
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