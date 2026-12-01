import { useCallback, useState } from 'react';
import { View, Text, FlatList, RefreshControl, TouchableOpacity, ActivityIndicator, StyleSheet,} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { useLeaderboard } from '../../hooks/useLeaderboard';
import { GameTheme } from '../../constants/gameTheme';
import { Difficulty } from '../../types/memoryMatch';
import { GameId, ScoreRecord } from '../../types/score';
import { DIFFICULTY_CONFIG } from '../../utils/memoryMatch';
import FilterChips from '../../components/leaderboard/FilterChips';
import LeaderboardRow from '../../components/leaderboard/LeaderboardRow';

const { colors } = GameTheme;

const GAME_OPTIONS: { key: GameId; label: string }[] = [
  { key: 'memory-match', label: 'Memory Match' },
  { key: 'number-challenge', label: 'Number Challenge' },
];

const DIFFICULTY_OPTIONS: { key: Difficulty; label: string }[] = (
  ['easy', 'medium', 'hard'] as Difficulty[]
).map((key) => ({ key, label: DIFFICULTY_CONFIG[key].label }));

export default function LeaderboardScreen() {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();

  const [game, setGame] = useState<GameId>('memory-match');
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');

  const { entries, loading, error, reload } = useLeaderboard(game, difficulty);

  useFocusEffect(
    useCallback(() => {
      reload();
    }, [reload])
  );

  const renderItem = useCallback(
    ({ item, index }: { item: ScoreRecord; index: number }) => (
      <LeaderboardRow
        rank={index + 1}
        name={item.playerName}
        game={item.game}
        score={item.score}
        moves={item.moves}
        seconds={item.seconds}
        isMe={item.uid === user?.uid}
      />
    ),
    [user?.uid]
  );

  const header = (
    <View style={styles.header}>
      <Text style={styles.title}>🏆 Leaderboard</Text>
      <Text style={styles.subtitle}>Top 10 players. Each player's best score only.</Text>

      <FilterChips options={GAME_OPTIONS} value={game} onChange={setGame} />
      <View style={styles.chipGap} />
      <FilterChips options={DIFFICULTY_OPTIONS} value={difficulty} onChange={setDifficulty} />

      {error ? (
        <View style={styles.errorBox}>
          <Ionicons name="cloud-offline" size={18} color={colors.danger} />
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity onPress={reload}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : null}
    </View>
  );

  const empty = loading ? (
    <ActivityIndicator size="large" color={colors.accent} style={styles.loader} />
  ) : error ? undefined : (
    <View style={styles.empty}>
      <Text style={styles.emptyEmoji}>🎮</Text>
      <Text style={styles.emptyTitle}>No scores yet</Text>
      <Text style={styles.emptyText}>Win a game on this level to claim the first place!</Text>
    </View>
  );

  return (
    <LinearGradient colors={[colors.bgDark, colors.bgMid, colors.bgDark]} style={styles.flex}>
      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListHeaderComponent={header}
        ListEmptyComponent={empty}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={loading && entries.length > 0}
            onRefresh={reload}
            tintColor={colors.accent}
          />
        }
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 32 },
  header: { marginBottom: 16 },
  title: { color: colors.text, fontSize: 28, fontWeight: '900' },
  subtitle: { color: colors.textMuted, fontSize: 13, marginTop: 4, marginBottom: 18 },
  chipGap: { height: 8 },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,92,122,0.12)',
    borderRadius: 12,
    padding: 12,
    marginTop: 14,
    gap: 8,
  },
  errorText: { color: colors.danger, flex: 1, fontSize: 13 },
  retryText: { color: colors.accent, fontWeight: '800' },
  loader: { marginTop: 48 },
  empty: { alignItems: 'center', marginTop: 48, paddingHorizontal: 24 },
  emptyEmoji: { fontSize: 48 },
  emptyTitle: { color: colors.text, fontSize: 20, fontWeight: '800', marginTop: 12 },
  emptyText: { color: colors.textMuted, fontSize: 14, textAlign: 'center', marginTop: 6 },
});