import { useState } from 'react';
import {View, Text, TouchableOpacity, StyleSheet, Alert, Modal, ScrollView, Switch} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { getAuthErrorMessage } from '../../utils/authErrors';
import { GameTheme } from '../../constants/gameTheme';
import AuthInput from '../../components/auth/AuthInput';
import GameButton from '../../components/auth/GameButton';
import { useSettings } from '../../context/SettingsContext';
import { playHaptic } from '../../utils/haptics';
import { playSound } from '../../utils/sounds';

const { colors } = GameTheme;

export default function ProfileScreen() {
  const { user, logout, updateName, deleteAccount } = useAuth();

  const { hapticsEnabled, setHapticsEnabled, soundEnabled, setSoundEnabled  } = useSettings();

  const handleToggleHaptics = (value: boolean) => {
    setHapticsEnabled(value);
    if (value) playHaptic('success');
  };

  const handleToggleSound = (value: boolean) => {
    setSoundEnabled(value);
    if (value) void playSound('match'); 
  };

  // Edit name state
  const [editing, setEditing] = useState(false);
  const [nameInput, setNameInput] = useState(user?.displayName ?? '');
  const [saving, setSaving] = useState(false);
  const [nameError, setNameError] = useState('');

  // Delete account state
  const [deleteVisible, setDeleteVisible] = useState(false);
  const [password, setPassword] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const initial = (user?.displayName ?? user?.email ?? 'P').charAt(0).toUpperCase();

  const startEditing = () => {
    setNameInput(user?.displayName ?? '');
    setNameError('');
    setEditing(true);
  };

  const handleSaveName = async () => {
    if (!nameInput.trim()) {
      setNameError('Player name cannot be empty.');
      return;
    }
    setNameError('');
    setSaving(true);
    try {
      await updateName(nameInput);
      setEditing(false);
    } catch (e) {
      setNameError(getAuthErrorMessage(e));
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: () => logout() },
    ]);
  };

  const openDeleteModal = () => {
    setPassword('');
    setDeleteError('');
    setDeleteVisible(true);
  };

  const handleDeleteAccount = async () => {
    if (!password) {
      setDeleteError('Enter your password to confirm.');
      return;
    }
    setDeleteError('');
    setDeleting(true);
    try {
      await deleteAccount(password);
    } catch (e) {
      setDeleteError(getAuthErrorMessage(e));
      setDeleting(false);
    }
  };

  return (
    <LinearGradient colors={[colors.bgDark, colors.bgMid, colors.bgDark]} style={styles.flex}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <LinearGradient
          colors={[colors.primary, colors.accent]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.avatar}
        >
          <Text style={styles.avatarText}>{initial}</Text>
        </LinearGradient>

        {/* Name edit section */}
        {editing ? (
          <View style={styles.editBox}>
            <AuthInput
              icon="person-outline"
              placeholder="Player name"
              autoCapitalize="words"
              value={nameInput}
              onChangeText={setNameInput}
            />
            {nameError ? <Text style={styles.errorText}>{nameError}</Text> : null}
            <GameButton title="SAVE" onPress={handleSaveName} loading={saving} />
            <TouchableOpacity onPress={() => setEditing(false)} style={styles.cancelLink}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <Text style={styles.name}>{user?.displayName ?? 'Player'}</Text>
            <Text style={styles.email}>{user?.email}</Text>

            <TouchableOpacity style={styles.editButton} onPress={startEditing} activeOpacity={0.85}>
              <Ionicons name="create-outline" size={20} color={colors.accent} />
              <Text style={styles.editText}>Edit name</Text>
            </TouchableOpacity>
          </>
        )}

        {/* Settings */}
        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Ionicons name="phone-portrait-outline" size={22} color={colors.accent} />
            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>Vibration</Text>
              <Text style={styles.settingHint}>Haptic feedback during games</Text>
            </View>
          </View>
          <Switch
            value={hapticsEnabled}
            onValueChange={handleToggleHaptics}
            trackColor={{ false: '#3A3A5C', true: colors.primary }}
            thumbColor="#FFFFFF"
          />
        </View>

        <View style={styles.settingRow}>
          <View style={styles.settingInfo}>
            <Ionicons name="volume-high-outline" size={22} color={colors.accent} />
            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>Sound effects</Text>
              <Text style={styles.settingHint}>Play sounds during games</Text>
            </View>
          </View>
          <Switch
            value={soundEnabled}
            onValueChange={handleToggleSound}
            trackColor={{ false: '#3A3A5C', true: colors.primary }}
            thumbColor="#FFFFFF"
          />
        </View>

        {/* Actions */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.85}>
          <Ionicons name="log-out-outline" size={20} color={colors.text} />
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.deleteButton} onPress={openDeleteModal} activeOpacity={0.85}>
          <Ionicons name="trash-outline" size={20} color={colors.danger} />
          <Text style={styles.deleteText}>Delete account</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Delete confirmation modal */}
      <Modal visible={deleteVisible} transparent animationType="fade" onRequestClose={() => setDeleteVisible(false)}>
        <View style={styles.overlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Delete account?</Text>
            <Text style={styles.modalText}>
              This permanently removes your account. Enter your password to confirm.
            </Text>

            <AuthInput
              icon="lock-closed-outline"
              placeholder="Password"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            {deleteError ? <Text style={styles.errorText}>{deleteError}</Text> : null}

            <GameButton title="DELETE FOREVER" onPress={handleDeleteAccount} loading={deleting} />
            <TouchableOpacity onPress={() => setDeleteVisible(false)} style={styles.cancelLink} disabled={deleting}>
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },

  container: { 
    flexGrow: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: 24 
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },

  avatarText: { 
    fontSize: 48, 
    fontWeight: '900', 
    color: '#fff' 
  },
  name: { 
    fontSize: 26, 
    fontWeight: '800', 
    color: colors.text 
  },

  email: { 
    fontSize: 15, 
    color: colors.textMuted, 
    marginTop: 4, 
    marginBottom: 20 
  },
  
  editBox: { width: '100%', marginBottom: 12 },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 28,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  editText: { color: colors.accent, fontSize: 15, fontWeight: '700', marginLeft: 6 },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 14,
    paddingVertical: 14,
    marginBottom: 12,
  },
  logoutText: { color: colors.text, fontSize: 16, fontWeight: '700', marginLeft: 8 },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    borderWidth: 1.5,
    borderColor: colors.danger,
    borderRadius: 14,
    paddingVertical: 14,
  },
  deleteText: { color: colors.danger, fontSize: 16, fontWeight: '700', marginLeft: 8 },
  errorText: { color: colors.danger, marginBottom: 12, fontSize: 13 },
  cancelLink: { alignItems: 'center', marginTop: 14 },
  cancelText: { color: colors.textMuted, fontSize: 15 },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    backgroundColor: colors.bgMid,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 24,
    padding: 22,
  },
  modalTitle: { fontSize: 22, fontWeight: '800', color: colors.text },
  modalText: { fontSize: 14, color: colors.textMuted, marginTop: 6, marginBottom: 18 },

    settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 16,
  },
  settingInfo: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  settingText: { marginLeft: 12 },
  settingTitle: { color: colors.text, fontSize: 16, fontWeight: '700' },
  settingHint: { color: colors.textMuted, fontSize: 12, marginTop: 2 },
});