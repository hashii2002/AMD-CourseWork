import { View, Text, ScrollView, StyleSheet, RefreshControl, TouchableOpacity,} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import { useScores } from '../../context/ScoresContext';
import { GameTheme } from '../../constants/gameTheme';
import StatCard from '../../components/home/StatCard';
import GameCard from '../../components/home/GameCard';

const { colors } = GameTheme;

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const { stats, loading, loadError, refresh } = useScores();

  const firstName = user?.displayName?.split(' ')[0] ?? 'Player';
  const initial = firstName.charAt(0).toUpperCase();

  return (
    <LinearGradient colors={[colors.bgDark, colors.bgMid, colors.bgDark]} style={styles.flex}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={refresh} tintColor={colors.accent} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{getGreeting()},</Text>
            <Text style={styles.name}>{firstName} 👋</Text>
          </View>
          <LinearGradient
            colors={[colors.primary, colors.accent]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.avatar}
          >
            <Text style={styles.avatarText}>{initial}</Text>
          </LinearGradient>
        </View>

        {/* Load error banner */}
        {loadError ? (
          <View style={styles.errorBox}>
            <Ionicons name="cloud-offline" size={18} color={colors.danger} />
            <Text style={styles.errorText}>{loadError}</Text>
            <TouchableOpacity onPress={refresh}>
              <Text style={styles.retryText}>Retry</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {/* Stats */}
        <View style={styles.statsRow}>
          <StatCard icon="trophy" label="Best score" value={stats.bestScore} iconColor="#FFC93C" />
          <View style={styles.gap} />
          <StatCard icon="game-controller" label="Wins" value={stats.gamesPlayed} iconColor={colors.accent} />
          <View style={styles.gap} />
          <StatCard icon="flame" label="Day streak" value={stats.streak} iconColor="#FF7A45" />
        </View>

        {/* Games */}
        <Text style={styles.sectionTitle}>Choose your challenge</Text>

        <GameCard
          title="Memory Match"
          description="Flip cards and find all the pairs"
          tag="MEMORY"
          image={require('../../../assets/images/games/memory-match.png')}
          accent="#7C5CFF"
          onPress={() => router.push('/games/memory-match')}
        />
        <GameCard
          title="Number Challenge"
          description="Find the missing number in the sequence"
          tag="LOGIC"
          image={require('../../../assets/images/games/number-challenge.png')}
          accent="#00B8D9"
          onPress={() => router.push('/games/number-challenge')}
        />
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { paddingHorizontal: 20, paddingBottom: 32 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  greeting: { fontSize: 15, color: colors.textMuted },
  name: { fontSize: 28, fontWeight: '900', color: colors.text, marginTop: 2 },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 22, fontWeight: '900', color: '#fff' },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,92,122,0.12)',
    borderRadius: 12,
    padding: 12,
    marginBottom: 16,
    gap: 8,
  },
  errorText: { color: colors.danger, flex: 1, fontSize: 13 },
  retryText: { color: colors.accent, fontWeight: '800' },
  statsRow: { flexDirection: 'row', marginBottom: 28 },
  gap: { width: 10 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: colors.text, marginBottom: 14 },
});