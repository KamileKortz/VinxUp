import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { cores } from '../utils/tema';

type CabecalhoLontraProps = {
  texto: string;
  subtitulo?: string;
  onSair?: () => void;
  expandido?: boolean;
};

export default function CabecalhoLontra({ texto, subtitulo, onSair, expandido = false }: CabecalhoLontraProps) {
  return (
    <View style={[estilos.container, expandido && estilos.expandido]}>
      <View style={estilos.logoFundo}>
        <Image
          source={require('../../assets/Logotipo.png')}
          style={estilos.lontra}
          resizeMode="contain"
        />
      </View>
      <View style={estilos.textos}>
        <Text style={estilos.texto}>{texto}</Text>
        {subtitulo && <Text style={estilos.subtitulo}>{subtitulo}</Text>}
      </View>
      {onSair && (
        <TouchableOpacity onPress={onSair} style={estilos.botaoSair}>
          <Text style={estilos.textoSair}>Sair</Text>
        </TouchableOpacity>
      )}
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
  expandido: { marginHorizontal: -20 },
  logoFundo: {
    width: 58,
    height: 58,
    borderRadius: 29,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  lontra: { width: 58, height: 58 },
  texto: {
    fontSize: 22,
    fontWeight: '800',
    color: cores.texto,
  },
  textos: {
    flex: 1,
    flexShrink: 1,
  },
  subtitulo: {
    fontSize: 13,
    fontWeight: '700',
    color: cores.textoSuave,
    marginTop: 2,
  },
  botaoSair: {
    backgroundColor: cores.azul,
    borderRadius: 16,
    paddingHorizontal: 13,
    paddingVertical: 8,
    marginLeft: 8,
  },
  textoSair: {
    color: cores.branco,
    fontSize: 13,
    fontWeight: '800',
  },
});
