import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GameTheme } from '../../constants/gameTheme';

const { colors } = GameTheme;

type Props = {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  value: string | number;
  iconColor: string;
};

export default function StatCard({ icon, label, value, iconColor }: Props) {
  return (
    <View style={styles.card}>
      <Ionicons name={icon} size={22} color={iconColor} />
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    paddingVertical: 16,
  },
  value: { fontSize: 22, fontWeight: '800', color: colors.text, marginTop: 8 },
  label: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
});