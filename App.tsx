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
import { AgricultorProvider } from './src/agricultor/context/AgricultorContext';
import { TarefasScreen } from './src/agricultor/screens/TarefasScreen';
import { CriarTarefaScreen } from './src/agricultor/screens/CriarTarefaScreen';
import { TarefaAtribuidaScreen } from './src/agricultor/screens/TarefaAtribuidaScreen';
import { EquipaScreen } from './src/agricultor/screens/EquipaScreen';
import { RegistarOperadorScreen } from './src/agricultor/screens/RegistarOperadorScreen';
import { OperadorRegistadoScreen } from './src/agricultor/screens/OperadorRegistadoScreen';
import { NotificacoesScreen } from './src/agricultor/screens/NotificacoesScreen';
import { PerfilScreen } from './src/agricultor/screens/PerfilScreen';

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
        {fontStatus === 'ready' ? <AcessoProvider>
          <AgricultorProvider>
            {/* Deixe somente uma tela descomentada. Não há navegação nesta Sprint. */}
            {/* <EntrarScreen /> */}
            {/* <BoasVindasScreen /> */}
            {/* <EntrarScreen demonstrarErro /> */}
            {/* <RecuperarSenhaScreen /> */}
            {/* <EmailEnviadoScreen /> */}
            {/* <DadosPessoaisScreen /> */}
            {/* <EmpresaScreen /> */}
            {/* <ContaCriadaScreen /> */}
            {/* <ComponentGallery /> */}

            {/* <TarefasScreen /> */}
            {/* <CriarTarefaScreen /> */}
            {/* <CriarTarefaScreen selecionarParcela /> */}
            {/* <TarefaAtribuidaScreen /> */}
            {/* <EquipaScreen /> */}
            {/* <RegistarOperadorScreen /> */}
            {/* <OperadorRegistadoScreen /> */}
            {/* <NotificacoesScreen /> */}
            <PerfilScreen />
          </AgricultorProvider>
        </AcessoProvider> : (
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
