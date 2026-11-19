import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { TextField } from '../../components/TextField';
import { Icon } from './Icon';

export function PasswordField({ value, onChangeText, error, invalid }: {
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
  invalid?: boolean;
}) {
  const [visible, setVisible] = useState(false);
  return <TextField label="Palavra-passe" placeholder="A sua palavra-passe" value={value} onChangeText={onChangeText} error={error} invalid={invalid} secureTextEntry={!visible} autoCapitalize="none" autoCorrect={false} trailing={<Pressable accessibilityRole="button" accessibilityLabel={visible ? 'Ocultar palavra-passe' : 'Mostrar palavra-passe'} accessibilityState={{ selected: visible }} onPress={() => setVisible(v => !v)} style={styles.eye}><Icon name="eye" /></Pressable>} />;
}
const styles = StyleSheet.create({
  eye: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' }
});
