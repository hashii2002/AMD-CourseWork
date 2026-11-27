import { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { GameTheme } from '../../constants/gameTheme';

const { colors } = GameTheme;

type Props = TextInputProps & {
  icon: React.ComponentProps<typeof Ionicons>['name'];
};

export default function AuthInput({ icon, secureTextEntry, ...rest }: Props) {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(true);
  const isPassword = !!secureTextEntry;

  return (
    <View style={[styles.wrapper, focused && styles.wrapperFocused]}>
      <Ionicons name={icon} size={20} color={focused ? colors.accent : colors.textMuted} />
      <TextInput
        {...rest}
        style={styles.input}
        placeholderTextColor={colors.textMuted}
        selectionColor={colors.accent}
        secureTextEntry={isPassword && hidden}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      {isPassword && (
        <TouchableOpacity onPress={() => setHidden((h) => !h)} hitSlop={10}>
          <Ionicons
            name={hidden ? 'eye-outline' : 'eye-off-outline'}
            size={20}
            color={colors.textMuted}
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.inputBg,
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    marginBottom: 14,
  },
  wrapperFocused: { borderColor: colors.accent },
  input: { flex: 1, color: colors.text, fontSize: 16, paddingVertical: 14, marginLeft: 10 },
});