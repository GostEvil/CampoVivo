import { useState } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { TextField } from '../../components/TextField';
import { colors } from '../../theme';
import { Icon } from './Icon';

export function PasswordField({ label, value, onChangeText, error }: {
  label: string; value: string; onChangeText: (valor: string) => void; error?: string;
}) {
  const [visible, setVisible] = useState(false);
  return <TextField label={label} value={value} error={error} onChangeText={onChangeText} secureTextEntry={!visible} autoCapitalize="none" autoCorrect={false} autoComplete="off" trailing={
    <Pressable style={styles.toggle} accessibilityRole="button" accessibilityLabel={`${visible ? 'Ocultar' : 'Mostrar'} ${label.toLowerCase()}`} accessibilityState={{ expanded: visible }} onPress={() => setVisible(atual => !atual)}>
      <Icon name={visible ? 'eye' : 'eyeOff'} color={colors.secondary} />
    </Pressable>
  } />;
}
const styles = StyleSheet.create({ toggle: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' } });
