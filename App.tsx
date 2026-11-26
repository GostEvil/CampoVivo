import { useEffect, useState } from 'react';
import { loadAsync } from 'expo-font';
import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import { ActivityIndicator, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ComponentGallery } from './src/ComponentGallery';
import { colors, space } from './src/theme';
import { AcessoProvider } from './src/acesso/context/AcessoContext';
import { BoasVindasScreen } from './src/acesso/screens/BoasVindasScreen';
import { EntrarScreen } from './src/acesso/screens/EntrarScreen';
import { RecuperarSenhaScreen } from './src/acesso/screens/RecuperarSenhaScreen';
import { EmailEnviadoScreen } from './src/acesso/screens/EmailEnviadoScreen';
import { DadosPessoaisScreen } from './src/acesso/screens/DadosPessoaisScreen';
import { EmpresaScreen } from './src/acesso/screens/EmpresaScreen';
import { ContaCriadaScreen } from './src/acesso/screens/ContaCriadaScreen';
import { CamposProvider } from './src/agricultor/campos/context/CamposContext';
import { OsSeusCamposScreen } from './src/agricultor/campos/screens/OsSeusCamposScreen';
import { DetalheCampoScreen } from './src/agricultor/campos/screens/DetalheCampoScreen';
import { MapaGlobalScreen } from './src/agricultor/campos/screens/MapaGlobalScreen';
import { EditarCampoScreen } from './src/agricultor/campos/screens/EditarCampoScreen';
import { AgricultorProvider } from './src/agricultor/context/AgricultorContext';
import { TarefasScreen } from './src/agricultor/screens/TarefasScreen';
import { CriarTarefaScreen } from './src/agricultor/screens/CriarTarefaScreen';
import { TarefaAtribuidaScreen } from './src/agricultor/screens/TarefaAtribuidaScreen';
import { EquipaScreen } from './src/agricultor/screens/EquipaScreen';
import { RegistarOperadorScreen } from './src/agricultor/screens/RegistarOperadorScreen';
import { OperadorRegistadoScreen } from './src/agricultor/screens/OperadorRegistadoScreen';
import { NotificacoesScreen } from './src/agricultor/screens/NotificacoesScreen';
import { PerfilScreen } from './src/agricultor/screens/PerfilScreen';
import { ParcelasProvider } from './src/agricultor/parcelas/context/ParcelasContext';
import { ParcelasScreen } from './src/agricultor/parcelas/screens/ParcelasScreen';
import { DetalheParcelaScreen } from './src/agricultor/parcelas/screens/DetalheParcelaScreen';
import { EditarParcelaScreen } from './src/agricultor/parcelas/screens/EditarParcelaScreen';
import { CodigoQrScreen, ParcelaCriadaScreen } from './src/agricultor/parcelas/screens/CodigoQrScreen';
import { EstatisticasParcelaScreen } from './src/agricultor/parcelas/screens/EstatisticasParcelaScreen';
import { HistoricoParcelaScreen } from './src/agricultor/parcelas/screens/HistoricoParcelaScreen';
import { TiposCultivoScreen } from './src/agricultor/parcelas/screens/TiposCultivoScreen';
import { EditarPlantacaoScreen } from './src/agricultor/parcelas/screens/EditarPlantacaoScreen';
import { MinhasTarefasScreen } from './src/operador/screens/MinhasTarefasScreen';
import { LerCodigoQrScreen } from './src/operador/screens/LerCodigoQrScreen';
import { ParcelaTarefaScreen } from './src/operador/screens/ParcelaTarefaScreen';
import { OperadorProvider } from './src/operador/context/OperadorContext';
import { AdministradorProvider } from './src/administrador/context/AdministradorContext';
import { ConcluirTarefaScreen } from './src/operador/screens/ConcluirTarefaScreen';
import { ObservacaoScreen } from './src/operador/screens/ObservacaoScreen';
import { ResultadoTarefaScreen } from './src/operador/screens/ResultadoTarefaScreen';
import { PerfilOperadorScreen } from './src/operador/screens/PerfilOperadorScreen';
import { AlertasOperadorScreen } from './src/operador/screens/AlertasOperadorScreen';
import { EmpresasScreen } from './src/administrador/screens/EmpresasScreen';
import { CamposAdminScreen } from './src/administrador/screens/CamposAdminScreen';
import { UtilizadoresScreen } from './src/administrador/screens/UtilizadoresScreen';
import { PerfilAdministradorScreen } from './src/administrador/screens/PerfilAdministradorScreen';

const fonts = {
  InterRegular: Inter_400Regular,
  InterMedium: Inter_500Medium,
  InterSemibold: Inter_600SemiBold,
  InterBold: Inter_700Bold,
};

export default function App() {
  const [fontStatus, setFontStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  useEffect(() => {
    let active = true;

    loadAsync(fonts).then(
      () => { if (active) setFontStatus('ready'); },
      () => { if (active) setFontStatus('error'); },
    );

    return () => { active = false; };
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <View style={styles.screen}>
        {fontStatus === 'ready' ? (
          <AcessoProvider>
            <CamposProvider>
              <ParcelasProvider>
                <AgricultorProvider>
                  <OperadorProvider>
                  <AdministradorProvider>
                  {/* Deixe somente uma prévia descomentada entre todos os fluxos. */}

                  {/* Acesso e galeria */}
                  {/* <EntrarScreen /> */}
                  {/* <BoasVindasScreen /> */}
                  {/* <EntrarScreen demonstrarErro /> */}
                  {/* <RecuperarSenhaScreen /> */}
                  {/* <EmailEnviadoScreen /> */}
                  {/* <DadosPessoaisScreen /> */}
                  {/* <EmpresaScreen /> */}
                  {/* <ContaCriadaScreen /> */}
                  {/* <ComponentGallery /> */}

                  {/* Agricultor · Campos e mapa */}
                  {/* 04 · Os seus campos */}
                  {/* <OsSeusCamposScreen /> */}
                  {/* 04b · Sem campos */}
                  {/* <OsSeusCamposScreen vazio /> */}
                  {/* 05 · Quinta da Veiga */}
                  {/* <DetalheCampoScreen /> */}
                  {/* 05b · Campo guardado */}
                  {/* <DetalheCampoScreen guardado /> */}
                  {/* 06 · Mapa global */}
                  {/* <MapaGlobalScreen /> */}
                  {/* 07 · Editar campo */}
                  {/* <EditarCampoScreen /> */}
                  {/* 07 · Variante de criação */}
                  {/* <EditarCampoScreen previa="criar" /> */}
                  {/* 07a · Adicionar coordenadas */}
                  {/* <EditarCampoScreen previa="coordenadas" /> */}
                  {/* 07b · Eliminar campo */}
                  {/* <EditarCampoScreen previa="eliminar" /> */}

                  {/* Agricultor · Parcelas e plantações */}
                  {/* 08 · Parcelas */}
                  {/* <ParcelasScreen /> */}
                  {/* 08b · Parcela eliminada */}
                  {/* <ParcelasScreen eliminada /> */}
                  {/* 09 · P01 · Batatas */}
                  {/* <DetalheParcelaScreen /> */}
                  {/* 09b · P04 · Parcela livre */}
                  {/* <DetalheParcelaScreen previa="livre" /> */}
                  {/* 09c · Eliminar parcela */}
                  {/* <DetalheParcelaScreen previa="eliminar" /> */}
                  {/* 10 · Editar parcela */}
                  {/* <EditarParcelaScreen /> */}
                  {/* 10 · Variante de criação */}
                  {/* <EditarParcelaScreen criar /> */}
                  {/* 10b · Parcela criada */}
                  {/* <ParcelaCriadaScreen /> */}
                  {/* 11 · Código QR */}
                  {/* <CodigoQrScreen /> */}
                  {/* 12 · Estatísticas */}
                  {/* <EstatisticasParcelaScreen /> */}
                  {/* 12b · Histórico */}
                  {/* <HistoricoParcelaScreen /> */}
                  {/* 13 · Tipos de cultivo */}
                  {/* <TiposCultivoScreen /> */}
                  {/* 14 · Editar plantação */}
                  {/* <EditarPlantacaoScreen /> */}
                  {/* 14b · Nova plantação · Parcela ocupada */}
                  {/* <EditarPlantacaoScreen criar /> */}

                  {/* Agricultor · Tarefas, equipa e conta */}
                  {/* <TarefasScreen /> */}
                  {/* <CriarTarefaScreen /> */}
                  {/* <CriarTarefaScreen selecionarParcela /> */}
                  {/* <TarefaAtribuidaScreen /> */}
                  {/* <EquipaScreen /> */}
                  {/* <RegistarOperadorScreen /> */}
                  {/* <OperadorRegistadoScreen /> */}
                  {/* <NotificacoesScreen /> */}
                  <PerfilScreen />
                  {/* Operador · 21 · As minhas tarefas */}
                  {/* <MinhasTarefasScreen /> */}
                  {/* Operador · 21b · Notificação push (nova tarefa) */}
                  {/* <MinhasTarefasScreen push /> */}
                  {/* Operador · 21c · Sem tarefas (vazio) */}
                  {/* <MinhasTarefasScreen vazio /> */}
                  {/* Operador · 22 · Ler código QR */}
                  {/* <LerCodigoQrScreen /> */}
                  {/* Operador · 22a · Permissão da câmara */}
                  {/* <LerCodigoQrScreen estado="permissao" /> */}
                  {/* Operador · 22b · QR lido (parcela detetada) */}
                  {/* <LerCodigoQrScreen estado="lido" /> */}
                  {/* Operador · 22c · QR não reconhecido */}
                  {/* <LerCodigoQrScreen estado="naoReconhecido" /> */}
                  {/* Operador · 23 · P01 · Parcela e tarefa */}
                  {/* <ParcelaTarefaScreen /> */}
                  {/* Operador · 24b · Concluir tarefa (folha) */}
                  {/* <ConcluirTarefaScreen /> */}
                  {/* Operador · 24b · Estado preenchido do Figma */}
                  {/* <ConcluirTarefaScreen demonstrarPreenchido /> */}
                  {/* Operador · 24 · Concluir e observar (modal) */}
                  {/* <ObservacaoScreen /> */}
                  {/* Operador · 24 · Estado preenchido do Figma */}
                  {/* <ObservacaoScreen demonstrarPreenchido /> */}
                  {/* Operador · 24c · Anexar fotografia */}
                  {/* <ObservacaoScreen anexarAberto /> */}
                  {/* Operador · 24d · Tarefa concluída */}
                  {/* <ResultadoTarefaScreen /> */}
                  {/* Operador · 24e · Guardado sem ligação */}
                  {/* <ResultadoTarefaScreen offline /> */}
                  {/* Operador · 25 · O meu perfil */}
                  {/* <PerfilOperadorScreen /> */}
                  {/* Operador · 25b · Alertas */}
                  {/* <AlertasOperadorScreen /> */}
                  {/* Administrador · 26 · Empresas */}
                  {/* <EmpresasScreen /> */}
                  {/* Administrador · 28 · Campos e detalhe */}
                  {/* <CamposAdminScreen /> */}
                  {/* Administrador · 27 · Utilizadores */}
                  {/* <UtilizadoresScreen /> */}
                  {/* Administrador · 29 · Perfil */}
                  {/* <PerfilAdministradorScreen /> */}
                  {/* Fim das prévias */}
                  </AdministradorProvider>
                  </OperadorProvider>
                </AgricultorProvider>
              </ParcelasProvider>
            </CamposProvider>
          </AcessoProvider>
        ) : (
          <View style={styles.loading}>
            {fontStatus === 'error'
              ? <Text style={styles.error}>Não foi possível carregar a tipografia.</Text>
              : <ActivityIndicator color={colors.primaryDark} accessibilityLabel="A carregar" />}
          </View>
        )}
      </View>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: space.screen },
  error: { color: colors.dangerText },
});
