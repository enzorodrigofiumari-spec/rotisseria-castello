// ==========================================================================
// DADOS E FUNÇÕES COMPARTILHADAS (usado pelo app do cliente e pelo painel do dono)
// Carregue ANTES do script.js (cliente) ou do painel.js (dono).
// ==========================================================================
// CONFIGURAÇÃO DO FIREBASE COM SUAS CREDENCIAIS REAIS
const firebaseConfig = {
  apiKey: "AIzaSyDJlWI7M6mmT0Oqj0Xy2OZfD5BqhpX2_rc",
  authDomain: "rotisseria-castello.firebaseapp.com",
  databaseURL: "https://rotisseria-castello-default-rtdb.firebaseio.com",
  projectId: "rotisseria-castello",
  storageBucket: "rotisseria-castello.firebasestorage.app",
  messagingSenderId: "226373631614",
  appId: "1:226373631614:web:f0954d44e7ffe818c5e22f",
  measurementId: "G-9VVB9YNNZ2"
};

// INICIALIZAR FIREBASE (MODO COMPATÍVEL PARA NAVEGADOR)
firebase.initializeApp(firebaseConfig);
const database = firebase.database();

const CONFIG = {
  telefoneWhatsapp: "5516997658154",
  chavePix: "21.878.140/0001-37 (CNPJ)"
};

// BANCO DE BEBIDAS ORGANIZADO POR CATEGORIAS (FORMATO COMPACTO PARA CELULAR)
const BANCO_BEBIDAS_CATEGORIZADO = [
  {
    categoria: "🥤 Refrigerantes Lata (350ml)",
    itens: [
      { id: 101, nome: "Coca-Cola Normal Lata", preco: 5.50 },
      { id: 102, nome: "Coca-Cola Zero Lata", preco: 5.50 },
      { id: 103, nome: "Guaraná Antarctica Lata", preco: 5.50 },
      { id: 104, nome: "Guaraná Antarctica Zero Lata", preco: 5.50 }
    ]
  },
  {
    categoria: "🍾 Refrigerantes 600ml",
    itens: [
      { id: 105, nome: "Coca-Cola 600ml", preco: 7.50 },
      { id: 106, nome: "Coca-Cola Zero 600ml", preco: 7.50 },
      { id: 107, nome: "Guaraná Antarctica 600ml", preco: 7.50 },
      { id: 108, nome: "Guaraná Antarctica Zero 600ml", preco: 7.50 }
    ]
  },
  {
    categoria: "🍋 H2O",
    itens: [
      { id: 109, nome: "H2O Limão", preco: 7.50 },
      { id: 110, nome: "H2O Limoneto", preco: 7.50 }
    ]
  },
  {
    categoria: "Family / Grande (1,5L e 2L)",
    itens: [
      { id: 111, nome: "Guaraná Kuat 2L", preco: 12.00 },
      { id: 112, nome: "Guaraná Antarctica 1,5L", preco: 12.00 },
      { id: 113, nome: "Coca-Cola 2L", preco: 15.00 },
      { id: 114, nome: "Coca-Cola Zero 2L", preco: 15.00 }
    ]
  },
  {
    categoria: "💧 Águas",
    itens: [
      { id: 115, nome: "Água sem Gás", preco: 4.00 },
      { id: 116, nome: "Água com Gás", preco: 4.50 }
    ]
  }
];

// LISTA FIXA DE SUGESTÕES DO CHEF (R$ 25,00)
const BANCO_SUGESTOES = [
  "Macarrao alho e oleo com tomate seco e rucula",
  "Hamburguer a Cavalo (marmitex redondo 500ml)",
  "Nhoque com frango grelhado",
  "Especial de Panqueca (Carne, Frango ou Mista)",
  "Macarrao parisiense com file de frango grelhado e batata frita"
];

// FOTO DE CADA SUGESTÃO DO CHEF
const FOTOS_SUGESTOES = {
  "Macarrao parisiense com file de frango grelhado e batata frita": "img/macarrao-parisiense.png",
  "Nhoque com frango grelhado": "img/nhoque.png",
  "Macarrao alho e oleo com tomate seco e rucula": "img/macarrao-alho-oleo-tomate-seco.png"
};

// LISTA FIXA DE ESPECIAIS DO DIA. Preço padrão: R$ 38,00
const PRECO_ESPECIAL_PADRAO = 38;
const BANCO_ESPECIAIS = [
  { nome: "Estrogonofe de Filé Mignon", desc: "Estrogonofe de filé + Arroz Branco + Batata Frita", img: "img/estrogonofe-file.png" },
  { nome: "Filé à Cubana", desc: "Filé Mignon à Milanesa + 2 Bananas à Milanesa + Arroz Branco + Brócolis e Pêssego", img: "img/file-cubana.png" },
  { nome: "Contra Filé à Parmegiana", desc: "2 Bifes Contra Filé à Parmegiana (sem gordura) + Arroz Branco + Batata Frita", img: "img/contra-file-parmegiana.png" },
  { nome: "Filé Mignon à Moda", desc: "Filé em cubos c/ tomate, cebola, requeijão e mussarela + Arroz à Grega + Batata Frita", img: "img/file-mignon-moda.png" },
  { nome: "Filé à Paris", desc: "2 Mignons Grelhados ao Molho Branco, presunto, mussarela e palmito + Arroz Branco + Cenoura c/ Brócolis", img: "img/file-paris.png" },
  { nome: "JK Frango", desc: "JK recheado e frito (cenoura c/ brócolis e mussarela) + Arroz c/ ervilhas e gema + Batata Frita", img: "img/jk-frango.png" },
  { nome: "Baby Beef", desc: "2 Bifes Baby Grelhados c/ pimenta biquinho + Batata Frita + Arroz Cremos e Cenoura", img: "img/baby-beef.png" },
  { nome: "Contra Filé c/ Ovo", desc: "2 Bifes Contra Filé c/ 1 ovo frito em cima + Arroz de Forno (sem molho) + Batata Palha", img: "img/contra-file-ovo.png" },
  { nome: "Tilápia à Parmegiana", desc: "2 pedaços de Tilápia à Parmegiana + Arroz Branco + Batata Frita", img: "img/tilapia-parmegiana.png" },
  { nome: "Iscas Contra Filé à Moda", desc: "Iscas de Contra Filé c/ tomate, cebola e molho 4 queijos + Arroz Branco + Batata Frita", img: "img/iscas-contra-file-moda.png" },
  { nome: "Virado a Paulista", desc: "Virado à Paulista + Arroz + Feijão + Ovo + Couve + Bisteca", img: "img/virado-paulista.png" },
  { nome: "Porpetone Recheado", desc: "Porpeta enrolada com bacon e recheada com requeijão + Arroz branco + Iscas de frango crocante + Brócolis refogado + Batata frita", img: "img/porpetone-recheado.png" },
  { nome: "Parmegiana de Filé Mignon", desc: "Filé Mignon à Parmegiana + Arroz Branco + Batata Frita", img: "img/parmegiana-file-mignon.png" },
  { nome: "Nhoque com Bife de Alcatra", desc: "Nhoque ao molho de tomate + Bife de miolo de alcatra ao molho madeira + Batata Frita (130g)", img: "img/nhoque-bife-alcatra.png" }
];

// BANCO DE DADOS COMPLETO DE OPÇÕES DE MONTAGEM
const BANCO_OPCOES = {
  feijoesEspeciais: [
    "Feijao Tropeiro",
    "Tutu de Feijao"
  ],
  bases: [
    "Arroz Branco",
    "Arroz Biro Biro (com batata palha, ovos e bacon)",
    "Arroz a Grega",
    "Arroz com Brocolis e Queijo"
  ],
  carnes: [
    "Alcatra ao molho madeira",
    "Almondegas ao molho",
    "Almondegas ao molho de tomate",
    "Almondegas suinas ao molho barbecue",
    "Bife acebolado (+ R$ 1,00)",
    "Bife bovino a milanesa (+ R$ 3,00)",
    "Bife bovino a parmegiana (+ R$ 4,00)",
    "Bife de contra file (+ R$ 7,00)",
    "Bife de pernil acebolado",
    "Bisteca suina acebolada",
    "Bolo de carne moida a parmegiana",
    "Calabresa a portuguesa (calabresa, cebola, palmito, milho e azeitona)",
    "Calabresa acebolada",
    "Carne ao molho",
    "Carne assada fatiada ao molho",
    "Carne de panela",
    "Carne de panela com batata",
    "Carne fatiada ao molho madeira",
    "Carne moida com azeitonas",
    "Carne moida com batata",
    "Carne moida com cenoura",
    "Carne moida com cenoura e azeitona",
    "Carne moida com cenouras",
    "Carne moida com legumes",
    "Carne moida com pimenta chapeu de padre",
    "Charuto de repolho",
    "Copa lombo assado",
    "Costela bovina na panela",
    "Costelinha assada com barbecue",
    "Costelinha suina assada",
    "Costelinha suina na panela",
    "Cupim assado ao molho",
    "Dobradinha",
    "Escondidinho de frango (com pure de batatas, frango desfiado e requeijao)",
    "Estrogonofe de carne",
    "Estrogonofe de frango",
    "Estrogonofe de frango com batata palha",
    "Feijoada da Casa",
    "File de frango a milanesa",
    "File de frango a parmegiana",
    "File de frango acebolado",
    "File de frango ao molho branco de palmito",
    "File de frango ao molho de queijo",
    "File de frango ao pizzaiolo (com tomate, oregano e mussarela)",
    "File de frango com creme de milho",
    "File de frango grelhado",
    "File de peixe a milanesa",
    "File de peixe assado ao molho pesto",
    "File mignon suino assado com molho madeira",
    "Fraldinha assada",
    "Frango a passarinho",
    "Frango cremoso",
    "Frango na panela",
    "Frango refogado ao molho",
    "Frango xadrez",
    "Fricasse de frango",
    "Fricasse de frango com batata palha",
    "Galinhada",
    "Hamburguer a pizzaiolo",
    "Isca de frango com requeijao",
    "Isca de lombo Shop Suey (pimentao, brocolis e cenoura)",
    "Iscas de carne com tomate e cebola",
    "Iscas de frango ao molho de queijo",
    "Iscas de frango com bacon e requeijao",
    "Iscas de frango com tomate e cebola",
    "Iscas de frango crocante",
    "Iscas de frango empanada",
    "Iscas de pernil a milanesa",
    "Iscas de pernil com shoyu e pimentoes",
    "Lagarto ao molho",
    "Linguica de pernil acebolada",
    "Linguica fininha frita",
    "Linguica recheada com vinagrete e queijo",
    "Linguica toscana acebolada",
    "Linguica toscana com vinagrete e requeijao",
    "Linguica toscana recheada com requeijao e vinagrete",
    "Lombo ao molho barbecue",
    "Lombo assado",
    "Lombo assado ao molho madeira",
    "Ovo frito",
    "Panquecas de frango ou carne",
    "Pernil acebolado com molho barbecue",
    "Pernil assado",
    "Pernil na panela",
    "Picadinho de frango com mostarda e legumes",
    "Ponta de peito ao molho",
    "Ponta de peito assada",
    "Ponta de peito assada ao molho",
    "Porpeta recheada com queijo",
    "Quibe assado recheado",
    "Rocambole de carne recheado",
    "Sobrecoxa de frango assada",
    "Sobrecoxa desossada recheada",
    "Steak de frango a parmegiana",
    "Surpresinha de frango recheada (com presunto e queijo)",
    "Tiras de carne com tomate e cebola",
    "Tirinhas de frango crocante"
  ],
  guarnicoes: [
    "Abobrinha ao molho branco",
    "Abobrinha com alho frito",
    "Abobrinha na manteiga com hortela",
    "Abobrinha no alho",
    "Abobrinha recheada",
    "Abobrinha refogada",
    "Abobrinha refogada com alho",
    "Acelga refogada",
    "Acelga refogada com shoyu",
    "Antepasto de berinjela",
    "Banana a milanesa",
    "Banana surpresa (banana enrolada com presunto e mussarela ao molho branco)",
    "Batata chips",
    "Batata com cenoura",
    "Batata com cenoura refogada",
    "Batata cozida e frita",
    "Batata cozida na manteiga com bacon",
    "Batata doce cozida",
    "Batata doce frita",
    "Batata frita",
    "Batata gratinada com bacon",
    "Batata palha",
    "Batata rustica (batata cozida, frita e temperada)",
    "Berinjela a milanesa",
    "Bolinho de arroz com espinafre",
    "Bolinho de arroz com legumes",
    "Brocolis na manteiga",
    "Cabotia refogada",
    "Cenoura com Brocolis",
    "Cenoura refogada",
    "Cenoura saute",
    "Chica doida (creme de milho com queijo e bacon)",
    "Chuchu com molho branco e ricota",
    "Chuchu com ricota",
    "Chuchu refogado",
    "Couve flor a milanesa",
    "Couve refogada",
    "Creme de milho",
    "Croquete de carne",
    "Escondidinho de salsicha",
    "Espaguete alho e oleo",
    "Espaguete ao molho de tomate",
    "Estrogonofe de berinjela",
    "Farofa da casa",
    "Farofa de banana",
    "Farofa de milho com legumes",
    "Farofa temperada com carne",
    "Fettuccine ao molho de calabresa",
    "Fettuccine com molho de calabresa e tomate",
    "Iscas de berinjela a milanesa",
    "Jilo frito",
    "Legumes a saute",
    "Macarrao alho e oleo",
    "Macarrao alho e oleo com bacon",
    "Macarrao ao molho branco com brocolis",
    "Macarrao ao molho de tomate",
    "Macarrao ao sugo",
    "Macarrao colorido alho e oleo",
    "Macarrao com molho branco e parmesao",
    "Macarrao espaguete ao molho de tomate",
    "Macarrao molho branco",
    "Macarrao yakissoba de legumes",
    "Mandioca cozida",
    "Mandioca frita",
    "Mix / Seleta de legumes",
    "Nhoque ao molho",
    "Ovo frito",
    "Polenta ao molho",
    "Polenta ao molho sugo",
    "Polenta com molho bolonhesa",
    "Pure de batata",
    "Pure de cabotia",
    "Repolho com escarola refogado",
    "Repolho refogado",
    "Repolho refogado com tomate",
    "Rolinho de berinjela com creme de ricota",
    "Salsicha em molho",
    "Tempura de legumes",
    "Torta de frango com requeijao",
    "Torta de legumes",
    "Vagem com cenoura"
  ]
};

// ==========================================================================
// COMPATIBILIDADE COM O CARDÁPIO DO DIA JÁ SALVO NO FIREBASE
// ==========================================================================
const LISTAS_ANTIGAS = {
  1: {
    carnes: [
      "Almondegas suinas ao molho barbecue",
      "Bife acebolado",
      "Bife bovino a milanesa (+ R$ 3,00)",
      "Bife bovino a parmegiana (+ R$ 4,00)",
      "Bife de pernil acebolado",
      "Bisteca suina acebolada",
      "Bolo de carne moida a parmegiana",
      "Calabresa acebolada",
      "Carne de panela com batata",
      "Carne moida com legumes",
      "Charuto de repolho",
      "Costela bovina na panela",
      "Costelinha assada com barbecue",
      "Costelinha suina assada",
      "Dobradinha",
      "Estrogonofe de carne",
      "Estrogonofe de frango",
      "Feijoada da Casa",
      "File de frango a milanesa",
      "File de frango a parmegiana",
      "File de frango acebolado",
      "File de frango com creme de milho",
      "File de frango grelhado",
      "File de peixe a milanesa",
      "Frango a passarinho",
      "Frango cremoso",
      "Frango refogado ao molho",
      "Frango xadrez",
      "Fricasse de frango com batata palha",
      "Iscas de frango com bacon e requeijao",
      "Iscas de frango crocante",
      "Linguica fininha frita",
      "Linguica recheada com vinagrete e queijo",
      "Linguica toscana acebolada",
      "Linguica toscana com vinagrete e requeijao",
      "Lombo assado",
      "Lombo assado ao molho madeira",
      "Panquecas de frango ou carne",
      "Pernil na panela",
      "Picadinho de frango com mostarda e legumes",
      "Ponta de peito assada ao molho",
      "Quibe assado recheado",
      "Sobrecoxa de frango assada",
      "Staek de frango a parmegiana",
      "Tiras de carne com tomate e cebola",
      "Tirinhas de frango crocante"
    ],
    guarnicoes: [
      "Abobrinha refogada com alho",
      "Abobrinha na manteiga com hortela",
      "Acelga refogada com shoyu",
      "Antepasto de berinjela",
      "Banana a milanesa",
      "Batata frita",
      "Batata doce frita",
      "Batata palha",
      "Batata com cenoura refogada",
      "Bolinho de arroz com espinafre",
      "Cabotia refogada",
      "Cenoura com Brocolis",
      "Cenoura refogada",
      "Chica doida (creme de milho com queijo e bacon)",
      "Chuchu com molho branco e ricota",
      "Chuchu refogado",
      "Couve refogada",
      "Espaguete ao molho de tomate",
      "Espaguete alho e oleo",
      "Farofa da casa",
      "Farofa de milho com legumes",
      "Fettuccine ao molho de calabresa",
      "Jilo frito",
      "Legumes a saute",
      "Macarrao colorido alho e oleo",
      "Macarrao com molho branco e parmesao",
      "Macarrao espaguete ao molho de tomate",
      "Macarrao yakissoba de legumes",
      "Mandioca frita",
      "Mix / Seleta de legumes",
      "Ovo frito",
      "Polenta ao molho",
      "Repolho refogado com tomate",
      "Tempura de legumes",
      "Torta de frango com requeijao"
    ]
  },
  2: {
    carnes: [
      "Alcatra ao molho madeira",
      "Almondegas ao molho",
      "Almondegas ao molho de tomate",
      "Almondegas suinas ao molho barbecue",
      "Bife acebolado (+ R$ 1,00)",
      "Bife bovino a milanesa (+ R$ 3,00)",
      "Bife bovino a parmegiana (+ R$ 4,00)",
      "Bife de contra file (+ R$ 7,00)",
      "Bife de pernil acebolado",
      "Bisteca suina acebolada",
      "Bolo de carne moida a parmegiana",
      "Calabresa a portuguesa (calabresa, cebola, palmito, milho e azeitona)",
      "Calabresa acebolada",
      "Carne ao molho",
      "Carne assada fatiada ao molho",
      "Carne de panela",
      "Carne de panela com batata",
      "Carne fatiada ao molho madeira",
      "Carne moida com azeitonas",
      "Carne moida com batata",
      "Carne moida com cenoura",
      "Carne moida com cenoura e azeitona",
      "Carne moida com cenouras",
      "Carne moida com legumes",
      "Carne moida com pimenta chapeu de padre",
      "Charuto de repolho",
      "Copa lombo assado",
      "Costela bovina na panela",
      "Costelinha assada com barbecue",
      "Costelinha suina assada",
      "Costelinha suina na panela",
      "Cupim assado ao molho",
      "Dobradinha",
      "Escondidinho de frango (com pure de batatas, frango desfiado e requeijao)",
      "Estrogonofe de carne",
      "Estrogonofe de frango",
      "Estrogonofe de frango com batata palha",
      "Feijoada da Casa",
      "File de frango a milanesa",
      "File de frango a parmegiana",
      "File de frango acebolado",
      "File de frango ao molho branco de palmito",
      "File de frango ao molho de queijo",
      "File de frango ao pizzaiolo (com tomate, oregano e mussarela)",
      "File de frango com creme de milho",
      "File de frango grelhado",
      "File de peixe a milanesa",
      "File de peixe assado ao molho pesto",
      "File mignon suino assado com molho madeira",
      "Fraldinha assada",
      "Frango a passarinho",
      "Frango cremoso",
      "Frango na panela",
      "Frango refogado ao molho",
      "Frango xadrez",
      "Fricasse de frango",
      "Fricasse de frango com batata palha",
      "Galinhada",
      "Hamburguer a pizzaiolo",
      "Isca de frango com requeijao",
      "Iscas de carne com tomate e cebola",
      "Iscas de frango ao molho de queijo",
      "Iscas de frango com bacon e requeijao",
      "Iscas de frango com tomate e cebola",
      "Iscas de frango crocante",
      "Iscas de frango empanada",
      "Iscas de pernil a milanesa",
      "Iscas de pernil com shoyu e pimentoes",
      "Lagarto ao molho",
      "Linguica de pernil acebolada",
      "Linguica fininha frita",
      "Linguica recheada com vinagrete e queijo",
      "Linguica toscana acebolada",
      "Linguica toscana com vinagrete e requeijao",
      "Linguica toscana recheada com requeijao e vinagrete",
      "Lombo ao molho barbecue",
      "Lombo assado",
      "Lombo assado ao molho madeira",
      "Ovo frito",
      "Panquecas de frango ou carne",
      "Pernil acebolado com molho barbecue",
      "Pernil assado",
      "Pernil na panela",
      "Picadinho de frango com mostarda e legumes",
      "Ponta de peito ao molho",
      "Ponta de peito assada",
      "Ponta de peito assada ao molho",
      "Porpeta recheada com queijo",
      "Quibe assado recheado",
      "Rocambole de carne recheado",
      "Sobrecoxa de frango assada",
      "Sobrecoxa desossada recheada",
      "Steak de frango a parmegiana",
      "Surpresinha de frango recheada (com presunto e queijo)",
      "Tiras de carne com tomate e cebola",
      "Tirinhas de frango crocante"
    ],
    guarnicoes: [
      "Abobrinha com alho frito",
      "Abobrinha na manteiga com hortela",
      "Abobrinha no alho",
      "Abobrinha recheada",
      "Abobrinha refogada",
      "Abobrinha refogada com alho",
      "Acelga refogada",
      "Acelga refogada com shoyu",
      "Antepasto de berinjela",
      "Banana a milanesa",
      "Banana surpresa (banana enrolada com presunto e mussarela ao molho branco)",
      "Batata chips",
      "Batata com cenoura",
      "Batata com cenoura refogada",
      "Batata cozida e frita",
      "Batata cozida na manteiga com bacon",
      "Batata doce cozida",
      "Batata doce frita",
      "Batata frita",
      "Batata gratinada com bacon",
      "Batata palha",
      "Batata rustica (batata cozida, frita e temperada)",
      "Berinjela a milanesa",
      "Bolinho de arroz com espinafre",
      "Bolinho de arroz com legumes",
      "Brocolis na manteiga",
      "Cabotia refogada",
      "Cenoura com Brocolis",
      "Cenoura refogada",
      "Cenoura saute",
      "Chica doida (creme de milho com queijo e bacon)",
      "Chuchu com molho branco e ricota",
      "Chuchu com ricota",
      "Chuchu refogado",
      "Couve flor a milanesa",
      "Couve refogada",
      "Creme de milho",
      "Croquete de carne",
      "Escondidinho de salsicha",
      "Espaguete alho e oleo",
      "Espaguete ao molho de tomate",
      "Estrogonofe de berinjela",
      "Farofa da casa",
      "Farofa de banana",
      "Farofa de milho com legumes",
      "Farofa temperada com carne",
      "Fettuccine ao molho de calabresa",
      "Fettuccine com molho de calabresa e tomate",
      "Iscas de berinjela a milanesa",
      "Jilo frito",
      "Legumes a saute",
      "Macarrao alho e oleo",
      "Macarrao alho e oleo com bacon",
      "Macarrao ao molho branco com brocolis",
      "Macarrao ao molho de tomate",
      "Macarrao ao sugo",
      "Macarrao colorido alho e oleo",
      "Macarrao com molho branco e parmesao",
      "Macarrao espaguete ao molho de tomate",
      "Macarrao molho branco",
      "Macarrao yakissoba de legumes",
      "Mandioca cozida",
      "Mandioca frita",
      "Mix / Seleta de legumes",
      "Nhoque ao molho",
      "Ovo frito",
      "Polenta ao molho",
      "Polenta ao molho sugo",
      "Polenta com molho bolonhesa",
      "Pure de batata",
      "Pure de cabotia",
      "Repolho com escarola refogado",
      "Repolho refogado",
      "Repolho refogado com tomate",
      "Rolinho de berinjela com creme de ricota",
      "Salsicha em molho",
      "Tempura de legumes",
      "Torta de frango com requeijao",
      "Torta de legumes",
      "Vagem com cenoura"
    ]
  },
  3: {
    carnes: [
      "Alcatra ao molho madeira",
      "Almondegas ao molho",
      "Almondegas ao molho de tomate",
      "Almondegas suinas ao molho barbecue",
      "Bife acebolado (+ R$ 1,00)",
      "Bife bovino a milanesa (+ R$ 3,00)",
      "Bife bovino a parmegiana (+ R$ 4,00)",
      "Bife de contra file (+ R$ 7,00)",
      "Bife de pernil acebolado",
      "Bisteca suina acebolada",
      "Bolo de carne moida a parmegiana",
      "Calabresa a portuguesa (calabresa, cebola, palmito, milho e azeitona)",
      "Calabresa acebolada",
      "Carne ao molho",
      "Carne assada fatiada ao molho",
      "Carne de panela",
      "Carne de panela com batata",
      "Carne fatiada ao molho madeira",
      "Carne moida com azeitonas",
      "Carne moida com batata",
      "Carne moida com cenoura",
      "Carne moida com cenoura e azeitona",
      "Carne moida com cenouras",
      "Carne moida com legumes",
      "Carne moida com pimenta chapeu de padre",
      "Charuto de repolho",
      "Copa lombo assado",
      "Costela bovina na panela",
      "Costelinha assada com barbecue",
      "Costelinha suina assada",
      "Costelinha suina na panela",
      "Cupim assado ao molho",
      "Dobradinha",
      "Escondidinho de frango (com pure de batatas, frango desfiado e requeijao)",
      "Estrogonofe de carne",
      "Estrogonofe de frango",
      "Estrogonofe de frango com batata palha",
      "Feijoada da Casa",
      "File de frango a milanesa",
      "File de frango a parmegiana",
      "File de frango acebolado",
      "File de frango ao molho branco de palmito",
      "File de frango ao molho de queijo",
      "File de frango ao pizzaiolo (com tomate, oregano e mussarela)",
      "File de frango com creme de milho",
      "File de frango grelhado",
      "File de peixe a milanesa",
      "File de peixe assado ao molho pesto",
      "File mignon suino assado com molho madeira",
      "Fraldinha assada",
      "Frango a passarinho",
      "Frango cremoso",
      "Frango na panela",
      "Frango refogado ao molho",
      "Frango xadrez",
      "Fricasse de frango",
      "Fricasse de frango com batata palha",
      "Galinhada",
      "Hamburguer a pizzaiolo",
      "Isca de frango com requeijao",
      "Iscas de carne com tomate e cebola",
      "Iscas de frango ao molho de queijo",
      "Iscas de frango com bacon e requeijao",
      "Iscas de frango com tomate e cebola",
      "Iscas de frango crocante",
      "Iscas de frango empanada",
      "Iscas de pernil a milanesa",
      "Iscas de pernil com shoyu e pimentoes",
      "Lagarto ao molho",
      "Linguica de pernil acebolada",
      "Linguica fininha frita",
      "Linguica recheada com vinagrete e queijo",
      "Linguica toscana acebolada",
      "Linguica toscana com vinagrete e requeijao",
      "Linguica toscana recheada com requeijao e vinagrete",
      "Lombo ao molho barbecue",
      "Lombo assado",
      "Lombo assado ao molho madeira",
      "Ovo frito",
      "Panquecas de frango ou carne",
      "Pernil acebolado com molho barbecue",
      "Pernil assado",
      "Pernil na panela",
      "Picadinho de frango com mostarda e legumes",
      "Ponta de peito ao molho",
      "Ponta de peito assada",
      "Ponta de peito assada ao molho",
      "Porpeta recheada com queijo",
      "Quibe assado recheado",
      "Rocambole de carne recheado",
      "Sobrecoxa de frango assada",
      "Sobrecoxa desossada recheada",
      "Steak de frango a parmegiana",
      "Surpresinha de frango recheada (com presunto e queijo)",
      "Tiras de carne com tomate e cebola",
      "Tirinhas de frango crocante"
    ],
    guarnicoes: [
      "Abobrinha ao molho branco",
      "Abobrinha com alho frito",
      "Abobrinha na manteiga com hortela",
      "Abobrinha no alho",
      "Abobrinha recheada",
      "Abobrinha refogada",
      "Abobrinha refogada com alho",
      "Acelga refogada",
      "Acelga refogada com shoyu",
      "Antepasto de berinjela",
      "Banana a milanesa",
      "Banana surpresa (banana enrolada com presunto e mussarela ao molho branco)",
      "Batata chips",
      "Batata com cenoura",
      "Batata com cenoura refogada",
      "Batata cozida e frita",
      "Batata cozida na manteiga com bacon",
      "Batata doce cozida",
      "Batata doce frita",
      "Batata frita",
      "Batata gratinada com bacon",
      "Batata palha",
      "Batata rustica (batata cozida, frita e temperada)",
      "Berinjela a milanesa",
      "Bolinho de arroz com espinafre",
      "Bolinho de arroz com legumes",
      "Brocolis na manteiga",
      "Cabotia refogada",
      "Cenoura com Brocolis",
      "Cenoura refogada",
      "Cenoura saute",
      "Chica doida (creme de milho com queijo e bacon)",
      "Chuchu com molho branco e ricota",
      "Chuchu com ricota",
      "Chuchu refogado",
      "Couve flor a milanesa",
      "Couve refogada",
      "Creme de milho",
      "Croquete de carne",
      "Escondidinho de salsicha",
      "Espaguete alho e oleo",
      "Espaguete ao molho de tomate",
      "Estrogonofe de berinjela",
      "Farofa da casa",
      "Farofa de banana",
      "Farofa de milho com legumes",
      "Farofa temperada com carne",
      "Fettuccine ao molho de calabresa",
      "Fettuccine com molho de calabresa e tomate",
      "Iscas de berinjela a milanesa",
      "Jilo frito",
      "Legumes a saute",
      "Macarrao alho e oleo",
      "Macarrao alho e oleo com bacon",
      "Macarrao ao molho branco com brocolis",
      "Macarrao ao molho de tomate",
      "Macarrao ao sugo",
      "Macarrao colorido alho e oleo",
      "Macarrao com molho branco e parmesao",
      "Macarrao espaguete ao molho de tomate",
      "Macarrao molho branco",
      "Macarrao yakissoba de legumes",
      "Mandioca cozida",
      "Mandioca frita",
      "Mix / Seleta de legumes",
      "Nhoque ao molho",
      "Ovo frito",
      "Polenta ao molho",
      "Polenta ao molho sugo",
      "Polenta com molho bolonhesa",
      "Pure de batata",
      "Pure de cabotia",
      "Repolho com escarola refogado",
      "Repolho refogado",
      "Repolho refogado com tomate",
      "Rolinho de berinjela com creme de ricota",
      "Salsicha em molho",
      "Tempura de legumes",
      "Torta de frango com requeijao",
      "Torta de legumes",
      "Vagem com cenoura"
    ]
  }
};
const NOMES_RENOMEADOS = {"Staek de frango a parmegiana": "Steak de frango a parmegiana", "Bife acebolado": "Bife acebolado (+ R$ 1,00)"};
const VERSAO_LISTAS = 4;

function migrarIndicesCardapio(dados) {
  if (!dados) return dados;
  const versao = dados.versaoLista || 1;
  if (versao >= VERSAO_LISTAS || !LISTAS_ANTIGAS[versao]) return dados;
  const copia = { ...dados };
  [["carnes", "carnesAtivas"], ["guarnicoes", "guarnicoesAtivas"]].forEach(([lista, campo]) => {
    copia[campo] = (dados[campo] || [])
      .map((idx) => {
        const nomeAntigo = LISTAS_ANTIGAS[versao][lista][idx];
        const nomeNovo = versao === 1 ? (NOMES_RENOMEADOS[nomeAntigo] || nomeAntigo) : nomeAntigo;
        return BANCO_OPCOES[lista].indexOf(nomeNovo);
      })
      .filter((idx) => idx >= 0);
  });
  copia.versaoLista = VERSAO_LISTAS;
  return copia;
}

// MARMITAS E CAMINHO DAS FOTOS DA PASTA img/
// FEIJOADA (seção própria): tamanhos e preços. Para mudar um preço, edite aqui.
const PRECOS_FEIJOADA = [
  { nome: "Mini", ml: 500, chave: "feijoadaMini", precoPadrao: 25.00, get preco() { return precoDe(this.chave); } },
  { nome: "Média", ml: 750, chave: "feijoadaMedia", precoPadrao: 29.00, get preco() { return precoDe(this.chave); } },
  { nome: "Grande", ml: 1000, chave: "feijoadaGrande", precoPadrao: 33.00, get preco() { return precoDe(this.chave); } }
];

function nomeFeijoada(f) {
  return `Feijoada ${f.nome} (${f.ml}ml)`;
}

const MARMITAS_TIPOS = [
  { id: 1, nome: "Marmita Mini (3 divisoes)", tamanho: "500ml", precoPadrao: 21.00, get preco() { return precoDe("marmita1"); }, maxCarnes: 1, maxGuarnicoes: 1, img: "img/mini.png", fallbackImg: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=400" },
  { id: 2, nome: "Marmitex Medio", tamanho: "Redondo 750ml", precoPadrao: 25.00, get preco() { return precoDe("marmita2"); }, maxCarnes: 1, maxGuarnicoes: 2, img: "img/medio.png", fallbackImg: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400" },
  { id: 3, nome: "Marmitex Grande", tamanho: "Redondo 1000ml", precoPadrao: 30.00, get preco() { return precoDe("marmita3"); }, maxCarnes: 2, maxGuarnicoes: 2, img: "img/grande.png", fallbackImg: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400" },
  { id: 4, nome: "Marmita Executiva (3 divisoes)", tamanho: "1100ml", precoPadrao: 36.00, get preco() { return precoDe("marmita4"); }, maxCarnes: 2, maxGuarnicoes: 2, img: "img/executiva.png", fallbackImg: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400" }
];

// ESTADO PADRÃO DO CARDÁPIO ATIVO
const CARDAPIO_DEFAULT = {
  statusLoja: "Aberto",
  feijoadaAtiva: false,
  kitFeijoadaAtivo: false,
  fitAtiva: true,
  fitDesc: "Frango Grelhado + Arroz Integral + Seleta de Legumes a Saute",
  comboPanquecaAtivo: true,
  comboCharutoAtivo: true,
  sugestaoAtiva: true,
  especialAtivo: true,
  saladaAtiva: true,
  saladaDiaDesc: "Alface, Tomate e Maionese de Batata",
  sugestaoChef: "Especial de Panqueca (Carne, Frango ou Mista)",
  sugestaoImg: "img/sugestao.png",
  especialNome: "Contra File a Parmegiana",
  especialDia: "2 Bifes Contra File a Parmegiana (sem gordura) + Arroz Branco + Batata Frita",
  especialImg: "img/contra-file-parmegiana.png",
  especialPreco: PRECO_ESPECIAL_PADRAO,
  feijoesEspeciaisAtivos: [0, 1],
  basesAtivas: [0, 1],
  carnesAtivas: [1, 11, 17],
  guarnicoesAtivas: [5, 13, 16]
};

let cardapioDia = migrarIndicesCardapio({ ...CARDAPIO_DEFAULT });

// ---- nomes de itens (extras criados pelo dono e ajustes de nome/valor) ----
function chaveNomeExtra(texto) {
  return String(texto || "")
    .replace(/\(\s*\+\s*R\$[^)]*\)/g, "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function nomeExibicaoExtra(item) {
  const preco = Number(item.preco) || 0;
  return preco > 0 ? `${item.nome} (+ R$ ${preco.toFixed(2).replace(".", ",")})` : item.nome;
}

function listaExtras(tipo, fonte) {
  const origem = fonte || cardapioDia.extras || {};
  return Object.entries(origem[tipo] || {})
    .map(([id, v]) => ({ id, nome: String((v && v.nome) || ""), preco: Number(v && v.preco) || 0, ativo: !v || v.ativo !== false }))
    .filter((x) => x.nome)
    .sort((a, b) => a.nome.localeCompare(b.nome, "pt-BR"));
}

function chaveAjuste(nomeOriginal) {
  return chaveNomeExtra(nomeOriginal).replace(/ /g, "_");
}

function textoComPreco(nome, preco) {
  return preco > 0 ? `${nome} (+ R$ ${preco.toFixed(2).replace(".", ",")})` : nome;
}

function itemBase(tipo, nomeOriginal, fonte) {
  const m = String(nomeOriginal).match(/\(\s*\+\s*R\$\s*([\d.,]+)\s*\)/);
  const precoOriginal = m ? (lerValorEmReais(m[1]) || 0) : 0;
  const nomeSemPreco = String(nomeOriginal).replace(/\s*\(\s*\+\s*R\$[^)]*\)/g, "").trim();
  const ajustes = fonte || cardapioDia.ajustes || {};
  const aj = (ajustes[tipo] || {})[chaveAjuste(nomeOriginal)];
  const nome = aj && aj.nome ? aj.nome : nomeSemPreco;
  const preco = tipo === "carnes" ? (aj && aj.preco !== undefined && aj.preco !== null ? (Number(aj.preco) || 0) : precoOriginal) : 0;
  return { nome, preco, editado: !!aj, original: nomeOriginal, exibicao: textoComPreco(nome, preco) };
}

// ---- bebidas esgotadas ----
function bebidaEsgotada(b) {
  return !!(cardapioDia.bebidasEsgotadas && cardapioDia.bebidasEsgotadas["b" + b.id]);
}

function achaBebidaPorNome(nome) {
  for (const grupo of BANCO_BEBIDAS_CATEGORIZADO) {
    const achada = grupo.itens.find((b) => b.nome === nome);
    if (achada) return achada;
  }
  return null;
}

// ==========================================================================
// PREÇOS EDITÁVEIS PELO DONO (aba "Preços" do painel)
// Cada item tem uma chave. O ajuste do dono fica em cardapioDia.precos[chave];
// sem ajuste vale o preço padrão abaixo.
// ==========================================================================
const PRECOS_EDITAVEIS = [
  { grupo: "Marmitas", chave: "marmita1", nome: "Marmita Mini (500ml)", padrao: 21.00 },
  { grupo: "Marmitas", chave: "marmita2", nome: "Marmitex Médio (750ml)", padrao: 25.00 },
  { grupo: "Marmitas", chave: "marmita3", nome: "Marmitex Grande (1000ml)", padrao: 30.00 },
  { grupo: "Marmitas", chave: "marmita4", nome: "Marmita Executiva (1100ml)", padrao: 36.00 },
  { grupo: "Feijoada", chave: "feijoadaMini", nome: "Feijoada Mini (500ml)", padrao: 25.00 },
  { grupo: "Feijoada", chave: "feijoadaMedia", nome: "Feijoada Média (750ml)", padrao: 29.00 },
  { grupo: "Feijoada", chave: "feijoadaGrande", nome: "Feijoada Grande (1000ml)", padrao: 33.00 },
  { grupo: "Kit Feijoada", chave: "kitMedio", nome: "Kit Feijoada Médio (750ml)", padrao: 89.00 },
  { grupo: "Kit Feijoada", chave: "kitGrande", nome: "Kit Feijoada Grande (1000ml)", padrao: 99.00 },
  { grupo: "Combos e Fit", chave: "fit", nome: "Marmitinha Fit", padrao: 17.50 },
  { grupo: "Combos e Fit", chave: "comboPanqueca", nome: "Combo de Panquecas (4 unidades)", padrao: 30.00 },
  { grupo: "Combos e Fit", chave: "comboCharuto", nome: "Combo de Charuto (4 unidades)", padrao: 30.00 },
  { grupo: "Adicionais da marmita", chave: "adicionalOvo", nome: "Ovo frito (adicional)", padrao: 3.00 },
  { grupo: "Adicionais da marmita", chave: "adicionalFarofa", nome: "Farofa da casa (adicional)", padrao: 3.00 },
  { grupo: "Adicionais da marmita", chave: "adicionalBatata", nome: "Batata frita (adicional)", padrao: 3.00 },
  { grupo: "Adicionais da marmita", chave: "feijaoPote", nome: "Feijão separado em pote 145ml (adicional)", padrao: 3.00 },
  { grupo: "Adicionais da marmita", chave: "saladaPequena", nome: "Salada pequena (adicional)", padrao: 1.00 },
  { grupo: "Adicionais da marmita", chave: "saladaMedia", nome: "Salada média (adicional)", padrao: 4.00 }
];

function precoPadraoDe(chave) {
  const it = PRECOS_EDITAVEIS.find((p) => p.chave === chave);
  return it ? it.padrao : 0;
}

function precoDe(chave) {
  const p = Number((cardapioDia.precos || {})[chave]);
  return p > 0 ? p : precoPadraoDe(chave);
}

// ==========================================================================
// HORÁRIO DE FUNCIONAMENTO AUTOMÁTICO
// statusLoja: "Aberto" (sempre aberta), "Fechado" (sempre fechada) ou
// "Automatico" (abre e fecha sozinha pelo horário e pelos dias configurados).
// ==========================================================================
const HORARIO_PADRAO = { abre: "08:00", fecha: "13:45", dias: [1, 2, 3, 4, 5, 6] };
const NOMES_DIAS_CURTOS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

function horarioValido(s) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(String(s || ""));
}

function minutosDoHorario(s) {
  const [h, m] = String(s).split(":").map(Number);
  return h * 60 + m;
}

function horarioDaLoja() {
  const dias = Array.isArray(cardapioDia.diasAbertos)
    ? cardapioDia.diasAbertos.map(Number).filter((d) => d >= 0 && d <= 6)
    : HORARIO_PADRAO.dias;
  return {
    abre: horarioValido(cardapioDia.horarioAbre) ? cardapioDia.horarioAbre : HORARIO_PADRAO.abre,
    fecha: horarioValido(cardapioDia.horarioFecha) ? cardapioDia.horarioFecha : HORARIO_PADRAO.fecha,
    dias: dias
  };
}

// dia da semana (0 = domingo) e minutos desde 00:00, no horário de Brasília
function agoraSaoPaulo() {
  const base = agoraCorrigido();
  try {
    const partes = new Intl.DateTimeFormat("en-US", { timeZone: "America/Sao_Paulo", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(base);
    const pega = (t) => (partes.find((p) => p.type === t) || {}).value;
    const dia = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(pega("weekday"));
    const h = parseInt(pega("hour"), 10);
    const m = parseInt(pega("minute"), 10);
    if (dia >= 0 && isFinite(h) && isFinite(m)) return { dia: dia, minutos: h * 60 + m };
  } catch (e) { /* cai no relógio do aparelho */ }
  return { dia: base.getDay(), minutos: base.getHours() * 60 + base.getMinutes() };
}

function lojaAbertaAgora() {
  const s = cardapioDia.statusLoja;
  if (s === "Aberto") return true;
  if (s !== "Automatico") return false;
  const h = horarioDaLoja();
  const agora = agoraSaoPaulo();
  if (!h.dias.includes(agora.dia)) return false;
  return agora.minutos >= minutosDoHorario(h.abre) && agora.minutos < minutosDoHorario(h.fecha);
}

function textoDiasAbertos(dias) {
  const d = Array.from(new Set(dias)).sort((a, b) => a - b);
  const chave = d.join(",");
  if (chave === "0,1,2,3,4,5,6") return "Todos os dias";
  if (chave === "1,2,3,4,5,6") return "Segunda a Sábado";
  if (chave === "1,2,3,4,5") return "Segunda a Sexta";
  if (!d.length) return "Sem dias definidos";
  return d.map((x) => NOMES_DIAS_CURTOS[x]).join(", ");
}

// PREÇO DA SUGESTÃO DO CHEF (o dono pode mudar pelo painel)
const PRECO_SUGESTAO_PADRAO = 25.00;
function precoDaSugestaoDoDia() {
  const p = Number(cardapioDia.sugestaoPreco);
  return p > 0 ? p : PRECO_SUGESTAO_PADRAO;
}

// PREÇO DE CADA BEBIDA (o dono pode mudar pelo painel; sem ajuste vale o preço da lista)
function precoDaBebida(b) {
  const p = Number((cardapioDia.precosBebidas || {})["b" + b.id]);
  return p > 0 ? p : b.preco;
}

// PREÇO DO ESPECIAL DO DIA
function precoDoEspecialDoDia() {
  const p = Number(cardapioDia.especialPreco);
  return p > 0 ? p : PRECO_ESPECIAL_PADRAO;
}

function precoParaCampo(valor) {
  return Number(valor).toFixed(2).replace(".", ",");
}

// ---- fotos dos pratos cadastrados pelo dono ----
const cacheFotosCatalogo = {};
function idPratoValido(id) {
  return typeof id === "string" && /^[-\w]{1,60}$/.test(id);
}

// Mostra na tela do cliente a foto de um prato cadastrado pelo dono
function mostrarFotoDoCatalogo(imgId, fotoId, fallback) {
  const img = document.getElementById(imgId);
  if (!img || !idPratoValido(fotoId)) return;
  img.dataset.fotoId = fotoId;
  if (cacheFotosCatalogo[fotoId]) {
    if (img.src !== cacheFotosCatalogo[fotoId]) img.src = cacheFotosCatalogo[fotoId];
    return;
  }
  if (fallback) img.src = fallback;
  database.ref("fotosPratos/" + fotoId).once("value").then((snap) => {
    const foto = snap.val();
    if (typeof foto === "string" && foto.indexOf("data:image/") === 0) {
      cacheFotosCatalogo[fotoId] = foto;
      if (img.dataset.fotoId === fotoId) img.src = foto;
    }
  }).catch(() => {});
}

// ---- relógio, datas e formatação ----
let offsetRelogioServidor = 0;
database.ref(".info/serverTimeOffset").on("value", (s) => {
  offsetRelogioServidor = Number(s.val()) || 0;
});

function agoraCorrigido() {
  return new Date(Date.now() + offsetRelogioServidor);
}

function dataLocalISO(d) {
  const ano = d.getFullYear();
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

function esc(texto) {
  return String(texto ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function formatarReais(valor) {
  return `R$ ${(Number(valor) || 0).toFixed(2).replace(".", ",")}`;
}

function lerValorEmReais(texto) {
  const m = String(texto || "").match(/\d[\d.,]*/);
  if (!m) return null;
  let s = m[0].replace(/[.,]+$/, "");
  if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
  else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, "");
  const v = parseFloat(s);
  return isFinite(v) ? v : null;
}