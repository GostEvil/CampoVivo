import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Line } from 'react-native-svg';
import { AppText } from '../../../components/AppText';
import { colors, space } from '../../../theme';
import { CampoIcon } from './CampoIcon';

export const parcelasMapa = [
  { id: 'P01', icon: 'p01', nome: 'Batatas', x: 20, y: 50, largura: 147, altura: 94, resumo: '3,2 ha · Crescimento vegetativo · 65%', status: 'Saudável' },
  { id: 'P02', icon: 'p02', nome: 'Cebolas', x: 176, y: 51, largura: 112, altura: 93, resumo: 'Plantação de cebolas', status: 'Cultivada' },
  { id: 'P03', icon: 'p03', nome: 'Cenouras', x: 30, y: 161, largura: 130, altura: 90, resumo: 'Plantação de cenouras', status: 'Cultivada' },
  { id: 'P04', icon: 'p04', nome: 'Livre', x: 172, y: 159, largura: 112, altura: 88, resumo: 'Parcela disponível para plantação', status: 'Livre' },
] as const;
export type ParcelaMapa = (typeof parcelasMapa)[number];

// Mapa ilustrativo das parcelas da Quinta da Veiga (Figma 05), partilhado entre Agricultor e Administrador.
export function MapaParcelas({ selecionada, onSelecionar }: { selecionada: ParcelaMapa; onSelecionar: (parcela: ParcelaMapa) => void }) {
  const [largura, setLargura] = useState(0);
  const escala = largura / 350;

  return (
    <View style={[styles.map, largura > 0 && { height: 280 * escala }]} onLayout={event => setLargura(event.nativeEvent.layout.width)}>
      {largura > 0 && (
        <View style={[styles.mapCanvas, { transform: [{ scale: escala }] }]}>
          {parcelasMapa.map(parcela => {
            const ativa = parcela.id === selecionada.id;
            const destacaRotulo = ativa && parcela.id !== 'P01';
            return (
              <Pressable key={parcela.id} accessibilityLabel={`${parcela.id} ${parcela.nome}`} accessibilityRole="button" accessibilityState={{ selected: ativa }} onPress={() => onSelecionar(parcela)} style={[styles.plot, { left: parcela.x, top: parcela.y, width: parcela.largura, height: parcela.altura }]}>
                <CampoIcon name={parcela.icon} />
                <View style={[styles.plotLabel, destacaRotulo && styles.selectedLabel]}>
                  <AppText variant="caption" color={destacaRotulo ? colors.surface : colors.primaryDark}>{parcela.id} · {parcela.nome}</AppText>
                </View>
              </Pressable>
            );
          })}
          <View style={StyleSheet.absoluteFill} pointerEvents="none">
            <Svg width="350" height="280" accessible={false}>
              <Line x1="-3" y1="23" x2="235" y2="44" stroke={colors.surface} strokeWidth="9" />
              <Line x1="-2" y1="154" x2="353" y2="179" stroke={colors.surface} strokeWidth="10" />
              <Line x1="231" y1="27" x2="291" y2="305" stroke={colors.surface} strokeWidth="9" />
              <Line x1="330" y1="-8" x2="371" y2="281" stroke="#B6DFEC" strokeWidth="38" />
            </Svg>
            <AppText variant="caption" color={colors.primaryDark} style={styles.north}>N ↑</AppText>
            <AppText variant="caption" color={colors.secondary} style={styles.legend}>50 m · Mapa ilustrativo</AppText>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  map: { overflow: 'hidden', height: 280, borderRadius: 18, backgroundColor: '#EEF1E7' },
  mapCanvas: { width: 350, height: 280, transformOrigin: 'top left' },
  plot: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  plotLabel: { position: 'absolute', paddingHorizontal: space.sm, paddingVertical: space.xs, maxWidth: '77%', backgroundColor: colors.surface, borderRadius: space.sm },
  selectedLabel: { backgroundColor: colors.primaryDark },
  north: { position: 'absolute', top: space.lg, right: space.md },
  legend: { position: 'absolute', bottom: space.xs, left: 45 },
});
