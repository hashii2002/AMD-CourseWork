import { View, Text, StyleSheet } from 'react-native';
import { GameTheme } from '../../constants/gameTheme';
import { AnswerResult } from '../../types/numberChallenge';

const { colors } = GameTheme;

type Props = {
  result: AnswerResult | null;
  points: number;
  rule: string;
};

function getContent(result: AnswerResult, points: number) {
  switch (result) {
    case 'correct':
      return { title: `✅ Correct! +${points}`, color: '#2ED573' };
    case 'wrong':
      return { title: '❌ Not quite', color: '#FF4757' };
    case 'timeout':
      return { title: "⏰ Time's up", color: '#FFA502' };
  }
}

export default function FeedbackBanner({ result, points, rule }: Props) {
    
  if (result === null) return <View style={styles.container} />;

  const { title, color } = getContent(result, points);

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color }]}>{title}</Text>
      <Text style={styles.rule}>Rule: {rule}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { minHeight: 70, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  title: { fontSize: 20, fontWeight: '900' },
  rule: { color: colors.textMuted, fontSize: 13, marginTop: 4, textAlign: 'center' },
});