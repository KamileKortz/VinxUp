import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

import {
  PassoClassificar,
  PassoEscolha,
  PassoEscrita,
} from '../types/Atividade';
import { cores, coresNivel } from '../utils/tema';

// Componentes dos passos psicoeducativos (escolha, classificar, nota, escrita).
// Eles só desenham a tela: o estado fica em TelaAtividade.

type Personalizar = (texto: string) => string;

function Feedback({ certo, texto }: { certo: boolean; texto: string }) {
  return (
    <View style={[estilos.feedback, { backgroundColor: certo ? coresNivel.nenhum : coresNivel.moderado }]}>
      <Text style={estilos.feedbackTexto}>
        {certo ? '✅ ' : '💭 '}
        {texto}
      </Text>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Escolha: a criança escolhe uma opção e o Lavi comenta. Pode trocar de resposta.
// ---------------------------------------------------------------------------
type EscolhaProps = {
  passo: PassoEscolha;
  selecionada: number | undefined;
  aoSelecionar: (indice: number) => void;
  personalizar: Personalizar;
};

export function EscolhaView({ passo, selecionada, aoSelecionar, personalizar }: EscolhaProps) {
  const escolhida = selecionada !== undefined ? passo.opcoes[selecionada] : undefined;
  return (
    <View style={estilos.bloco}>
      {passo.opcoes.map((opcao, indice) => {
        const ativa = selecionada === indice;
        return (
          <TouchableOpacity
            key={indice}
            style={[estilos.opcao, ativa && estilos.opcaoAtiva]}
            onPress={() => aoSelecionar(indice)}
          >
            <Text style={[estilos.opcaoTexto, ativa && estilos.opcaoTextoAtiva]}>
              {personalizar(opcao.texto)}
            </Text>
          </TouchableOpacity>
        );
      })}
      {escolhida && <Feedback certo={escolhida.correta} texto={personalizar(escolhida.feedback)} />}
      {escolhida && !escolhida.correta && (
        <Text style={estilos.dica}>Escolha outra opção para continuar.</Text>
      )}
    </View>
  );
}

// ---------------------------------------------------------------------------
// Classificar: cada item recebe uma categoria; o Lavi comenta item por item.
// ---------------------------------------------------------------------------
type ClassificarProps = {
  passo: PassoClassificar;
  respostas: Record<number, number> | undefined;
  aoClassificar: (item: number, categoria: number) => void;
  personalizar: Personalizar;
};

export function ClassificarView({ passo, respostas, aoClassificar, personalizar }: ClassificarProps) {
  return (
    <View style={estilos.bloco}>
      {passo.itens.map((item, indice) => {
        const escolhida = respostas?.[indice];
        const acertou = escolhida === item.categoria;
        return (
          <View key={indice} style={estilos.cartao}>
            <Text style={estilos.cartaoTexto}>{personalizar(item.texto)}</Text>
            <View style={estilos.categorias}>
              {passo.categorias.map((categoria, c) => {
                const ativa = escolhida === c;
                return (
                  <TouchableOpacity
                    key={c}
                    style={[estilos.categoria, ativa && estilos.opcaoAtiva]}
                    onPress={() => aoClassificar(indice, c)}
                  >
                    <Text style={[estilos.categoriaTexto, ativa && estilos.opcaoTextoAtiva]}>
                      {categoria}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
            {escolhida !== undefined && (
              <Feedback
                certo={acertou}
                texto={acertou ? personalizar(item.feedback) : 'Hmm, tente outra categoria para essa pista.'}
              />
            )}
          </View>
        );
      })}
    </View>
  );
}

// ---------------------------------------------------------------------------
// Nota de crença (0 a 100%), em degraus de 25.
// ---------------------------------------------------------------------------
const NOTAS = [0, 25, 50, 75, 100];

type NotaProps = {
  valor: number | undefined;
  aoSelecionar: (valor: number) => void;
};

export function NotaView({ valor, aoSelecionar }: NotaProps) {
  return (
    <View style={estilos.bloco}>
      <View style={estilos.notas}>
        {NOTAS.map((nota) => {
          const ativa = valor === nota;
          return (
            <TouchableOpacity
              key={nota}
              style={[estilos.nota, ativa && estilos.opcaoAtiva]}
              onPress={() => aoSelecionar(nota)}
            >
              <Text style={[estilos.categoriaTexto, ativa && estilos.opcaoTextoAtiva]}>{nota}%</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <Text style={estilos.dica}>0% = não acredito nada · 100% = acredito totalmente</Text>
    </View>
  );
}

// ---------------------------------------------------------------------------
// Escrita guiada: frases para completar.
// ---------------------------------------------------------------------------
type EscritaProps = {
  passo: PassoEscrita;
  valores: string[] | undefined;
  aoMudar: (campo: number, texto: string) => void;
};

export function EscritaView({ passo, valores, aoMudar }: EscritaProps) {
  return (
    <View style={estilos.bloco}>
      {passo.campos.map((campo, indice) => (
        <View key={indice} style={estilos.cartao}>
          <Text style={estilos.cartaoTexto}>{campo.prefixo}...</Text>
          <TextInput
            style={estilos.input}
            value={valores?.[indice] ?? ''}
            onChangeText={(texto) => aoMudar(indice, texto)}
            placeholder={`Ex.: ${campo.exemplo}`}
            placeholderTextColor="#A0C0D8"
            multiline
          />
        </View>
      ))}
    </View>
  );
}

export const MINIMO_CARACTERES_ESCRITA = 3;

const estilos = StyleSheet.create({
  bloco: {
    gap: 10,
    marginBottom: 20,
  },
  opcao: {
    backgroundColor: cores.branco,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: cores.azulSuave,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  opcaoAtiva: {
    backgroundColor: cores.azul,
    borderColor: cores.azul,
  },
  opcaoTexto: {
    fontSize: 16,
    fontWeight: '700',
    color: cores.texto,
  },
  opcaoTextoAtiva: {
    color: cores.branco,
  },
  feedback: {
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 14,
  },
  feedbackTexto: {
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '600',
    color: cores.texto,
  },
  dica: {
    fontSize: 13,
    color: cores.textoSuave,
    fontWeight: '600',
    textAlign: 'center',
  },
  cartao: {
    backgroundColor: cores.branco,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: cores.azulSuave,
    padding: 14,
    gap: 10,
  },
  cartaoTexto: {
    fontSize: 16,
    fontWeight: '700',
    color: cores.texto,
  },
  categorias: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoria: {
    backgroundColor: cores.fundo,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: cores.azulSuave,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  categoriaTexto: {
    fontSize: 14,
    fontWeight: '800',
    color: cores.texto,
  },
  notas: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 6,
  },
  nota: {
    flex: 1,
    backgroundColor: cores.branco,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: cores.azulSuave,
    paddingVertical: 12,
    alignItems: 'center',
  },
  input: {
    backgroundColor: cores.fundo,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 8,
    minHeight: 48,
    fontSize: 15,
    color: cores.texto,
    textAlignVertical: 'top',
  },
});
