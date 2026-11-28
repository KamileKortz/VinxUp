import { Stack } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { observarSessao } from '../src/services/SessaoService';
import { cores } from '../src/utils/tema';

export default function Layout() {
  const [carregandoSessao, setCarregandoSessao] = useState(true);

  // Portão de carregamento: nenhuma tela é montada até o Firebase Auth
  // responder se existe uma sessão salva (assim nenhuma tela protegida
  // manda para o login um usuário que, na verdade, já estava logado).
  useEffect(() => {
    const cancelarObservador = observarSessao(() => setCarregandoSessao(false));
    return cancelarObservador;
  }, []);

  if (carregandoSessao) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1, backgroundColor: cores.azulClaro }} edges={['top', 'bottom']}>
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: cores.fundo }}>
            <ActivityIndicator size="large" color={cores.azul} />
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  // Telas da criança não têm cabeçalho (layout próprio, com a lontra).
  // Telas do responsável usam o cabeçalho padrão, que traz o botão de voltar.
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: cores.azulClaro }} edges={['top', 'bottom']}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="login" />
          <Stack.Screen name="cadastro" />
          <Stack.Screen name="trilha" />
          <Stack.Screen name="historico" />
          <Stack.Screen name="perfil" />
          <Stack.Screen name="amigo" />
          <Stack.Screen name="painel" />
          <Stack.Screen name="cadastro-crianca" />
          <Stack.Screen name="vincular-crianca" />
          <Stack.Screen name="acompanhamento/[id]" />
        </Stack>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
