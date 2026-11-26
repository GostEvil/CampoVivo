import { useState } from 'react';
import { ImageBackground, Pressable, StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Notice } from '../../components/Notice';
import { StatusBadge } from '../../components/StatusBadge';
import { colors, leitorQr } from '../../theme';
import { Icon } from '../../agricultor/components/Icon';
import type { IconName } from '../../agricultor/assets/icons';
import { CartaoTarefa } from '../components/CartaoTarefa';
import { DialogoPermissao } from '../components/DialogoPermissao';
import { FolhaInferior } from '../components/FolhaInferior';
import { NavegacaoOperador } from '../components/NavegacaoOperador';
import { empresa, operador, parcelasOperador, tarefasOperador } from '../constants/demonstracao';
import { ecrasOperador } from '../constants/ecras';
import { useRegistoEcra } from '../hooks/useRegistoEcra';
import type { ParcelaId } from '../types/DadosOperador';

export type EstadoLeitorQr = 'procurar' | 'permissao' | 'lido' | 'naoReconhecido';

const fotografia = require('../../assets/acesso/2021_1791_imgImagemDeAbertura.png');

function Canto({ posicao }: { posicao: 'topoEsquerda' | 'topoDireita' | 'baseEsquerda' | 'baseDireita' }) {
  return <View style={[styles.canto, styles[posicao]]} />;
}
function Acao({ icon, label, ativa = false, onPress }: { icon: IconName; label: string; ativa?: boolean; onPress: () => void }) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ selected: ativa }} onPress={onPress} style={styles.acao}>
    <View style={styles.circulo}><Icon name={icon} size={22} color={ativa ? colors.primaryMain : colors.primaryDark} /></View>
    <AppText variant="caption" color={leitorQr.textoAcao}>{label}</AppText>
  </Pressable>;
}

// A prop estado só define o estado inicial (pré-visualizações do App.tsx); as mudanças seguintes são locais ao ecrã.
export function LerCodigoQrScreen({ estado: estadoInicial = 'procurar' }: { estado?: EstadoLeitorQr }) {
  const { registar } = useRegistoEcra(ecrasOperador.lerQr);
  const [estado, setEstado] = useState<EstadoLeitorQr>(estadoInicial);
  const [lanterna, setLanterna] = useState(false);
  const [parcelaLidaId] = useState<ParcelaId>('P01');
  const procurar = estado === 'procurar';
  const mostrarBase = procurar || estado === 'naoReconhecido';
  const parcela = parcelasOperador.find(p => p.id === parcelaLidaId) ?? parcelasOperador[0];
  const tarefas = tarefasOperador.filter(t => t.parcelaId === parcela.id && t.estado === 'pendente');

  function alternarLanterna() {
    registar('lanterna', { ligada: !lanterna });
    setLanterna(atual => !atual);
  }
  function lerNovamente(acao: 'Ler outro código' | 'Tentar novamente' | 'fechar folha') {
    registar(acao, { estadoAnterior: estado });
    setEstado('procurar');
  }
  function responderPermissao(permitir: boolean) {
    registar(permitir ? 'Permitir câmara' : 'Não permitir câmara');
    setEstado('procurar');
  }

  return <View style={styles.safe}>
    <StatusBar barStyle="light-content" backgroundColor={leitorQr.fundo} />
    <ImageBackground source={fotografia} resizeMode="cover" style={styles.fundo} imageStyle={styles.imagem}>
      <View style={styles.escurecer} />
      <SafeAreaView edges={['top']} style={styles.flex}>
        <View style={styles.cabecalho}>
          <AppText variant="title" color={colors.surface}>Ler código QR</AppText>
          <AppText variant="caption" color={leitorQr.textoSecundario}>Aponte para o código afixado na parcela</AppText>
        </View>
        <View style={styles.mira}>
          <Canto posicao="topoEsquerda" /><Canto posicao="topoDireita" />{mostrarBase && <><Canto posicao="baseEsquerda" /><Canto posicao="baseDireita" /><View style={[styles.linha, !procurar && styles.linhaInativa]} /></>}
        </View>
        {procurar && <View style={styles.estado}>
          <Icon name="scan" size={16} color={colors.surface} /><AppText variant="caption" color={colors.surface}>A procurar código...</AppText>
        </View>}
        <View style={styles.acoes}>
          <Acao icon="flashlight" label="Lanterna" ativa={lanterna} onPress={alternarLanterna} />
          <Acao icon="keyboard" label="Código manual" onPress={() => registar('Código manual')} />
          <Acao icon="help" label="Ajuda" onPress={() => registar('Ajuda')} />
        </View>
      </SafeAreaView>
    </ImageBackground>
    {estado !== 'lido' && estado !== 'naoReconhecido' && <NavegacaoOperador ativa="Ler QR" onSelecionar={aba => registar('barra de navegação', { aba })} />}
    {estado === 'lido' && <FolhaInferior titulo="Parcela detetada" onFechar={() => lerNovamente('fechar folha')}>
      <Card style={styles.detetada}>
        <View style={styles.linhaDetetada}><AppText variant="subtitle" style={styles.grow}>{parcela.id} · {parcela.cultura}</AppText><StatusBadge label={parcela.estado} tone={parcela.tom} /></View>
        <AppText variant="caption" color={colors.secondary}>{parcela.campo} · {parcela.area} · {parcela.resumo}</AppText>
      </Card>
      <AppText variant="action">{tarefas.length === 1 ? '1 tarefa atribuída' : `${tarefas.length} tarefas atribuídas`} a si nesta parcela</AppText>
      {tarefas.slice(0, 1).map(t => <CartaoTarefa key={t.id} tarefa={t} operador={operador.nome} onPress={() => registar('cartão de tarefa', { tarefaId: t.id })} />)}
      <Button label="Ver parcela e tarefa" icon={<Icon name="arrowRight" color={colors.surface} />} onPress={() => registar('Ver parcela e tarefa', { parcelaId: parcela.id })} />
      <Button label="Ler outro código" variant="outline" icon={<Icon name="scan" />} onPress={() => lerNovamente('Ler outro código')} />
    </FolhaInferior>}
    {estado === 'naoReconhecido' && <FolhaInferior titulo="Código não reconhecido" onFechar={() => lerNovamente('fechar folha')}>
      <Notice tone="danger" textVariant="caption" icon={<Icon name="alert" size={18} color={colors.red} />}>Este código QR não corresponde a nenhuma parcela da {empresa.nome}</Notice>
      <AppText color={colors.secondary}>Confirme que está a ler a etiqueta da parcela e que o código não está danificado. Também pode introduzir o código impresso por baixo do QR.</AppText>
      <Button label="Tentar novamente" icon={<Icon name="scan" color={colors.surface} />} onPress={() => lerNovamente('Tentar novamente')} />
      <Button label="Introduzir código manualmente" variant="outline" icon={<Icon name="keyboard" />} onPress={() => registar('Introduzir código manualmente')} />
    </FolhaInferior>}
    {estado === 'permissao' && <DialogoPermissao titulo="“CampoVivo” pretende aceder à câmara" descricao="A câmara é usada apenas para ler os códigos QR afixados nas parcelas." recusar="Não permitir" permitir="Permitir"
      onRecusar={() => responderPermissao(false)} onPermitir={() => responderPermissao(true)} />}
  </View>;
}

const canto = { position: 'absolute', width: 44, height: 44, borderColor: colors.surface } as const;
const styles = StyleSheet.create({
  safe: { flex: 1, width: '100%', maxWidth: 480, alignSelf: 'center', backgroundColor: colors.surface },
  flex: { flex: 1 }, fundo: { flex: 1 }, imagem: { opacity: 1 },
  escurecer: { ...StyleSheet.absoluteFillObject, backgroundColor: leitorQr.escurecer },
  cabecalho: { paddingHorizontal: 20, paddingTop: 24, gap: 4 },
  mira: { alignSelf: 'center', width: 250, height: 250, marginTop: 56 },
  canto: canto,
  topoEsquerda: { top: 0, left: 0, borderTopWidth: 3, borderLeftWidth: 3, borderTopLeftRadius: 16 },
  topoDireita: { top: 0, right: 0, borderTopWidth: 3, borderRightWidth: 3, borderTopRightRadius: 16 },
  baseEsquerda: { bottom: 0, left: 0, borderBottomWidth: 3, borderLeftWidth: 3, borderBottomLeftRadius: 16 },
  baseDireita: { bottom: 0, right: 0, borderBottomWidth: 3, borderRightWidth: 3, borderBottomRightRadius: 16 },
  linhaInativa: { backgroundColor: leitorQr.linhaInativa, boxShadow: 'none' },
  detetada: { padding: 16, gap: 8, borderRadius: 20, backgroundColor: colors.primaryTint },
  linhaDetetada: { flexDirection: 'row', alignItems: 'center', gap: 8 }, grow: { flex: 1 },
  linha: { position: 'absolute', top: 117, left: 20, right: 20, height: 3, borderRadius: 2, backgroundColor: leitorQr.linha, boxShadow: `0 0 12px ${leitorQr.brilhoLinha}` },
  estado: { alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 16, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12, backgroundColor: leitorQr.etiqueta },
  acoes: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 'auto', paddingHorizontal: 20, paddingBottom: 24 },
  acao: { alignItems: 'center', gap: 8, minWidth: 88 },
  circulo: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
});
