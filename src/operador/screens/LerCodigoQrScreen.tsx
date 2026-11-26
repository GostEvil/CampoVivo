import { useEffect, useRef, useState } from 'react';
import { Linking, Pressable, StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CameraView, useCameraPermissions, type BarcodeScanningResult } from 'expo-camera';
import { AppText } from '../../components/AppText';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { Notice } from '../../components/Notice';
import { StatusBadge } from '../../components/StatusBadge';
import { TextField } from '../../components/TextField';
import { colors, leitorQr } from '../../theme';
import { Icon } from '../../agricultor/components/Icon';
import type { IconName } from '../../agricultor/assets/icons';
import { CartaoTarefa } from '../components/CartaoTarefa';
import { DialogoPermissao } from '../components/DialogoPermissao';
import { FolhaInferior } from '../components/FolhaInferior';
import { NavegacaoOperador } from '../components/NavegacaoOperador';
import { codigoManualDemonstracao, empresa, operador, parcelasOperador, tarefasOperador } from '../constants/demonstracao';
import { ecrasOperador } from '../constants/ecras';
import { rotasOperador } from '../constants/rotas';
import { useOperador } from '../hooks/useOperador';
import { useRegistoEcra } from '../hooks/useRegistoEcra';
import type { ParcelaId } from '../types/DadosOperador';
import { acessoCamera, lerCodigoManual, lerCodigoParcela } from '../validators/lerCodigoParcela';

export type EstadoLeitorQr = 'procurar' | 'permissao' | 'lido' | 'naoReconhecido' | 'manual';

const ecra = ecrasOperador.lerQr;
const idsParcelas = parcelasOperador.map(p => p.id);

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
  const { registar, pedido } = useRegistoEcra(ecra);
  const { registrarDTO, registarAcao } = useOperador();
  const [permissao, pedirPermissao] = useCameraPermissions();
  const [estado, setEstado] = useState<EstadoLeitorQr>(estadoInicial);
  const [recusadaNoDialogo, setRecusadaNoDialogo] = useState(false);
  const [lanterna, setLanterna] = useState(false);
  const [parcelaLidaId, setParcelaLidaId] = useState<ParcelaId>('P01');
  const [codigo, setCodigo] = useState(codigoManualDemonstracao);
  const [erroCodigo, setErroCodigo] = useState<string>();
  // O leitor dispara várias vezes por segundo: a ref bloqueia logo a segunda leitura, antes da nova renderização.
  const leituraBloqueada = useRef(estadoInicial !== 'procurar' && estadoInicial !== 'permissao');

  const acesso = acessoCamera(permissao, recusadaNoDialogo);
  const procurar = estado === 'procurar' || estado === 'permissao';
  // 22a: o diálogo abre na pré-visualização "permissao" ou quando a permissão ainda não foi pedida.
  const mostrarDialogo = !recusadaNoDialogo && acesso !== 'definitiva' && (estado === 'permissao' || (acesso === 'porPedir' && procurar));
  const cameraAtiva = acesso === 'concedida' && !mostrarDialogo;
  const mostrarBase = procurar || estado === 'naoReconhecido';
  const parcela = parcelasOperador.find(p => p.id === parcelaLidaId) ?? parcelasOperador[0];
  const tarefas = tarefasOperador.filter(t => t.parcelaId === parcela.id && t.estado === 'pendente');

  // Sincroniza com o estado externo da permissão do sistema: regista cada mudança.
  const estadoPermissao = permissao?.status;
  const podePedirDeNovo = permissao?.canAskAgain;
  useEffect(() => {
    if (!estadoPermissao) return;
    registarAcao(ecra, 'permissão da câmara', { estado: estadoPermissao, podePedirDeNovo });
  }, [estadoPermissao, podePedirDeNovo, registarAcao]);

  // Ciclo de vida da câmara: liga com a permissão concedida e desliga ao sair do ecrã ou ao perder o acesso.
  useEffect(() => {
    if (!cameraAtiva) return;
    registarAcao(ecra, 'câmara ligada');
    return () => registarAcao(ecra, 'câmara desligada');
  }, [cameraAtiva, registarAcao]);

  async function permitir() {
    registar('Permitir câmara');
    setEstado('procurar');
    try {
      const resposta = await pedirPermissao();
      registarAcao(ecra, 'resposta da permissão', { estado: resposta.status, concedida: resposta.granted, podePedirDeNovo: resposta.canAskAgain });
      setRecusadaNoDialogo(!resposta.granted);
    } catch (erro) {
      registarAcao(ecra, 'erro da permissão', { mensagem: erro instanceof Error ? erro.message : String(erro) });
      setRecusadaNoDialogo(true);
    }
  }
  function recusar() {
    registar('Não permitir câmara');
    setRecusadaNoDialogo(true);
    setEstado('procurar');
  }
  function abrirDefinicoes() {
    registar('Abrir definições');
    Linking.openSettings();
  }
  function lerCodigo({ data, type }: BarcodeScanningResult) {
    if (leituraBloqueada.current) return;
    leituraBloqueada.current = true;
    const parcelaId = lerCodigoParcela(data, idsParcelas);
    if (!parcelaId) {
      registar('código lido', { conteudo: data, tipo: type, resultado: 'não reconhecido' });
      setEstado('naoReconhecido');
      return;
    }
    registar('código lido', { conteudo: data, tipo: type, resultado: 'parcela', parcelaId });
    abrirParcela(parcelaId, data);
  }
  // Comum à leitura da câmara e à introdução manual.
  function abrirParcela(parcelaId: ParcelaId, conteudo: string) {
    registrarDTO('leituraQr', { operadorId: operador.id, parcelaId, conteudo });
    // Um só pedido devolve a parcela e as tarefas do operador nela.
    pedido({ metodo: 'GET', rota: rotasOperador.parcela(parcelaId), query: { operadorId: operador.id } });
    setParcelaLidaId(parcelaId);
    setEstado('lido');
  }
  function abrirCodigoManual(acao: 'Código manual' | 'Introduzir código manualmente') {
    registar(acao);
    leituraBloqueada.current = true;
    setCodigo(codigoManualDemonstracao);
    setErroCodigo(undefined);
    setEstado('manual');
  }
  function escreverCodigo(valor: string) {
    registar('escrever', { codigo: valor });
    setCodigo(valor);
    setErroCodigo(undefined);
  }
  function confirmarCodigo() {
    const parcelaId = lerCodigoManual(codigo, idsParcelas);
    if (!parcelaId) {
      const erro = `Código desconhecido. Use um de: ${idsParcelas.join(', ')}.`;
      registar('Confirmar código', { codigo, errosDeValidacao: { codigo: erro } });
      setErroCodigo(erro);
      return;
    }
    registar('Confirmar código', { codigo, valido: true, parcelaId });
    abrirParcela(parcelaId, codigo.trim());
  }
  function lerNovamente(acao: 'Ler outro código' | 'Tentar novamente' | 'Ler código QR' | 'fechar folha') {
    registar(acao, { estadoAnterior: estado });
    leituraBloqueada.current = false;
    setEstado('procurar');
  }
  function alternarLanterna() {
    registar('lanterna', { ligada: !lanterna, cameraAtiva });
    setLanterna(atual => !atual);
  }

  return <View style={styles.safe}>
    <StatusBar barStyle="light-content" backgroundColor={leitorQr.fundo} />
    <View style={styles.fundo}>
      {cameraAtiva && <CameraView style={StyleSheet.absoluteFill} facing="back" enableTorch={lanterna}
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        onBarcodeScanned={estado === 'procurar' ? lerCodigo : undefined}
        onCameraReady={() => registar('câmara pronta')}
        onMountError={erro => registar('erro da câmara', { mensagem: erro.message })} />}
      <View style={styles.escurecer} pointerEvents="none" />
      <SafeAreaView edges={['top']} style={styles.flex}>
        <View style={styles.cabecalho}>
          <AppText variant="title" color={colors.surface}>Ler código QR</AppText>
          <AppText variant="caption" color={leitorQr.textoSecundario}>Aponte para o código afixado na parcela</AppText>
        </View>
        <View style={styles.mira} pointerEvents="none">
          <Canto posicao="topoEsquerda" /><Canto posicao="topoDireita" />{mostrarBase && <><Canto posicao="baseEsquerda" /><Canto posicao="baseDireita" /><View style={[styles.linha, !procurar && styles.linhaInativa]} /></>}
        </View>
        {procurar && cameraAtiva && <View style={styles.estado}>
          <Icon name="scan" size={16} color={colors.surface} /><AppText variant="caption" color={colors.surface}>A procurar código...</AppText>
        </View>}
        {(acesso === 'recusada' || acesso === 'definitiva') && <View style={styles.semAcesso} accessibilityLiveRegion="polite">
          <Notice tone="danger" textVariant="caption" icon={<Icon name="alert" size={18} color={colors.red} />}>{acesso === 'definitiva'
            ? 'O acesso à câmara foi recusado de forma definitiva. Ative-o nas definições do telemóvel para ler os códigos QR.'
            : 'Sem acesso à câmara. Permita o acesso para ler o código QR da parcela.'}</Notice>
          {acesso === 'definitiva'
            ? <Button label="Abrir definições" variant="soft" icon={<Icon name="arrowRight" />} onPress={abrirDefinicoes} />
            : <Button label="Permitir acesso à câmara" variant="soft" icon={<Icon name="camera" />} onPress={permitir} />}
        </View>}
        <View style={styles.acoes}>
          <Acao icon="flashlight" label="Lanterna" ativa={lanterna} onPress={alternarLanterna} />
          <Acao icon="keyboard" label="Código manual" onPress={() => abrirCodigoManual('Código manual')} />
          <Acao icon="help" label="Ajuda" onPress={() => registar('Ajuda')} />
        </View>
      </SafeAreaView>
    </View>
    {procurar && <NavegacaoOperador ativa="Ler QR" onSelecionar={aba => registar('barra de navegação', { aba })} />}
    {estado === 'lido' && <FolhaInferior titulo="Parcela detetada" onFechar={() => lerNovamente('fechar folha')}>
      <Card style={styles.detetada}>
        <View style={styles.linhaDetetada}><AppText variant="subtitle" style={styles.grow}>{parcela.id} · {parcela.cultura}</AppText><StatusBadge label={parcela.estado} tone={parcela.tom} /></View>
        <AppText variant="caption" color={colors.secondary}>{parcela.campo} · {parcela.area} · {parcela.resumo}</AppText>
      </Card>
      <AppText variant="action">{tarefas.length === 0 ? 'Sem tarefas pendentes atribuídas a si nesta parcela' : `${tarefas.length === 1 ? '1 tarefa atribuída' : `${tarefas.length} tarefas atribuídas`} a si nesta parcela`}</AppText>
      {tarefas.slice(0, 1).map(t => <CartaoTarefa key={t.id} tarefa={t} operador={operador.nome} onPress={() => registar('cartão de tarefa', { tarefaId: t.id })} />)}
      <Button label="Ver parcela e tarefa" icon={<Icon name="arrowRight" color={colors.surface} />} onPress={() => registar('Ver parcela e tarefa', { parcelaId: parcela.id })} />
      <Button label="Ler outro código" variant="outline" icon={<Icon name="scan" />} onPress={() => lerNovamente('Ler outro código')} />
    </FolhaInferior>}
    {estado === 'naoReconhecido' && <FolhaInferior titulo="Código não reconhecido" onFechar={() => lerNovamente('fechar folha')}>
      <Notice tone="danger" textVariant="caption" icon={<Icon name="alert" size={18} color={colors.red} />}>Este código QR não corresponde a nenhuma parcela da {empresa.nome}</Notice>
      <AppText color={colors.secondary}>Confirme que está a ler a etiqueta da parcela e que o código não está danificado. Também pode introduzir o código impresso por baixo do QR.</AppText>
      <Button label="Tentar novamente" icon={<Icon name="scan" color={colors.surface} />} onPress={() => lerNovamente('Tentar novamente')} />
      <Button label="Introduzir código manualmente" variant="outline" icon={<Icon name="keyboard" />} onPress={() => abrirCodigoManual('Introduzir código manualmente')} />
    </FolhaInferior>}
    {estado === 'manual' && <FolhaInferior titulo="Introduzir código" onFechar={() => lerNovamente('fechar folha')}>
      <TextField label="Código da parcela" value={codigo} error={erroCodigo} autoCapitalize="characters" autoCorrect={false} returnKeyType="done"
        onChangeText={escreverCodigo} onSubmitEditing={confirmarCodigo} />
      <Button label="Confirmar código" icon={<Icon name="arrowRight" color={colors.surface} />} onPress={confirmarCodigo} />
      <Button label="Ler código QR" variant="outline" icon={<Icon name="scan" />} onPress={() => lerNovamente('Ler código QR')} />
    </FolhaInferior>}
    {mostrarDialogo && <DialogoPermissao titulo="“CampoVivo” pretende aceder à câmara" descricao="A câmara é usada apenas para ler os códigos QR afixados nas parcelas." recusar="Não permitir" permitir="Permitir"
      onRecusar={recusar} onPermitir={permitir} />}
  </View>;
}

const canto = { position: 'absolute', width: 44, height: 44, borderColor: colors.surface } as const;
const styles = StyleSheet.create({
  safe: { flex: 1, width: '100%', maxWidth: 480, alignSelf: 'center', backgroundColor: colors.surface },
  flex: { flex: 1 }, fundo: { flex: 1, backgroundColor: leitorQr.fundo },
  escurecer: { ...StyleSheet.absoluteFillObject, backgroundColor: leitorQr.escurecerCamara },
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
  semAcesso: { marginHorizontal: 20, marginTop: 16, gap: 12 },
  acoes: { flexDirection: 'row', justifyContent: 'space-around', marginTop: 'auto', paddingHorizontal: 20, paddingBottom: 24 },
  acao: { alignItems: 'center', gap: 8, minWidth: 88 },
  circulo: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.surface, alignItems: 'center', justifyContent: 'center' },
});
