import { useCallback, useMemo, useState } from 'react';
import {View, Text, FlatList, RefreshControl, TouchableOpacity, ActivityIndicator, StyleSheet} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useScores } from '../../context/ScoresContext';
import { GameTheme } from '../../constants/gameTheme';
import { Difficulty } from '../../types/memoryMatch';
import { ScoreRecord } from '../../types/score';
import { DIFFICULTY_CONFIG } from '../../utils/memoryMatch';
import FilterChips from '../../components/leaderboard/FilterChips';
import HistoryRow from '../../components/history/HistoryRow';

const { colors } = GameTheme;

type Filter = 'all' | Difficulty;

const FILTER_OPTIONS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  ...(['easy', 'medium', 'hard'] as Difficulty[]).map((key) => ({
    key,
    label: DIFFICULTY_CONFIG[key].label,
  })),
];

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const { scores, loading, loadError, refresh } = useScores();
  const [filter, setFilter] = useState<Filter>('all');

  const visible = useMemo(
    () => (filter === 'all' ? scores : scores.filter((item) => item.difficulty === filter)),
    [scores, filter]
  );

  const renderItem = useCallback(
    ({ item }: { item: ScoreRecord }) => (
      <HistoryRow
        game={item.game}
        difficulty={item.difficulty}
        score={item.score}
        moves={item.moves}
        seconds={item.seconds}
        playedAt={item.createdAt}
      />
    ),
    []
  );

  const header = (
    <View style={styles.header}>
      <Text style={styles.title}>📜 History</Text>
      <Text style={styles.subtitle}>
        {visible.length} {visible.length === 1 ? 'win' : 'wins'}
        {filter === 'all' ? '' : ` on ${DIFFICULTY_CONFIG[filter].label}`}
      </Text>

      <FilterChips options={FILTER_OPTIONS} value={filter} onChange={setFilter} />

      {loadError ? (
        <View style={styles.errorBox}>
          <Ionicons name="cloud-offline" size={18} color={colors.danger} />
          <Text style={styles.errorText}>{loadError}</Text>
          <TouchableOpacity onPress={refresh}>
            <Text style={styles.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : null}
    </View>
  );

  const empty = loading ? (
    <ActivityIndicator size="large" color={colors.accent} style={styles.loader} />
  ) : loadError ? undefined : (
    <View style={styles.empty}>
      <Text style={styles.emptyEmoji}>🕹️</Text>
      <Text style={styles.emptyTitle}>No wins yet</Text>
      <Text style={styles.emptyText}>
        {filter === 'all'
          ? 'Win a game and it will show up here.'
          : 'You have not won a game on this level yet.'}
      </Text>
    </View>
  );

  return (
    <LinearGradient colors={[colors.bgDark, colors.bgMid, colors.bgDark]} style={styles.flex}>
      <FlatList
        data={visible}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListHeaderComponent={header}
        ListEmptyComponent={empty}
        initialNumToRender={10}
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={loading && scores.length > 0}
            onRefresh={refresh}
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