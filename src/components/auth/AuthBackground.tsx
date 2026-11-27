import React from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { GameTheme } from '../../constants/gameTheme';

const { colors } = GameTheme;

export default function AuthBackground({ children }: { children: React.ReactNode }) {
  return (
    <LinearGradient colors={[colors.bgDark, colors.bgMid, colors.bgDark]} style={styles.flex}>
      <StatusBar style="light" />
      <View pointerEvents="none" style={[styles.blob, styles.blobTop]} />
      <View pointerEvents="none" style={[styles.blob, styles.blobBottom]} />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: { flexGrow: 1, justifyContent: 'center', padding: 24 },
  blob: { position: 'absolute', width: 260, height: 260, borderRadius: 130 },
  blobTop: { top: -80, right: -80, backgroundColor: 'rgba(124,92,255,0.35)' },
  blobBottom: { bottom: -100, left: -90, backgroundColor: 'rgba(0,212,255,0.22)' },
});