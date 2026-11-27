import { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { getAuthErrorMessage } from '../../utils/authErrors';
import { GameTheme } from '../../constants/gameTheme';
import AuthBackground from '../../components/auth/AuthBackground';
import AuthHeader from '../../components/auth/AuthHeader';
import AuthInput from '../../components/auth/AuthInput';
import GameButton from '../../components/auth/GameButton';

const { colors } = GameTheme;

export default function RegisterScreen() {
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password) {
      setError('Please fill in all fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await register(name, email, password);
    } catch (e) {
      setError(getAuthErrorMessage(e));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthBackground>
      <AuthHeader />

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Create your player</Text>
        <Text style={styles.cardSubtitle}>Join MindQuest and start training</Text>

        <AuthInput
          icon="person-outline"
          placeholder="Player name"
          autoCapitalize="words"
          value={name}
          onChangeText={setName}
        />
        <AuthInput
          icon="mail-outline"
          placeholder="Email"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />
        <AuthInput
          icon="lock-closed-outline"
          placeholder="Password (min. 6 characters)"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {error ? (
          <View style={styles.errorBox}>
            <Ionicons name="alert-circle" size={18} color={colors.danger} />
            <Text style={styles.errorText}>{error}</Text>
          </View>
        ) : null}

        <GameButton title="START YOUR QUEST" onPress={handleRegister} loading={submitting} />
      </View>

      <Link href="/login" style={styles.link}>
        Already a player? <Text style={styles.linkBold}>Log in</Text>
      </Link>
    </AuthBackground>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 24,
    padding: 22,
  },
  cardTitle: { fontSize: 22, fontWeight: '800', color: colors.text },
  cardSubtitle: { fontSize: 14, color: colors.textMuted, marginTop: 4, marginBottom: 20 },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,92,122,0.12)',
    borderRadius: 10,
    padding: 10,
    marginBottom: 12,
  },
  errorText: { color: colors.danger, marginLeft: 8, flex: 1, fontSize: 13 },
  link: { color: colors.textMuted, textAlign: 'center', marginTop: 22, fontSize: 15 },
  linkBold: { color: colors.accent, fontWeight: '700' },
});