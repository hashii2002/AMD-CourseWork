import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import { GameTheme } from '../../constants/gameTheme';

const { colors } = GameTheme;

const SCREEN_PADDING = 20;
const GAP = 10;
const COLUMNS = 3;
const MAX_TILE = 110;

type Props = {
  numbers: number[];
  missingIndex: number;
  answer: number;
  revealed: boolean;
};

export default function SequenceView({ numbers, missingIndex, answer, revealed }: Props) {
  const { width } = useWindowDimensions();
  const size = Math.min(MAX_TILE, Math.floor((width - SCREEN_PADDING * 2 - GAP * (COLUMNS - 1)) / COLUMNS));

  return (
    <View style={[styles.grid, { width: size * COLUMNS + GAP * (COLUMNS - 1) }]}>
      {numbers.map((value, index) => {
        const isMissing = index === missingIndex;
        const hidden = isMissing && !revealed;
        const text = hidden ? '?' : String(isMissing ? answer : value);

        return (
          <View
            key={index}
            style={[
              styles.tile,
              { width: size, height: size * 0.8 },
              isMissing && (revealed ? styles.tileRevealed : styles.tileMissing),
            ]}
          >
            <Text
              style={[
                styles.number,
                text.length > 3 && styles.numberSmall,
                hidden && styles.questionMark,
                isMissing && revealed && styles.numberRevealed,
              ]}
            >
              {text}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: GAP, alignSelf: 'center', justifyContent: 'center' },
  tile: {
    backgroundColor: colors.card,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileMissing: {
    borderColor: colors.accent,
    borderStyle: 'dashed',
    backgroundColor: 'rgba(0,212,255,0.10)',
  },
  tileRevealed: {
    borderColor: '#2ED573',
    backgroundColor: 'rgba(46,213,115,0.15)',
  },
  number: { color: colors.text, fontSize: 30, fontWeight: '900' },
  numberSmall: { fontSize: 22 },
  questionMark: { color: colors.accent, fontSize: 38 },
  numberRevealed: { color: '#2ED573' },
});