import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import type { StackScreenProps } from '@react-navigation/stack';
import type { AbaOperador } from '../components/NavegacaoOperador';
import type { ParcelaId } from '../types/DadosOperador';

// As rotas das abas usam o mesmo nome que aparece na barra (AbaOperador).
export type AbasOperadorParams = Record<AbaOperador, undefined>;

// Entre ecrãs só passam IDs; os dados vêm das fixtures e do OperadorContext.
export type OperadorStackParams = {
  Abas: NavigatorScreenParams<AbasOperadorParams> | undefined;
  ParcelaTarefa: { parcelaId: ParcelaId };
  ConcluirTarefa: { tarefaId: string };
  Observacao: { tarefaId: string };
  Resultado: { tarefaId: string; offline: boolean };
};

// Ecrã de uma aba: navega nas abas e, por estar aninhado, também no Stack pai.
export type AbaOperadorProps<Aba extends AbaOperador> = CompositeScreenProps<
  BottomTabScreenProps<AbasOperadorParams, Aba>,
  StackScreenProps<OperadorStackParams>
>;

export type EcraOperadorProps<Rota extends keyof OperadorStackParams> = StackScreenProps<OperadorStackParams, Rota>;
