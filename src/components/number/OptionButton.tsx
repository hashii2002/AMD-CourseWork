import { memo } from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { GameTheme } from '../../constants/gameTheme';

const { colors } = GameTheme;

export type OptionState = 'idle' | 'correct' | 'wrong' | 'dimmed';

type Props = {
  value: number;
  state: OptionState;
  disabled: boolean;
  onPress: (value: number) => void;
};

function OptionButtonBase({ value, state, disabled, onPress }: Props) {
  return (
    <Pressable
      onPress={() => onPress(value)}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        state === 'correct' && styles.correct,
        state === 'wrong' && styles.wrong,
        state === 'dimmed' && styles.dimmed,
        pressed && styles.pressed,
      ]}
    >
      <Text style={styles.text}>{value}</Text>
    </Pressable>
  );
}

export default memo(OptionButtonBase);

const styles = StyleSheet.create({
  button: {
    width: '48%',
    marginBottom: 12,
    paddingVertical: 22,
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 20,
  },
  correct: { backgroundColor: 'rgba(46,213,115,0.20)', borderColor: '#2ED573' },
  wrong: { backgroundColor: 'rgba(255,71,87,0.20)', borderColor: '#FF4757' },
  dimmed: { opacity: 0.4 },
  pressed: { transform: [{ scale: 0.97 }], borderColor: colors.accent },
  text: { color: colors.text, fontSize: 28, fontWeight: '900' },
});