import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { AppText } from '../../../components/AppText';
import { Button } from '../../../components/Button';
import { Card } from '../../../components/Card';
import { Notice } from '../../../components/Notice';
import { TextField } from '../../../components/TextField';
import { colors, space } from '../../../theme';
import { CamposScreen } from '../../campos/components/CamposScreen';
import { SeletorParcela } from '../components/ControlesParcela';
import { ParcelaIcon } from '../components/ParcelaIcon';
import { hectares, p01, p02, p03, p04, quintaDaVeiga } from '../constants/demonstracao';
import { useParcelas } from '../hooks/useParcelas';
import { validarParcela, type ErrosParcela, type FormularioParcela } from '../validators/validarParcela';

const campo = [{ valor: quintaDaVeiga.id, label: quintaDaVeiga.nome }];
const novo = { campoId: quintaDaVeiga.id, nome: '', areaHectares: '', localizacaoLimites: '' };
const existente = { ...novo, nome: 'P04 · Livre', areaHectares: '3,0', localizacaoLimites: 'Nascente · 41,806° N, 6,757° O' };

export function EditarParcelaScreen({ criar = false }: { criar?: boolean }) {
  const [form, setForm] = useState<FormularioParcela>(criar ? novo : existente);
  const [erros, setErros] = useState<ErrosParcela>({});
  const { registrarDTO } = useParcelas();

  const outrasParcelas = criar ? [p02, p03, p04] : [p01, p02, p03];
  const areaOcupada = outrasParcelas.reduce((soma, parcela) => soma + parcela.area, 0);
  const areaDisponivel = Number((quintaDaVeiga.area - areaOcupada).toFixed(4));

  function alterar(chave: keyof FormularioParcela, valor: string) {
    setForm(atual => ({ ...atual, [chave]: valor }));
    setErros(atuais => ({ ...atuais, [chave]: undefined }));
  }

  function guardar() {
    const resultado = validarParcela(form, quintaDaVeiga.id, areaDisponivel);
    if ('erros' in resultado) {
      setErros(resultado.erros);
      return;
    }

    setErros({});
    if (criar) registrarDTO('criarParcela', resultado.dto);
    else registrarDTO('editarParcela', { ...resultado.dto, parcelaId: p04.id });
  }

  return (
    <CamposScreen title={criar ? 'Nova parcela' : 'Editar parcela'} subtitle={criar ? 'Dados da nova parcela' : 'Mesmo formulário para criar uma nova parcela'} detalhe>
      <SeletorParcela label="Campo" valor={form.campoId} opcoes={campo} selecionar={valor => alterar('campoId', valor)} erro={erros.campoId} />
      <TextField label="Nome da parcela" value={form.nome} onChangeText={valor => alterar('nome', valor)} error={erros.nome} />
      <TextField label="Área (ha)" value={form.areaHectares} onChangeText={valor => alterar('areaHectares', valor)} error={erros.areaHectares} keyboardType="decimal-pad" />
      {criar && <AppText variant="caption" color={colors.secondary}>Área disponível nesta prévia: {hectares(areaDisponivel)}</AppText>}
      <TextField label="Localização / limites" value={form.localizacaoLimites} onChangeText={valor => alterar('localizacaoLimites', valor)} trailing={<ParcelaIcon name="pino" />} />
      <Button label="Definir limites no mapa" variant="outline" icon={<ParcelaIcon name="limites" />} />
      <Notice tone="info" textVariant="caption" icon={<ParcelaIcon name="info" />}>O código QR é gerado ao guardar uma nova parcela.</Notice>
      <Card style={styles.card}>
        <AppText variant="action">Uma parcela, uma plantação</AppText>
        <AppText variant="caption" color={colors.secondary}>Só pode existir uma plantação ativa por parcela. Associe o cultivo depois de criar a parcela.</AppText>
      </Card>
      {!criar && <Notice tone="success" textVariant="caption" icon={<ParcelaIcon name="info" />}>P04 não tem plantação ativa. Pode associar um cultivo após guardar.</Notice>}
      <Button label="Guardar parcela" onPress={guardar} icon={<ParcelaIcon name="guardar" />} />
    </CamposScreen>
  );
}

const styles = StyleSheet.create({ card: { gap: space.md, padding: space.lg, borderRadius: 20 } });
