import { Image, StyleSheet, Text, View } from 'react-native';

import { cores } from '../utils/tema';

type CabecalhoLontraProps = {
  texto: string;
};

export default function CabecalhoLontra({ texto }: CabecalhoLontraProps) {
  return (
    <View style={estilos.container}>
      <View style={estilos.logoFundo}>
        <Image
          source={require('../../assets/VinxUp.png')}
          style={estilos.lontra}
          resizeMode="contain"
        />
      </View>
      <Text style={estilos.texto}>{texto}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: cores.azulClaro,
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: cores.azul,
  },
  logoFundo: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: cores.amarelo,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  lontra: { width: 52, height: 52 },
  texto: {
    flexShrink: 1,
    fontSize: 22,
    fontWeight: '800',
    color: cores.texto,
  },
});
