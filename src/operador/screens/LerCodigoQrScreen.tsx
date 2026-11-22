import { ImageBackground, Pressable, StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Notice } from '../../components/Notice';
import { StatusBadge } from '../../components/StatusBadge';
import { colors } from '../../theme';
import { Icon } from '../../agricultor/components/Icon';
import type { IconName } from '../../agricultor/assets/icons';
import { CartaoTarefa } from '../components/CartaoTarefa';
import { DialogoPermissao } from '../components/DialogoPermissao';
import { FolhaInferior } from '../components/FolhaInferior';
import { NavegacaoOperador } from '../components/NavegacaoOperador';
import { operador, tarefasOperador } from '../constants/demonstracao';

export type EstadoLeitorQr = 'procurar' | 'permissao' | 'lido' | 'naoReconhecido';

const fotografia = require('../../assets/acesso/2021_1791_imgImagemDeAbertura.png');

function Canto({ posicao }: { posicao: 'topoEsquerda' | 'topoDireita' | 'baseEsquerda' | 'baseDireita' }) {
  return <View style={[styles.canto, styles[posicao]]} />;
}
function Acao({ icon, label, ativa = false }: { icon: IconName; label: string; ativa?: boolean }) {
  return <Pressable accessibilityRole="button" accessibilityLabel={label} style={styles.acao}>
    <View style={styles.circulo}><Icon name={icon} size={22} color={ativa ? colors.primaryMain : colors.primaryDark} /></View>
    <AppText variant="caption" color="#E8EEE9">{label}</AppText>
  </Pressable>;
}

export function LerCodigoQrScreen({ estado = 'procurar' }: { estado?: EstadoLeitorQr }) {
  const procurar = estado === 'procurar';
  const mostrarBase = procurar || estado === 'naoReconhecido';
  const tarefa = tarefasOperador[0];
  return <View style={styles.safe}>
    <StatusBar barStyle="light-content" backgroundColor="#1A201C" />
    <ImageBackground source={fotografia} resizeMode="cover" style={styles.fundo} imageStyle={styles.imagem}>
      <View style={styles.escurecer} />
      <SafeAreaView edges={['top']} style={styles.flex}>
        <View style={styles.cabecalho}>
          <AppText variant="title" color={colors.surface}>Ler código QR</AppText>
          <AppText variant="caption" color="#D9E9DA">Aponte para o código afixado na parcela</AppText>
        </View>
        <View style={styles.mira}>
          <Canto posicao="topoEsquerda" /><Canto posicao="topoDireita" />{mostrarBase && <><Canto posicao="baseEsquerda" /><Canto posicao="baseDireita" /><View style={[styles.linha, !procurar && styles.linhaInativa]} /></>}
        </View>
        {procurar && <View style={styles.estado}>
          <Icon name="scan" size={16} color={colors.surface} /><AppText variant="caption" color={colors.surface}>A procurar código...</AppText>
        </View>}
        <View style={styles.acoes}>
          <Acao icon="flashlight" label="Lanterna" ativa />
          <Acao icon="keyboard" label="Código manual" />
          <Acao icon="help" label="Ajuda" />
        </View>
      </SafeAreaView>
    </ImageBackground>
    {estado !== 'lido' && estado !== 'naoReconhecido' && <NavegacaoOperador ativa="Ler QR" />}
    {estado === 'lido' && <FolhaInferior titulo="Parcela detetada">
      <Card style={styles.detetada}>
        <View style={styles.linhaDetetada}><AppText variant="subtitle" style={styles.grow}>P01 · Batatas</AppText><StatusBadge label="Saudável" tone="success" /></View>
        <AppText variant="caption" color={colors.secondary}>Quinta da Veiga · 3,2 ha · Crescimento vegetativo 65%</AppText>
      </Card>
      <AppText variant="action">1 tarefa atribuída a si nesta parcela</AppText>
      <CartaoTarefa tarefa={tarefa} operador={operador.nome} />
      <Button label="Ver parcela e tarefa" icon={<Icon name="arrowRight" color={colors.surface} />} onPress={() => {}} />
      <Button label="Ler outro código" variant="outline" icon={<Icon name="scan" />} onPress={() => {}} />
    </FolhaInferior>}
    {estado === 'naoReconhecido' && <FolhaInferior titulo="Código não reconhecido">
      <Notice tone="danger" textVariant="caption" icon={<Icon name="alert" size={18} color={colors.red} />}>Este código QR não corresponde a nenhuma parcela da Veiga Verde, Lda.</Notice>
      <AppText color={colors.secondary}>Confirme que está a ler a etiqueta da parcela e que o código não está danificado. Também pode introduzir o código impresso por baixo do QR.</AppText>
      <Button label="Tentar novamente" icon={<Icon name="scan" color={colors.surface} />} onPress={() => {}} />
      <Button label="Introduzir código manualmente" variant="outline" icon={<Icon name="keyboard" />} onPress={() => {}} />
    </FolhaInferior>}
    {estado === 'permissao' && <DialogoPermissao titulo="“CampoVivo” pretende aceder à câmara" descricao="A câmara é usada apenas para ler os códigos QR afixados nas parcelas." recusar="Não permitir" permitir="Permitir" />}
  </View>;
}

const canto = { position: 'absolute', width: 44, height: 44, borderColor: colors.surface } as const;
const styles = StyleSheet.create({
  safe: { flex: 1, width: '100%', maxWidth: 480, alignSelf: 'center', backgroundColor: colors.surface },
  flex: { flex: 1 }, fundo: { flex: 1 }, imagem: { opacity: 1 },
  escurecer: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(15, 25, 18, 0.62)' },
  cabecalho: { paddingHorizontal: 20, paddingTop: 24, gap: 4 },
  mira: { alignSelf: 'center', width: 250, height: 250, marginTop: 56 },
  canto: canto,
  topoEsquerda: { top: 0, left: 0, borderTopWidth: 3, borderLeftWidth: 3, borderTopLeftRadius: 16 },
  topoDireita: { top: 0, right: 0, borderTopWidth: 3, borderRightWidth: 3, borderTopRightRadius: 16 },
  baseEsquerda: { bottom: 0, left: 0, borderBottomWidth: 3, borderLeftWidth: 3, borderBottomLeftRadius: 16 },
  baseDireita: { bottom: 0, right: 0, borderBottomWidth: 3, borderRightWidth: 3, borderBottomRightRadius: 16 },
  linhaInativa: { backgroundColor: 'rgba(255, 255, 255, 0.55)', boxShadow: 'none' },
  detetada: { padding: 16, gap: 8, borderRadius: 20, backgroundColor: colors.primaryTint },
  linhaDetetada: { flexDirection: 'row', alignItems: 'center', gap: 8 }, grow: { flex: 1 },
  linha: { position: 'absolute', top: 117, left: 20, right: 20, height: 3, borderRadius: 2, backgroundColor: '#BFE3C4', boxShadow: '0 0 12px rgba(191, 227, 196, 0.9)' },
  estado: { alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 16, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 12, backgroundColor: 'rgba(26, 32, 28, 0.6)' },
  acoes: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 'auto', paddingHorizontal: 20, paddingBottom: 24 },
  acao: { alignItems: 'center', gap: 8, minWidth: 88 },
  circulo: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
});
