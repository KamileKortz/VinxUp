import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { cores } from '../utils/tema';

type Aba = 'trilha' | 'historico' | 'perfil';

type BarraNavegacaoProps = {
  abaAtiva: Aba;
};

const ABAS: { aba: Aba; emoji: string; rotulo: string; rota: string }[] = [
  { aba: 'trilha', emoji: '⌂', rotulo: 'Trilha', rota: '/trilha' },
  { aba: 'historico', emoji: '⏱︎', rotulo: 'Histórico', rota: '/historico' },
  { aba: 'perfil', emoji: '☺︎', rotulo: 'Perfil', rota: '/perfil' },
];

export default function BarraNavegacao({ abaAtiva }: BarraNavegacaoProps) {
  return (
    <View style={estilos.container}>
      {ABAS.map((item) => {
        const ativa = item.aba === abaAtiva;

        return (
          <TouchableOpacity
            key={item.aba}
            style={estilos.botaoIcone}
            onPress={() => {
              if (!ativa) router.replace(item.rota);
            }}
          >
            <View style={[estilos.circuloIcone, ativa && estilos.circuloAtivo]}>
              <Text style={[estilos.emoji, ativa && estilos.emojiAtivo]}>{item.emoji}</Text>
            </View>
            <Text style={estilos.rotulo}>{item.rotulo}</Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: cores.azulClaro,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  botaoIcone: {
    minWidth: 82,
    alignItems: 'center',
    paddingVertical: 4,
  },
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
  circuloAtivo: {
    backgroundColor: cores.amarelo,
    borderColor: cores.azul,
  },
  emoji: {
    fontSize: 27,
    lineHeight: 30,
    color: cores.amarelo,
    textAlign: 'center',
    textAlignVertical: 'center',
    includeFontPadding: false,
  },
  emojiAtivo: { color: cores.azul },
  rotulo: { color: cores.texto, fontSize: 12, fontWeight: '700', marginTop: 3 },
});
