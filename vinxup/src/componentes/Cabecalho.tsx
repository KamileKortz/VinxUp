import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { cores } from '../utils/tema';

type CabecalhoProps = {
  titulo: string;
  subtitulo?: string;
  onSair?: () => void;
  expandido?: boolean;
};

export default function Cabecalho({ titulo, subtitulo, onSair, expandido = false }: CabecalhoProps) {
  return (
    <View style={[estilos.container, expandido && estilos.expandido]}>
      <View style={estilos.logoFundo}>
        <Image source={require('../../assets/Logotipo.png')} style={estilos.logo} resizeMode="contain" />
      </View>
      <View style={estilos.textos}>
        <Text style={estilos.titulo}>{titulo}</Text>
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
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderBottomWidth: 1,
    borderBottomColor: cores.azul,
  },
  expandido: { marginHorizontal: -24 },
  logoFundo: {
    width: 58,
    height: 58,
    borderRadius: 29,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  logo: { width: 58, height: 58 },
  textos: {
    flex: 1,
  },
  titulo: {
    fontSize: 26,
    fontWeight: '800',
    color: cores.texto,
  },
  subtitulo: {
    fontSize: 14,
    color: cores.texto,
    marginTop: 4,
  },
  botaoSair: {
    backgroundColor: cores.azul,
    borderRadius: 16,
    paddingHorizontal: 13,
    paddingVertical: 8,
    marginLeft: 8,
  },
  textoSair: { color: cores.branco, fontSize: 13, fontWeight: '800' },
});
