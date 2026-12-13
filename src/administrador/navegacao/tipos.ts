import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import type { StackScreenProps } from '@react-navigation/stack';
import type { AbaAdministrador } from '../components/NavegacaoAdministrador';

// As rotas das abas usam o mesmo nome que aparece na barra (AbaAdministrador).
export type AbasAdministradorParams = Record<AbaAdministrador, undefined>;

// O Stack só tem as abas por agora; fica pronto para ecrãs de detalhe e é o alvo do reset() de Terminar sessão.
export type AdministradorStackParams = {
  Abas: NavigatorScreenParams<AbasAdministradorParams> | undefined;
};

// Ecrã de uma aba: navega nas abas e, por estar aninhado, também no Stack pai.
export type AbaAdministradorProps<Aba extends AbaAdministrador> = CompositeScreenProps<
  BottomTabScreenProps<AbasAdministradorParams, Aba>,
  StackScreenProps<AdministradorStackParams>
>;
