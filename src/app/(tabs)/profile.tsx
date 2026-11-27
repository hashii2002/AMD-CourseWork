import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { GameTheme } from '../../constants/gameTheme';

const { colors } = GameTheme;

export default function ProfileScreen() {
  const { user, logout } = useAuth();

  const initial = (user?.displayName ?? user?.email ?? 'P').charAt(0).toUpperCase();

  const handleLogout = () => {
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: () => logout() },
    ]);
  };

  return (
    <LinearGradient colors={[colors.bgDark, colors.bgMid, colors.bgDark]} style={styles.container}>
      <LinearGradient
        colors={[colors.primary, colors.accent]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.avatar}
      >
        <Text style={styles.avatarText}>{initial}</Text>
      </LinearGradient>

      <Text style={styles.name}>{user?.displayName ?? 'Player'}</Text>
      <Text style={styles.email}>{user?.email}</Text>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.85}>
        <Ionicons name="log-out-outline" size={20} color={colors.danger} />
        <Text style={styles.logoutText}>Log out</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  avatarText: { fontSize: 48, fontWeight: '900', color: '#fff' },
  name: { fontSize: 26, fontWeight: '800', color: colors.text },
  email: { fontSize: 15, color: colors.textMuted, marginTop: 4, marginBottom: 36 },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.danger,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 32,
  },
  logoutText: { color: colors.danger, fontSize: 16, fontWeight: '700', marginLeft: 8 },
});