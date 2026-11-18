import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { AppText } from './components/AppText';
import { Button, type ButtonVariant } from './components/Button';
import { Card } from './components/Card';
import { Notice } from './components/Notice';
import { StatusBadge } from './components/StatusBadge';
import { TextField } from './components/TextField';
import { colors, space, type StatusTone } from './theme';

type GalleryAction = { label: string; variant: ButtonVariant };
type ButtonExample = GalleryAction & { disabled?: boolean };

const buttonExamples: ButtonExample[] = [
  { label: 'Guardar alterações', variant: 'primary' },
  { label: 'Adicionar parcela', variant: 'soft' },
  { label: 'Adicionar coordenadas', variant: 'outline' },
  { label: 'Eliminar parcela', variant: 'danger' },
  { label: 'Guardar · Indisponível', variant: 'primary', disabled: true },
];

const badgeExamples: { label: string; tone: StatusTone }[] = [
  { label: 'Saudável', tone: 'success' },
  { label: 'Pendente', tone: 'warning' },
  { label: 'Crítico', tone: 'danger' },
  { label: 'Em curso', tone: 'info' },
  { label: 'Livre', tone: 'neutral' },
];

export function ComponentGallery() {
  const [fieldName, setFieldName] = useState('Quinta da Veiga');
  const [nif, setNif] = useState('50912');
  const [action, setAction] = useState<GalleryAction | null>(null);
  const nifError = /^\d{9}$/.test(nif) ? undefined : 'Introduza um NIF com 9 dígitos.';

  return (
    <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
      <View style={styles.content}>
        <View style={styles.heading}>
          <AppText variant="title" color={colors.primaryDark} accessibilityRole="header">
            CampoVivo
          </AppText>
          <AppText color={colors.secondary}>Componentes</AppText>
        </View>

        <Card>
          <AppText variant="subtitle" accessibilityRole="header">Botões</AppText>
          <View style={styles.examples}>
            {buttonExamples.map(({ label, variant, disabled }) => (
              <Button
                key={label}
                label={label}
                variant={variant}
                disabled={disabled}
                onPress={() => setAction({ label, variant })}
              />
            ))}
          </View>
          {action && <Notice tone="success">Ação registada localmente · {action.label}</Notice>}
        </Card>

        <Card>
          <AppText variant="subtitle" accessibilityRole="header">Campos de formulário</AppText>
          <TextField label="Nome do campo" value={fieldName} onChangeText={setFieldName} />
          <TextField label="NIF" value={nif} onChangeText={setNif} maxLength={9}
            keyboardType="number-pad" error={nifError} />
        </Card>

        <Card>
          <AppText variant="subtitle" accessibilityRole="header">Estados e mensagens</AppText>
          <View style={styles.badges}>
            {badgeExamples.map(({ label, tone }) => (
              <StatusBadge key={label} label={label} tone={tone} />
            ))}
          </View>
          <Notice tone="success">Parcela registada.</Notice>
          <Notice tone="warning">Rega pendente · Hoje, 16:00.</Notice>
          <Notice>Humidade registada · 42%.</Notice>
          <Notice tone="danger">Humidade abaixo de 20%.</Notice>
        </Card>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: space.screen },
  content: { width: '100%', maxWidth: 520, alignSelf: 'center', gap: space.lg },
  heading: { gap: space.xs, paddingVertical: space.sm },
  examples: { gap: space.sm },
  badges: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
});
