import { useEffect, useState } from 'react';
import { loadAsync } from 'expo-font';
import { Inter_400Regular } from '@expo-google-fonts/inter/400Regular';
import { Inter_500Medium } from '@expo-google-fonts/inter/500Medium';
import { Inter_600SemiBold } from '@expo-google-fonts/inter/600SemiBold';
import { Inter_700Bold } from '@expo-google-fonts/inter/700Bold';
import { ActivityIndicator, StatusBar, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { ComponentGallery } from './src/ComponentGallery';
import { colors, space } from './src/theme';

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
      <SafeAreaView style={styles.screen}>
        {fontStatus === 'ready' ? <ComponentGallery /> : (
          <View style={styles.loading}>
            {fontStatus === 'error'
              ? <Text style={styles.error}>Não foi possível carregar a tipografia.</Text>
              : <ActivityIndicator color={colors.primaryDark} accessibilityLabel="A carregar" />}
          </View>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: space.screen },
  error: { color: colors.dangerText },
});
