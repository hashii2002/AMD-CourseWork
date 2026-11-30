import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GameTheme } from '../../constants/gameTheme';
import { formatCombo, getCombo } from '../../utils/numberChallenge';

const { colors } = GameTheme;

const HEART_COLOR = '#FF4757';

type Props = {
  levelLabel: string;
  current: number; 
  total: number;
  lives: number;
  maxLives: number;
  score: number;
  streak: number;
};

export default function NumberHeader({
  levelLabel, current, total, lives, maxLives, score, streak,
}: Props) {
  const progress = Math.round((current / total) * 100);

  return (
    <View>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.level}>{levelLabel.toUpperCase()}</Text>
          <Text style={styles.question}>
            Question {current} / {total}
          </Text>
        </View>

        <View style={styles.scorePill}>
          <Ionicons name="star" size={16} color="#FFC93C" />
          <Text style={styles.scoreText}>{score}</Text>
        </View>
      </View>

      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${progress}%` }]} />
      </View>

      <View style={styles.bottomRow}>
        <View style={styles.hearts}>
          {Array.from({ length: maxLives }, (_, index) => {
            const alive = index < Math.max(0, lives);
            return (
              <Ionicons
                key={index}
                name={alive ? 'heart' : 'heart-outline'}
                size={22}
                color={alive ? HEART_COLOR : colors.textMuted}
              />
            );
          })}
        </View>

        {streak >= 2 ? (
          <View style={styles.combo}>
            <Text style={styles.comboText}>
              🔥 {streak} streak · ×{formatCombo(getCombo(streak))}
            </Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  level: { color: colors.accent, fontSize: 12, fontWeight: '800', letterSpacing: 2 },
  question: { color: colors.text, fontSize: 18, fontWeight: '800', marginTop: 2 },
  scorePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  scoreText: { color: colors.text, fontSize: 18, fontWeight: '900' },
  progressTrack: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 3,
    overflow: 'hidden',
    marginTop: 12,
  },
  progressFill: { height: 6, backgroundColor: colors.primary, borderRadius: 3 },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 12,
    minHeight: 30,
  },
  hearts: { flexDirection: 'row', gap: 4 },
  combo: {
    backgroundColor: 'rgba(255,122,69,0.15)',
    borderWidth: 1,
    borderColor: '#FF7A45',
    borderRadius: 999,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  comboText: { color: '#FF7A45', fontSize: 12, fontWeight: '800' },
});