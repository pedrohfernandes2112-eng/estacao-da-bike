/*
  Hall de Bikes: os dados de cada bike da vitrine 3D.

  COMO EDITAR
  - A ordem do array é a ordem da fileira no site (da esquerda para a direita).
  - Só escreva dado confirmado pela loja. Campo sem confirmação fica null e simplesmente não aparece.
  - As bolhas do palco mostram as 4 primeiras especificações preenchidas, nesta ordem:
    potencia, bateria, autonomia, velocidade, freios, suspensao, pneu, peso.
    Para uma bike ganhar ficha, é só preencher esses campos: as bolhas aparecem sozinhas.
  - Se a bike tiver menos de 4 especificações, as bolhas completam com os "destaques" (texto curto, sem número).
  - Valor com número: escreva "1000 W", "32 km/h", "60 km". O número conta até o valor quando a bolha entra.
    Para mostrar um número diferente do texto principal (caso da bateria), use { valor, unidade, nota }.
  - frente: para que lado a frente da bike aponta no recorte ("esq" ou "dir").
    O 3D começa olhando do mesmo lado, para o recorte trocar pelo modelo sem pulo.
  - giro: correção em graus para a frente do modelo 3D apontar para a direita na vista "Lateral".
  - modelo3d: false quando a bike ainda não tem GLB; o palco mostra o recorte grande com as mesmas bolhas.
  - espelhar: true só se o recorte não tiver texto visível (logo, adesivo, marca no pneu).
  - tom: opcional, de 0 a 1, escurece a cor do modelo 3D quando a textura gerada vem clara demais.
  - alinhar: true quando o 3D veio de uma foto em 3/4 e ficou girado na diagonal; endireita pelo eixo principal.

  FONTE: conversa com a Fabiana no WhatsApp (04/12/2026), "essas 5 pode ficar ali na frente".
  O catálogo completo, com os outros modelos, é a seção "Catálogo" do index (abre pelo menu e pelo Hall).
*/
export const BIKES = [
  {
    // 3D do Tripo a partir da foto oficial da OUXI Brasil (V8 Ultra marrom, vista 3/4 traseira), conferida pela Fabiana em 09/12.
    slug: 'v8-ultra',
    nome: 'Ouxi V8 Ultra',
    marca: 'Ouxi',
    frase: 'Lançamento 2026: banco de couro, alarme com chave NFC e Bluetooth com caixa de som.',
    frente: 'dir', giro: 180, espelhar: false, alinhar: true, tom: .5,
    specs: {
      potencia: '1000 W',
      bateria: { valor: '749', unidade: 'Wh', nota: 'Lítio 48 V 15,6 Ah' },
      autonomia: '60 km',
      velocidade: '32 km/h',
      freios: 'Duplo hidráulico',
      suspensao: 'Hidráulica',
      pneu: '20 × 4 pol',
      peso: null,
    },
    destaques: [],
  },
  {
    // Fabiana: "mesmas características da V8 Ultra". 3D do Tripo feito a partir de uma vista 3/4 (frente para a direita).
    slug: 'v8-pro',
    nome: 'Ouxi V8 Pro',
    marca: 'Ouxi',
    frase: 'A V8 de banco preto inteiriço, com a mesma potência e bateria da V8 Ultra.',
    frente: 'dir', giro: 180, espelhar: false, tom: .4, // a textura do Tripo veio cinza; a bike real é preta fosca
    specs: {
      potencia: '1000 W',
      bateria: { valor: '749', unidade: 'Wh', nota: 'Lítio 48 V 15,6 Ah' },
      autonomia: '60 km',
      velocidade: '32 km/h',
      freios: 'Duplo hidráulico',
      suspensao: 'Hidráulica',
      pneu: '20 × 4 pol',
      peso: null,
    },
    destaques: [],
  },
  {
    // Ficha do catálogo 2025 da loja (página "V8 PRO ARO 24 OUXI").
    slug: 'v8-pro-aro24',
    nome: 'Ouxi V8 Pro aro 24',
    marca: 'Ouxi',
    frase: 'A V8 Pro com rodas aro 24: mais alta, para quem tem pernas compridas.',
    frente: 'esq', giro: 0, espelhar: false,
    specs: {
      potencia: '1000 W',
      bateria: null,
      autonomia: '60 km',
      velocidade: '32 km/h',
      freios: 'Hidráulico Zoom',
      suspensao: 'Dianteira e traseira dupla',
      pneu: '24 × 4 pol Kenda',
      peso: null,
    },
    destaques: [],
  },
  {
    // O 3D é o da antiga "Ouxi quadro baixo" branca: no quadro dela está escrito Q8. Ficha do catálogo 2025.
    slug: 'q8',
    nome: 'Ouxi Q8',
    marca: 'Ouxi',
    frase: 'Quadro baixo: você sobe sem passar a perna por cima do banco.',
    frente: 'esq', giro: 180, espelhar: false,
    specs: {
      potencia: '1000 W',
      bateria: null,
      autonomia: '60 km',
      velocidade: '32 km/h',
      freios: 'Hidráulico Zoom',
      suspensao: 'Dianteira e traseira dupla',
      pneu: '20 × 4 pol Kenda',
      peso: null,
    },
    destaques: [],
  },
  {
    // Modelo identificado pela foto da Fabiana (adesivo laranja "R8"): isinwheel R8. Ficha passada pela Fabiana.
    slug: 'r8',
    nome: 'R8',
    marca: 'isinwheel',
    frase: 'Moto de trilha elétrica: 2000 W, bateria de 30 Ah e suspensão nas duas rodas.',
    frente: 'esq', giro: 0, espelhar: false,
    specs: {
      potencia: '2000 W',
      bateria: { valor: '1.440', unidade: 'Wh', nota: '48 V 30 Ah' },
      autonomia: '80 km',
      velocidade: null,
      freios: 'A disco',
      suspensao: 'Dianteira e traseira',
      pneu: null,
      peso: null,
    },
    destaques: [],
  },
];

export const ROTULOS = {
  potencia: 'Potência', bateria: 'Bateria', autonomia: 'Autonomia', velocidade: 'Velocidade máx.',
  freios: 'Freios', suspensao: 'Suspensão', pneu: 'Pneu', peso: 'Peso',
};
