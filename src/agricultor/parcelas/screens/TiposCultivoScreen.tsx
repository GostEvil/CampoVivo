import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText } from '../../../components/AppText';
import { Button } from '../../../components/Button';
import { Card } from '../../../components/Card';
import { Notice } from '../../../components/Notice';
import { StatusBadge } from '../../../components/StatusBadge';
import { TextField } from '../../../components/TextField';
import { colors, control, radius, space } from '../../../theme';
import { CamposScreen } from '../../campos/components/CamposScreen';
import { PainelCampo } from '../../campos/components/PainelCampo';
import { Filtros, PesquisaParcela } from '../components/ControlesParcela';
import { ParcelaIcon } from '../components/ParcelaIcon';
import { empresaDemonstracao, tiposCultivo } from '../constants/demonstracao';
import { useParcelas } from '../hooks/useParcelas';
import { normalizarPesquisa } from '../validators/normalizarPesquisa';
import { validarEliminacaoCultivo, validarTipoCultivo } from '../validators/validarTipoCultivo';

type TipoCultivo = { id: string; nome: string; parcelaId?: string; simbolo?: string };
const filtros = ['Todos', 'Em uso', 'Sem uso'] as const;

export function TiposCultivoScreen() {
  const [busca, setBusca] = useState('');
  const [filtrosVisiveis, setFiltrosVisiveis] = useState(false);
  const [filtro, setFiltro] = useState<(typeof filtros)[number]>('Todos');
  const [editor, setEditor] = useState<{ id?: string } | null>({ id: tiposCultivo[0].id });
  const [nome, setNome] = useState<string>(tiposCultivo[0].nome);
  const [erro, setErro] = useState<string>();
  const [eliminando, setEliminando] = useState<TipoCultivo>();
  const { registrarDTO, ultimosDTOs } = useParcelas();

  const ultimoCriado = ultimosDTOs.criarTipoCultivo;
  const idPrevia = ultimoCriado && `previa-${normalizarPesquisa(ultimoCriado.nome)}`;
  const catalogo: TipoCultivo[] = [...tiposCultivo];
  if (ultimoCriado && idPrevia) {
    catalogo.push({ id: idPrevia, nome: ultimoCriado.nome });
  }
  const termo = normalizarPesquisa(busca);
  const visiveis = catalogo.filter(tipo => (
    normalizarPesquisa(tipo.nome).includes(termo) && (filtro === 'Todos' || Boolean(tipo.parcelaId) === (filtro === 'Em uso'))
  ));
  const impedimento = eliminando && validarEliminacaoCultivo(eliminando);

  function abrirEditor(tipo?: TipoCultivo) {
    setEditor({ id: tipo?.id });
    setNome(tipo?.nome ?? '');
    setErro(undefined);
  }

  function guardar() {
    if (!editor) return;
    const resultado = validarTipoCultivo(nome, catalogo, editor.id);
    if ('erro' in resultado) {
      setErro(resultado.erro);
      return;
    }

    if (editor.id) registrarDTO('editarTipoCultivo', { ...resultado.dto, tipoCultivoId: editor.id });
    else registrarDTO('criarTipoCultivo', resultado.dto);
    setEditor(null);
    setErro(undefined);
  }

  function confirmarEliminacao() {
    if (!eliminando || impedimento) return;
    registrarDTO('eliminarTipoCultivo', { tipoCultivoId: eliminando.id });
    if (editor?.id === eliminando.id) setEditor(null);
    setEliminando(undefined);
  }

  return (
    <>
      <CamposScreen title="Tipos de cultivo" subtitle={`Catálogo da ${empresaDemonstracao}`} detalhe>
        <PesquisaParcela label="Pesquisar cultivo" valor={busca} alterar={setBusca} filtrosVisiveis={filtrosVisiveis} alternarFiltros={() => setFiltrosVisiveis(atual => !atual)} />
        {filtrosVisiveis && <Filtros opcoes={filtros} selecionado={filtro} selecionar={setFiltro} />}
        {!visiveis.length && <AppText color={colors.secondary}>Nenhum tipo de cultivo encontrado.</AppText>}
        {visiveis.map(tipo => (
          <Card key={tipo.id} style={styles.tipo}>
            <View style={styles.simbolo} accessible={false}>
              {tipo.simbolo ? <AppText variant="subtitle">{tipo.simbolo}</AppText> : <ParcelaIcon name="cultivada" />}
            </View>
            <View style={styles.grow}>
              <AppText variant="subtitle">{tipo.nome}</AppText>
              <AppText variant="caption" color={colors.secondary}>{tipo.parcelaId ? `1 plantação ativa · ${tipo.parcelaId}` : 'Sem plantação ativa'}</AppText>
            </View>
            <Pressable accessibilityRole="button" accessibilityLabel={`Editar ${tipo.nome}`} onPress={() => abrirEditor(tipo)} style={styles.iconButton}><ParcelaIcon name="menu" /></Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel={`Eliminar ${tipo.nome}`} onPress={() => setEliminando(tipo)} style={styles.iconButton}><ParcelaIcon name="eliminar" /></Pressable>
          </Card>
        ))}
        <Button label="Adicionar tipo de cultivo" onPress={() => abrirEditor()} icon={<ParcelaIcon name="adicionar" />} />
        {editor && (
          <Card style={styles.editor}>
            <View style={styles.row}><AppText variant="subtitle" style={styles.grow}>{editor.id ? 'Editar cultivo' : 'Adicionar cultivo'}</AppText><StatusBadge label="Modelo" tone="success" /></View>
            <TextField label="Nome do cultivo" value={nome} onChangeText={texto => { setNome(texto); setErro(undefined); }} error={erro} />
            <View style={styles.row}>
              <View style={styles.grow}><Button label="Cancelar" variant="outline" onPress={() => setEditor(null)} /></View>
              <View style={styles.grow}><Button label="Guardar" onPress={guardar} /></View>
            </View>
            <AppText variant="caption" color={colors.secondary}>O mesmo painel permite adicionar um novo tipo.</AppText>
          </Card>
        )}
        <Notice tone="success" textVariant="caption" icon={<ParcelaIcon name="info" />}>Eliminar pede confirmação. Cultivos em uso mantêm as plantações associadas protegidas.</Notice>
      </CamposScreen>
      {eliminando && (
        <PainelCampo title="Eliminar tipo de cultivo?" fechar={() => setEliminando(undefined)}>
          <AppText>{eliminando.nome}</AppText>
          {impedimento && <Notice tone="warning" textVariant="caption">{impedimento}</Notice>}
          <Button label="Eliminar cultivo" variant="danger" disabled={Boolean(impedimento)} onPress={confirmarEliminacao} />
          <Button label="Cancelar" variant="outline" onPress={() => setEliminando(undefined)} />
        </PainelCampo>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  tipo: { flexDirection: 'row', alignItems: 'center', padding: space.md, gap: space.xs, borderRadius: 20 },
  simbolo: { width: 44, height: 48, justifyContent: 'center', alignItems: 'center', borderRadius: radius.input, backgroundColor: colors.primaryTint, marginRight: space.xs },
  grow: { flex: 1, minWidth: 0 },
  iconButton: { width: control.touch, height: control.touch, alignItems: 'center', justifyContent: 'center' },
  editor: { padding: space.lg, gap: space.md, backgroundColor: colors.primaryTint },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
});
