import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { AlertasOperadorScreen } from '../screens/AlertasOperadorScreen';
import { ConcluirTarefaScreen } from '../screens/ConcluirTarefaScreen';
import { LerCodigoQrScreen } from '../screens/LerCodigoQrScreen';
import { MinhasTarefasScreen } from '../screens/MinhasTarefasScreen';
import { ObservacaoScreen } from '../screens/ObservacaoScreen';
import { ParcelaTarefaScreen } from '../screens/ParcelaTarefaScreen';
import { PerfilOperadorScreen } from '../screens/PerfilOperadorScreen';
import { ResultadoTarefaScreen } from '../screens/ResultadoTarefaScreen';
import type { AbasOperadorParams, OperadorStackParams } from './tipos';

const Tab = createBottomTabNavigator<AbasOperadorParams>();
const Stack = createStackNavigator<OperadorStackParams>();

// Cada ecrã desenha a sua BarraNavegacao do Figma (o leitor QR esconde-a com a folha aberta),
// por isso o Tab Navigator não desenha a barra nativa.
function AbasOperador() {
  return <Tab.Navigator initialRouteName="Tarefas" backBehavior="history" tabBar={() => null} screenOptions={{ headerShown: false }}>
    <Tab.Screen name="Tarefas" component={MinhasTarefasScreen} />
    <Tab.Screen name="Ler QR" component={LerCodigoQrScreen} />
    <Tab.Screen name="Alertas" component={AlertasOperadorScreen} />
    <Tab.Screen name="Perfil" component={PerfilOperadorScreen} />
  </Tab.Navigator>;
}

// Tab Navigator aninhado no Stack: os ecrãs de detalhe abrem por cima e escondem a barra de abas.
export function OperadorNavegacao() {
  return <Stack.Navigator initialRouteName="Abas" screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Abas" component={AbasOperador} />
    <Stack.Screen name="ParcelaTarefa" component={ParcelaTarefaScreen} />
    {/* 24b é uma folha sobre o ecrã 23: o fundo transparente deixa ver a parcela por baixo. */}
    <Stack.Screen name="ConcluirTarefa" component={ConcluirTarefaScreen} options={{ presentation: 'transparentModal', cardStyle: { backgroundColor: 'transparent' } }} />
    <Stack.Screen name="Observacao" component={ObservacaoScreen} options={{ presentation: 'modal' }} />
    <Stack.Screen name="Resultado" component={ResultadoTarefaScreen} options={{ gestureEnabled: false }} />
  </Stack.Navigator>;
}
