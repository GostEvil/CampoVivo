import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '../../../components/AppText';
import { Button } from '../../../components/Button';
import { Card } from '../../../components/Card';
import { Notice } from '../../../components/Notice';
import { TextField } from '../../../components/TextField';
import { colors, space } from '../../../theme';
import { CampoIcon } from '../components/CampoIcon';
import { CamposScreen } from '../components/CamposScreen';
import { CoordenadasCampo } from '../components/CoordenadasCampo';
import { PainelCampo } from '../components/PainelCampo';
import { empresaDemonstracao, quintaDaVeiga } from '../constants/demonstracao';
import { useCampos } from '../hooks/useCampos';
import { validarCampo, type CampoFormulario, type ErrosCampo } from '../validators/validarCampo';

type Previa = 'editar' | 'criar' | 'coordenadas' | 'eliminar';
const vazio = { nome: '', localizacao: '', areaHectares: '' };
const preenchido = { nome: quintaDaVeiga.nome, localizacao: 'Bragança, Portugal', areaHectares: '12,4' };

export function EditarCampoScreen({ previa = 'editar' }: { previa?: Previa }) {
  const criar = previa === 'criar';
  const [formulario, setFormulario] = useState<CampoFormulario>(criar ? vazio : preenchido);
  const [erros, setErros] = useState<ErrosCampo>({});
  const [painelVisivel, setPainelVisivel] = useState(previa === 'eliminar' || previa === 'coordenadas');
  const { registrarDTO } = useCampos();

  function alterar(campo: keyof CampoFormulario, texto: string) {
    setFormulario(atual => ({ ...atual, [campo]: texto }));
    setErros(atuais => ({ ...atuais, [campo]: undefined }));
  }

  function guardar() {
    const resultado = validarCampo(formulario);
    if ('erros' in resultado) {
      setErros(resultado.erros);
      return;
    }

    setErros({});
    if (criar) registrarDTO('criar', resultado.dto);
    else registrarDTO('editar', { ...resultado.dto, campoId: quintaDaVeiga.id });
  }

  function fecharPainel() {
    setPainelVisivel(false);
  }

  return (
    <>
      <CamposScreen title={criar ? 'Adicionar campo' : 'Editar campo'} subtitle={criar ? 'Dados do novo campo' : 'Mesmo formulário para criar um novo campo'} detalhe>
        <Notice tone="success" icon={<CampoIcon name="info" />}>Empresa: {empresaDemonstracao} · {criar ? 'Novo campo' : 'Dados do campo selecionado'}</Notice>
        <TextField label="Nome do campo" value={formulario.nome} error={erros.nome} onChangeText={texto => alterar('nome', texto)} />
        <TextField label="Localização" value={formulario.localizacao} error={erros.localizacao} onChangeText={texto => alterar('localizacao', texto)} trailing={<CampoIcon name="pinoCampo" />} />
        <Button label="Adicionar coordenadas" icon={<CampoIcon name="adicionarClaro" />} />
        <View style={styles.fieldGroup}>
          <TextField label="Área total (ha)" value={formulario.areaHectares} error={erros.areaHectares} keyboardType="decimal-pad" onChangeText={texto => alterar('areaHectares', texto)} />
          <AppText variant="caption" color={colors.secondary}>A área das parcelas não deve exceder a área do campo.</AppText>
        </View>
        {!criar && (
          <Card style={styles.location}>
            <View style={styles.row}><CampoIcon name="localizacao" /><AppText variant="action">Localização definida</AppText></View>
            <AppText color={colors.secondary}>Rua da Veiga · 5300 Bragança</AppText>
            <Button label="Ajustar localização no mapa" variant="outline" />
          </Card>
        )}
        <Button label={criar ? 'Guardar campo' : 'Guardar alterações'} icon={<CampoIcon name="guardar" />} onPress={guardar} />
        {!criar && (
          <>
            <Button label="Eliminar campo" variant="danger" icon={<CampoIcon name="eliminar" />} />
            <AppText variant="caption" color={colors.secondary}>A eliminação pede confirmação antes de remover o campo e os dados associados.</AppText>
          </>
        )}
      </CamposScreen>
      {painelVisivel && previa === 'coordenadas' && <CoordenadasCampo campoId={quintaDaVeiga.id} fechar={fecharPainel} />}
      {painelVisivel && previa === 'eliminar' && (
        <PainelCampo title="Eliminar campo?" fechar={fecharPainel}>
          <AppText>Vai eliminar “{quintaDaVeiga.nome}” e as suas {quintaDaVeiga.parcelas} parcelas. Esta ação não pode ser desfeita.</AppText>
          <Notice tone="danger" textVariant="caption" icon={<CampoIcon name="perigo" />}>Serão removidas 3 plantações ativas e 5 tarefas pendentes. Os operadores deixam de as ver.</Notice>
          <Button label="Eliminar campo" variant="danger" icon={<CampoIcon name="eliminar" />} onPress={() => registrarDTO('eliminar', { campoId: quintaDaVeiga.id })} />
          <Button label="Cancelar" variant="outline" onPress={fecharPainel} />
        </PainelCampo>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  fieldGroup: { gap: space.xs },
  location: { borderRadius: 20, gap: space.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
});
