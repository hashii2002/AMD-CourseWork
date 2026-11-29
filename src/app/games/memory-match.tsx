import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useMemoryGame, useMemoryGameActions } from '../../context/MemoryGameContext';
import { formatTime } from '../../utils/memoryMatch';

export default function MemoryMatchScreen() {
  const game = useMemoryGame();
  const { startGame, flipCard, resetGame } = useMemoryGameActions();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.info}>Status: {game.status}</Text>
      <Text style={styles.info}>Moves: {game.moves}</Text>
      <Text style={styles.info}>Time: {formatTime(game.seconds)}</Text>
      <Text style={styles.info}>Score: {game.score}</Text>

      <View style={styles.row}>
        <TouchableOpacity style={styles.button} onPress={() => startGame('easy')}>
          <Text style={styles.buttonText}>Start Easy</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={resetGame}>
          <Text style={styles.buttonText}>Reset</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.grid}>
        {game.cards.map((card) => (
          <TouchableOpacity
            key={card.id}
            style={[styles.card, card.isMatched && styles.cardMatched]}
            onPress={() => flipCard(card.id)}
          >
            <Text style={styles.cardText}>{card.isFlipped || card.isMatched ? card.symbol : '?'}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  info: { color: '#fff', fontSize: 18, marginBottom: 6 },
  row: { flexDirection: 'row', marginVertical: 16 },
  button: { backgroundColor: '#7C5CFF', paddingVertical: 10, paddingHorizontal: 18, borderRadius: 10, marginRight: 10 },
  buttonText: { color: '#fff', fontWeight: '700' },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  card: {
    width: 70, height: 70, margin: 6, borderRadius: 12,
    backgroundColor: '#2A2160', alignItems: 'center', justifyContent: 'center',
  },
  cardMatched: { backgroundColor: '#1F7A4D' },
  cardText: { fontSize: 30, color: '#fff' },
});