import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { CamposAdminScreen } from '../screens/CamposAdminScreen';
import { EmpresasScreen } from '../screens/EmpresasScreen';
import { PerfilAdministradorScreen } from '../screens/PerfilAdministradorScreen';
import { UtilizadoresScreen } from '../screens/UtilizadoresScreen';
import type { AbasAdministradorParams, AdministradorStackParams } from './tipos';

const Tab = createBottomTabNavigator<AbasAdministradorParams>();
const Stack = createStackNavigator<AdministradorStackParams>();

// Cada ecrã desenha a sua BarraNavegacao do Figma, por isso o Tab Navigator não desenha a barra nativa.
function AbasAdministrador() {
  return <Tab.Navigator initialRouteName="Empresas" backBehavior="history" tabBar={() => null} screenOptions={{ headerShown: false }}>
    <Tab.Screen name="Empresas" component={EmpresasScreen} />
    <Tab.Screen name="Utilizadores" component={UtilizadoresScreen} />
    <Tab.Screen name="Campos" component={CamposAdminScreen} />
    <Tab.Screen name="Perfil" component={PerfilAdministradorScreen} />
  </Tab.Navigator>;
}

// Tab Navigator aninhado no Stack, como no Operador.
export function AdministradorNavegacao() {
  return <Stack.Navigator initialRouteName="Abas" screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Abas" component={AbasAdministrador} />
  </Stack.Navigator>;
}
