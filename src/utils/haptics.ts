import * as Haptics from 'expo-haptics';

export type HapticKind = 'tap' | 'success' | 'warning' | 'error';

export async function playHaptic(kind: HapticKind): Promise<void> {
  try {
    switch (kind) {
      case 'tap':
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        break;
      case 'success':
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        break;
      case 'warning':
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        break;
      case 'error':
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        break;
    }
  } catch (e) {
    console.warn('[haptics] failed', e);
  }
}