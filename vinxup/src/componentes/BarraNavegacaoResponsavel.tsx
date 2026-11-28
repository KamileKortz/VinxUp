import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { cores } from '../utils/tema';

type AbaResponsavel = 'painel' | 'cadastro' | 'vincular';

type BarraNavegacaoResponsavelProps = { abaAtiva: AbaResponsavel };

const ABAS: { aba: AbaResponsavel; emoji: string; rotulo: string; rota: string }[] = [
  { aba: 'painel', emoji: '⌂', rotulo: 'Painel', rota: '/painel' },
  { aba: 'cadastro', emoji: '+', rotulo: 'Cadastrar', rota: '/cadastro-crianca' },
  { aba: 'vincular', emoji: '⌁', rotulo: 'Vincular', rota: '/vincular-crianca' },
];

export default function BarraNavegacaoResponsavel({ abaAtiva }: BarraNavegacaoResponsavelProps) {
  return (
    <View style={estilos.container}>
      {ABAS.map((item) => (
        <TouchableOpacity
          key={item.aba}
          style={estilos.botao}
          onPress={() => item.aba !== abaAtiva && router.replace(item.rota)}
        >
          <View style={[estilos.circuloIcone, item.aba === abaAtiva && estilos.circuloAtivo]}>
            <Text style={estilos.icone}>{item.emoji}</Text>
          </View>
          <Text style={estilos.rotulo}>{item.rotulo}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: cores.azulClaro,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  botao: { minWidth: 82, alignItems: 'center', paddingVertical: 4 },
  circuloIcone: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: cores.azul,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: cores.amarelo,
  },
  circuloAtivo: { backgroundColor: cores.amarelo, borderColor: cores.azul },
  icone: { color: cores.branco, fontSize: 28, fontWeight: '900' },
  rotulo: { color: cores.texto, fontSize: 12, fontWeight: '700', marginTop: 3 },
});
