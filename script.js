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
  chavePix: "21.878.140/0001-37 (CNPJ)",
  senhaAdmin: "1234"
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
  { nome: "Mini", ml: 500, preco: 25.00 },
  { nome: "Média", ml: 750, preco: 29.00 },
  { nome: "Grande", ml: 1000, preco: 33.00 }
];

function nomeFeijoada(f) {
  return `Feijoada ${f.nome} (${f.ml}ml)`;
}

const MARMITAS_TIPOS = [
  { id: 1, nome: "Marmita Mini (3 divisoes)", tamanho: "500ml", preco: 21.00, maxCarnes: 1, maxGuarnicoes: 1, img: "img/mini.png", fallbackImg: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?w=400" },
  { id: 2, nome: "Marmitex Medio", tamanho: "Redondo 750ml", preco: 25.00, maxCarnes: 1, maxGuarnicoes: 2, img: "img/medio.png", fallbackImg: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400" },
  { id: 3, nome: "Marmitex Grande", tamanho: "Redondo 1000ml", preco: 30.00, maxCarnes: 2, maxGuarnicoes: 2, img: "img/grande.png", fallbackImg: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400" },
  { id: 4, nome: "Marmita Executiva (3 divisoes)", tamanho: "1100ml", preco: 36.00, maxCarnes: 2, maxGuarnicoes: 2, img: "img/executiva.png", fallbackImg: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400" }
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
let carrinho = [];
let marmitaEmSelecao = null;
let panquecaItemTemp = null;
let todosPedidosCache = {};

document.addEventListener("DOMContentLoaded", () => {
  carregarDados();
  renderizarMarmitasCards();
  renderizarBebidas();
  atualizarInterface();
  configurarOpcaoPagamentoConta();
  configurarBuscaCep();
  carregarDadosClienteSalvos();

  ["cliente-cep", "cliente-rua", "cliente-numero", "cliente-bairro-nome"].forEach((id) => {
    const campo = document.getElementById(id);
    if (campo) campo.addEventListener("input", agendarCalculoTaxa);
  });
  agendarCalculoTaxa();
  
  document.getElementById("btn-admin").addEventListener("click", abrirAdmin);
  
  const selectEntrega = document.getElementById("cliente-bairro");
  if (selectEntrega) {
    selectEntrega.addEventListener("change", alternarExibicaoEndereco);
  }
});

// ESCUTA EM TEMPO REAL NO FIREBASE
function carregarDados() {
  database.ref("cardapioDia").on("value", (snapshot) => {
    const dadosNuvem = snapshot.val();
    if (dadosNuvem) {
      cardapioDia = migrarIndicesCardapio(dadosNuvem);
      atualizarInterface();
    } else {
      cardapioDia = migrarIndicesCardapio({ ...CARDAPIO_DEFAULT });
      database.ref("cardapioDia").set(cardapioDia);
    }
  });
}

function configurarBuscaCep() {
  const inputCep = document.getElementById("cliente-cep");
  if (inputCep) {
    inputCep.addEventListener("blur", buscarEnderecoPorCep);
    inputCep.addEventListener("input", (e) => {
      const valorLimpo = e.target.value.replace(/\D/g, "");
      if (valorLimpo.length === 8) {
        buscarEnderecoPorCep();
      }
    });
  }
}

function buscarEnderecoPorCep() {
  const inputCep = document.getElementById("cliente-cep");
  const inputRua = document.getElementById("cliente-rua");
  const inputBairro = document.getElementById("cliente-bairro-nome");
  const inputNumero = document.getElementById("cliente-numero");
  
  if (!inputCep || !inputRua) return;

  const cepLimpo = inputCep.value.replace(/\D/g, "");

  if (cepLimpo.length === 8) {
    inputRua.value = "Buscando rua...";
    if (inputBairro) inputBairro.value = "Buscando bairro...";

    fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`)
      .then(resposta => resposta.json())
      .then(dados => {
        if (!dados.erro) {
          inputRua.value = dados.logradouro || "";
          if (inputBairro) inputBairro.value = dados.bairro || "";
          if (inputNumero) inputNumero.focus();
          cidadeUfCep = { cidade: dados.localidade || "", uf: dados.uf || "" };
        } else {
          alert("CEP não encontrado. Digite os dados do endereço manualmente.");
          inputRua.value = "";
          if (inputBairro) inputBairro.value = "";
          cidadeUfCep = { cidade: "", uf: "" };
        }
        agendarCalculoTaxa();
      })
      .catch(() => {
        inputRua.value = "";
        if (inputBairro) inputBairro.value = "";
        agendarCalculoTaxa();
      });
  }
}

function salvarDadosCliente(nome, cep, rua, numero, complemento, bairro, cidade, uf) {
  const dadosCliente = { nome, cep, rua, numero, complemento, bairro, cidade: cidade || "", uf: uf || "" };
  localStorage.setItem("castello_dados_cliente", JSON.stringify(dadosCliente));
}

function carregarDadosClienteSalvos() {
  const dadosSalvos = localStorage.getItem("castello_dados_cliente");
  if (dadosSalvos) {
    try {
      const cliente = JSON.parse(dadosSalvos);
      if (cliente.nome) document.getElementById("cliente-nome").value = cliente.nome;
      if (cliente.cep) document.getElementById("cliente-cep").value = cliente.cep;
      if (cliente.rua) document.getElementById("cliente-rua").value = cliente.rua;
      if (cliente.numero) document.getElementById("cliente-numero").value = cliente.numero;
      if (cliente.complemento) document.getElementById("cliente-complemento").value = cliente.complemento;
      if (cliente.bairro) document.getElementById("cliente-bairro-nome").value = cliente.bairro;
      cidadeUfCep = { cidade: cliente.cidade || "", uf: cliente.uf || "" };
    } catch (e) {
      console.log("Erro ao carregar dados salvos:", e);
    }
  }
}

function configurarOpcaoPagamentoConta() {
  const selectPag = document.getElementById("cliente-pagamento");
  if (selectPag) {
    let jaExiste = Array.from(selectPag.options).some(opt => opt.value === "Marcar na Conta");
    if (!jaExiste) {
      const optConta = document.createElement("option");
      optConta.value = "Marcar na Conta";
      optConta.innerText = "Marcar na Conta (Caderneta)";
      selectPag.appendChild(optConta);
    }

    selectPag.onchange = function() {
      trocarPagamento();
    };
  }
}

function alternarExibicaoEndereco() {
  const selectEntrega = document.getElementById("cliente-bairro");
  const boxCampos = document.getElementById("box-campos-endereco");

  if (!selectEntrega || !boxCampos) return;

  const camposInput = boxCampos.querySelectorAll("input");

  if (selectEntrega.value === "Retirada") {
    boxCampos.style.display = "none";
    camposInput.forEach(i => i.removeAttribute("required"));
  } else {
    boxCampos.style.display = "block";
    camposInput.forEach(i => {
      if (i.id !== "cliente-complemento") {
        i.setAttribute("required", "required");
      }
    });
  }
  atualizarTotais();
  agendarCalculoTaxa();
}

function atualizarInterface() {
  renderizarBebidas();
  const sugestaoTexto = cardapioDia.sugestaoChef || CARDAPIO_DEFAULT.sugestaoChef;
  document.getElementById("desc-sugestao").innerText = sugestaoTexto;
  document.getElementById("desc-especial").innerText = (cardapioDia.especialNome ? cardapioDia.especialNome + (cardapioDia.especialDia ? ": " + cardapioDia.especialDia : "") : CARDAPIO_DEFAULT.especialDia);
  
  const fotoSugestao = FOTOS_SUGESTOES[cardapioDia.sugestaoChef] || cardapioDia.sugestaoImg;
  if (cardapioDia.sugestaoFotoId) {
    mostrarFotoDoCatalogo("img-sugestao", cardapioDia.sugestaoFotoId, fotoSugestao);
  } else if (fotoSugestao) {
    document.getElementById("img-sugestao").src = fotoSugestao;
  }
  if (cardapioDia.especialFotoId) {
    mostrarFotoDoCatalogo("img-especial", cardapioDia.especialFotoId, cardapioDia.especialImg);
  } else if (cardapioDia.especialImg) {
    document.getElementById("img-especial").src = cardapioDia.especialImg;
  }

  const cardSugestao = document.getElementById("desc-sugestao")?.closest('.card');
  if (cardSugestao) {
    if (cardapioDia.sugestaoAtiva !== false) {
      cardSugestao.style.display = "block";
      const btnSugestao = cardSugestao.querySelector('.btn-add');
      if (btnSugestao) {
        // Sem montar JavaScript dentro do HTML: o texto pode ter aspas (nome de prato cadastrado pelo dono)
        btnSugestao.removeAttribute("onclick");
        btnSugestao.onclick = function () {
          if (sugestaoTexto.toLowerCase().includes("panqueca")) {
            abrirModalPanqueca(sugestaoTexto, 25.00);
          } else {
            adicionarDireto(sugestaoTexto, 25.00);
          }
        };
      }
    } else {
      cardSugestao.style.display = "none";
    }
  }

  const cardEspecial = document.getElementById("desc-especial")?.closest('.card');
  if (cardEspecial) {
    if (cardapioDia.especialAtivo !== false) {
      cardEspecial.style.display = "block";
      const precoEspecial = precoDoEspecialDoDia();
      const tagPreco = cardEspecial.querySelector('.preco-tag');
      if (tagPreco) tagPreco.innerText = formatarReais(precoEspecial);
      const btnEspecial = cardEspecial.querySelector('.btn-add');
      if (btnEspecial) {
        btnEspecial.setAttribute("onclick", `adicionarDireto(document.getElementById('desc-especial').innerText, ${precoEspecial.toFixed(2)})`);
        btnEspecial.innerText = `+ Adicionar Especial (${formatarReais(precoEspecial)})`;
      }
    } else {
      cardEspecial.style.display = "none";
    }
  }

  let boxFit = document.getElementById("card-fit-destaque");
  if (cardapioDia.fitAtiva !== false) {
    if (!boxFit) {
      const parent = document.getElementById("desc-sugestao") ? document.getElementById("desc-sugestao").closest(".card") : null;
      if (parent) {
        boxFit = document.createElement("div");
        boxFit.id = "card-fit-destaque";
        boxFit.className = "card";
        boxFit.style.marginTop = "15px";
        boxFit.style.borderLeft = "5px solid #28a745";
        parent.parentNode.insertBefore(boxFit, parent.nextSibling);
      }
    }

    if (boxFit) {
      boxFit.style.display = "block";
      boxFit.innerHTML = `
        <img src="img/fit.png" onerror="this.style.display='none'" alt="Marmitinha Fit" class="foto-prato">
        <div class="card-body">
          <div style="display:flex; justify-content:space-between; align-items:flex-start;">
            <div>
              <span class="badge" style="background:#28a745; color:white; padding:3px 8px; border-radius:4px; font-size:0.75rem;">🥗 OPÇÃO FIT DO DIA</span>
              <h3 style="margin-top:5px; color:#28a745;">Marmitinha Fit</h3>
              <p class="descricao-prato" style="margin-top:5px;">${cardapioDia.fitDesc || "Cardapio Fit Especial"}</p>
            </div>
            <p class="preco-tag" style="color:#28a745; font-size:1.1rem; font-weight:bold;">R$ 17,50</p>
          </div>
          <button onclick="adicionarDireto('Marmitinha Fit: ' + '${cardapioDia.fitDesc || "Marmita Fit do Dia"}', 17.50)" class="btn-add" style="background:#28a745; width:100%; margin-top:10px;">+ Pedir Marmitinha Fit (R$ 17,50)</button>
        </div>
      `;
    }
  } else if (boxFit) {
    boxFit.style.display = "none";
  }

  let boxComboPanqueca = document.getElementById("card-combo-panqueca");
  if (cardapioDia.comboPanquecaAtivo !== false) {
    if (!boxComboPanqueca) {
      const refElement = document.getElementById("card-fit-destaque") || (document.getElementById("desc-sugestao") ? document.getElementById("desc-sugestao").closest(".card") : null);
      if (refElement) {
        boxComboPanqueca = document.createElement("div");
        boxComboPanqueca.id = "card-combo-panqueca";
        boxComboPanqueca.className = "card";
        boxComboPanqueca.style.marginTop = "15px";
        boxComboPanqueca.style.borderLeft = "5px solid #d9381e";
        refElement.parentNode.insertBefore(boxComboPanqueca, refElement.nextSibling);
      }
    }

    if (boxComboPanqueca) {
      boxComboPanqueca.style.display = "block";
      boxComboPanqueca.innerHTML = `
        <img src="img/combo-de-panqueca.png" onerror="this.style.display='none'" alt="Combo de Panquecas" class="foto-prato">
        <div class="card-body">
          <div style="display:flex; justify-content:space-between; align-items:flex-start;">
            <div>
              <span class="badge" style="background:#d9381e; color:white; padding:3px 8px; border-radius:4px; font-size:0.75rem;">🥞 COMBO ESPECIAL</span>
              <h3 style="margin-top:5px; color:#d9381e;">Combo de Panquecas</h3>
              <p class="descricao-prato" style="margin-top:5px;">Combo com 4 panquecas</p>
            </div>
            <p class="preco-tag" style="color:#d9381e; font-size:1.1rem; font-weight:bold;">R$ 30,00</p>
          </div>
          <button onclick="abrirModalPanqueca('Combo de Panquecas', 30.00)" class="btn-add" style="background:#d9381e; width:100%; margin-top:10px;">+ Escolher Recheio e Pedir (R$ 30,00)</button>
        </div>
      `;
    }
  } else if (boxComboPanqueca) {
    boxComboPanqueca.style.display = "none";
  }

  // COMBO DE CHARUTO (R$ 30,00 - 4 unidades)
  let boxComboCharuto = document.getElementById("card-combo-charuto");
  if (cardapioDia.comboCharutoAtivo !== false) {
    if (!boxComboCharuto) {
      const refCharuto = document.getElementById("card-combo-panqueca") || document.getElementById("card-fit-destaque") || (document.getElementById("desc-sugestao") ? document.getElementById("desc-sugestao").closest(".card") : null);
      if (refCharuto) {
        boxComboCharuto = document.createElement("div");
        boxComboCharuto.id = "card-combo-charuto";
        boxComboCharuto.className = "card";
        boxComboCharuto.style.marginTop = "15px";
        boxComboCharuto.style.borderLeft = "5px solid #d9381e";
        refCharuto.parentNode.insertBefore(boxComboCharuto, refCharuto.nextSibling);
      }
    }

    if (boxComboCharuto) {
      boxComboCharuto.style.display = "block";
      boxComboCharuto.innerHTML = `
        <img src="img/combo-de-charuto.png" onerror="this.style.display='none'" alt="Combo de Charuto" class="foto-prato">
        <div class="card-body">
          <div style="display:flex; justify-content:space-between; align-items:flex-start;">
            <div>
              <span class="badge" style="background:#d9381e; color:white; padding:3px 8px; border-radius:4px; font-size:0.75rem;">🥬 COMBO ESPECIAL</span>
              <h3 style="margin-top:5px; color:#d9381e;">Combo de Charuto</h3>
              <p class="descricao-prato" style="margin-top:5px;">Charuto na folha de repolho - 4 unidades</p>
            </div>
            <p class="preco-tag" style="color:#d9381e; font-size:1.1rem; font-weight:bold;">R$ 30,00</p>
          </div>
          <button onclick="adicionarDireto('Combo de Charuto (4 unidades)', 30.00)" class="btn-add" style="background:#d9381e; width:100%; margin-top:10px;">+ Adicionar ao Pedido (R$ 30,00)</button>
        </div>
      `;
    }
  } else if (boxComboCharuto) {
    boxComboCharuto.style.display = "none";
  }

  // SEÇÃO INDEPENDENTE: KIT FEIJOADA (MÉDIO R$ 89,00 / GRANDE R$ 99,00)
  let boxKitFeijoada = document.getElementById("card-kit-feijoada");
  if (cardapioDia.kitFeijoadaAtivo === true) {
    if (!boxKitFeijoada) {
      const refKit = document.getElementById("card-combo-charuto") || document.getElementById("card-combo-panqueca") || document.getElementById("card-fit-destaque") || (document.getElementById("desc-sugestao") ? document.getElementById("desc-sugestao").closest(".card") : null);
      if (refKit) {
        boxKitFeijoada = document.createElement("div");
        boxKitFeijoada.id = "card-kit-feijoada";
        boxKitFeijoada.className = "card";
        boxKitFeijoada.style.marginTop = "15px";
        boxKitFeijoada.style.borderLeft = "5px solid #212529";
        refKit.parentNode.insertBefore(boxKitFeijoada, refKit.nextSibling);
      }
    }

    if (boxKitFeijoada) {
      boxKitFeijoada.style.display = "block";
      boxKitFeijoada.innerHTML = `
        <img src="img/kit-feijoada.png" onerror="this.style.display='none'" alt="Kit Feijoada" class="foto-prato">
        <div class="card-body">
          <div>
            <span class="badge" style="background:#212529; color:white; padding:3px 8px; border-radius:4px; font-size:0.75rem;">🍲 KIT FEIJOADA COMPLETO</span>
            <h3 style="margin-top:5px; color:#212529;">Kit Feijoada</h3>
            <p class="descricao-prato" style="margin-top:5px;">Arroz e feijoada + torresmo + vinagrete + farofa + couve + banana (250ml)</p>
          </div>
          <div style="display:flex; flex-direction:column; gap:8px; margin-top:10px;">
            <button onclick="adicionarDireto('Kit Feijoada Médio (750ml)', 89.00)" class="btn-add" style="background:#212529; width:100%;">+ Kit Médio 750ml (R$ 89,00)</button>
            <button onclick="adicionarDireto('Kit Feijoada Grande (1000ml)', 99.00)" class="btn-add" style="background:#343a40; width:100%;">+ Kit Grande 1000ml (R$ 99,00)</button>
          </div>
        </div>
      `;
    }
  } else if (boxKitFeijoada) {
    boxKitFeijoada.style.display = "none";
  }

  // SEÇÃO FEIJOADA (Mini / Média / Grande): feijoada individual, fora das marmitas.
  // Liga e desliga no Painel do Dono ("Disponibilizar FEIJOADA Hoje").
  let boxFeijoada = document.getElementById("card-feijoada");
  if (cardapioDia.feijoadaAtiva === true) {
    if (!boxFeijoada) {
      const refFeijoada = document.getElementById("card-kit-feijoada") || document.getElementById("card-combo-charuto") || document.getElementById("card-combo-panqueca") || document.getElementById("card-fit-destaque") || (document.getElementById("desc-sugestao") ? document.getElementById("desc-sugestao").closest(".card") : null);
      if (refFeijoada) {
        boxFeijoada = document.createElement("div");
        boxFeijoada.id = "card-feijoada";
        boxFeijoada.className = "card";
        boxFeijoada.style.marginTop = "15px";
        boxFeijoada.style.borderLeft = "5px solid #7b3f00";
        refFeijoada.parentNode.insertBefore(boxFeijoada, refFeijoada.nextSibling);
      }
    }

    if (boxFeijoada) {
      boxFeijoada.style.display = "block";
      boxFeijoada.innerHTML = `
        <img src="img/feijoada.png" onerror="this.style.display='none'" alt="Feijoada" class="foto-prato">
        <div class="card-body">
          <div>
            <span class="badge" style="background:#7b3f00; color:white; padding:3px 8px; border-radius:4px; font-size:0.75rem;">🍲 FEIJOADA</span>
            <h3 style="margin-top:5px; color:#7b3f00;">Feijoada</h3>
            <p class="descricao-prato" style="margin-top:5px;">Arroz, feijoada, couve, farofa, torresmo e vinagrete</p>
          </div>
          <div style="display:flex; flex-direction:column; gap:8px; margin-top:10px;">
            ${PRECOS_FEIJOADA.map((f) => `<button onclick="adicionarDireto('${nomeFeijoada(f)}', ${f.preco.toFixed(2)})" class="btn-add" style="background:#7b3f00; width:100%;">+ ${f.nome} ${f.ml}ml (${formatarReais(f.preco)})</button>`).join("")}
          </div>
        </div>
      `;
    }
  } else if (boxFeijoada) {
    boxFeijoada.style.display = "none";
  }

  const statusElement = document.getElementById("status-loja");
  if (cardapioDia.statusLoja === "Aberto") {
    statusElement.className = "badge badge-aberto";
    statusElement.innerText = "Aberto para Pedidos";
  } else {
    statusElement.className = "badge badge-fechado";
    statusElement.innerText = "Fechado no Momento";
  }
}

function abrirModalPanqueca(nomeItem, preco) {
  if (cardapioDia.statusLoja !== "Aberto") {
    alert("Desculpe, a loja está fechada no momento!");
    return;
  }

  panquecaItemTemp = { nome: nomeItem, preco: preco };

  let modalPanqueca = document.getElementById("modal-selecao-panqueca");
  if (!modalPanqueca) {
    modalPanqueca = document.createElement("div");
    modalPanqueca.id = "modal-selecao-panqueca";
    modalPanqueca.className = "modal";
    modalPanqueca.style.display = "none";
    modalPanqueca.style.position = "fixed";
    modalPanqueca.style.top = "0";
    modalPanqueca.style.left = "0";
    modalPanqueca.style.width = "100%";
    modalPanqueca.style.height = "100%";
    modalPanqueca.style.backgroundColor = "rgba(0,0,0,0.75)";
    modalPanqueca.style.zIndex = "99999";
    modalPanqueca.style.justifyContent = "center";
    modalPanqueca.style.alignItems = "center";

    modalPanqueca.innerHTML = `
      <div style="background: #ffffff !important; color: #333 !important; padding: 20px; border-radius: 8px; width: 90%; max-width: 400px; text-align: center; position: relative;">
        <h3 id="titulo-modal-panqueca" style="color: #d9381e; margin-bottom: 10px;">Escolha o Recheio</h3>
        <p style="font-size: 0.9rem; color: #666; margin-bottom: 20px;">Clique na opção desejada para adicionar ao seu pedido:</p>
        
        <button onclick="confirmarRecheioPanqueca('Só Frango')" class="btn-add" style="width: 100%; margin-bottom: 10px; padding: 12px; font-size: 1rem; background: #28a745;">
          🍗 Só Frango
        </button>
        <button onclick="confirmarRecheioPanqueca('Só Carne')" class="btn-add" style="width: 100%; margin-bottom: 10px; padding: 12px; font-size: 1rem; background: #d9381e;">
          🥩 Só Carne
        </button>
        <button onclick="confirmarRecheioPanqueca('Mista (Frango + Carne)')" class="btn-add" style="width: 100%; margin-bottom: 15px; padding: 12px; font-size: 1rem; background: #fd7e14;">
          🌓 Mista (Frango + Carne)
        </button>

        <button onclick="fecharModalPanqueca()" style="background: #6c757d; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer; font-size: 0.85rem;">
          Cancelar
        </button>
      </div>
    `;

    document.body.appendChild(modalPanqueca);
  }

  document.getElementById("titulo-modal-panqueca").innerText = `Recheio das Panquecas (${nomeItem})`;
  modalPanqueca.style.display = "flex";
}

function fecharModalPanqueca() {
  const modalPanqueca = document.getElementById("modal-selecao-panqueca");
  if (modalPanqueca) modalPanqueca.style.display = "none";
  panquecaItemTemp = null;
}

function confirmarRecheioPanqueca(recheio) {
  if (!panquecaItemTemp) return;

  carrinho.push({
    nome: `${panquecaItemTemp.nome} (${recheio})`,
    preco: panquecaItemTemp.preco,
    detalhes: null,
    qtd: 1
  });

  fecharModalPanqueca();
  renderizarCarrinho();
}

function renderizarMarmitasCards() {
  const container = document.getElementById("container-marmitas");
  if (!container) return;
  container.innerHTML = "";

  MARMITAS_TIPOS.forEach(m => {
    container.innerHTML += `
      <div class="card">
        <img src="${m.img}" onerror="this.src='${m.fallbackImg}'" alt="${m.nome}" class="foto-prato">
        <div class="card-body">
          <div>
            <h3>${m.nome}</h3>
            <span style="font-size:0.8rem; color:#666;">Tamanho: ${m.tamanho}</span>
            <p class="descricao-prato">Permite: <strong>${m.maxCarnes} Carne(s)</strong> + <strong>${m.maxGuarnicoes} Acomp.</strong></p>
          </div>
          <div>
            <p class="preco-tag">R$ ${m.preco.toFixed(2).replace('.', ',')}</p>
            <button onclick="abrirModalMontar(${m.id})" class="btn-add">Escolher Itens e Pedir</button>
          </div>
        </div>
      </div>
    `;
  });
}

function alternarExibicaoBebidas(querBebida) {
  const boxBebidas = document.getElementById("box-lista-bebidas");
  if (!boxBebidas) return;

  if (querBebida) {
    boxBebidas.style.display = "block";
  } else {
    boxBebidas.style.display = "none";
  }
}

function renderizarBebidas() {
  const container = document.getElementById("container-bebidas");
  if (!container) return;
  container.innerHTML = "";

  BANCO_BEBIDAS_CATEGORIZADO.forEach(grupo => {
    let htmlGrupo = `
      <div style="margin-bottom: 15px;">
        <h3 style="font-size:0.95rem; color:#d9381e; margin-bottom:8px; border-bottom:2px solid #f2f2f2; padding-bottom:4px;">
          ${grupo.categoria}
        </h3>
    `;

    grupo.itens.forEach(b => {
      const esgotada = bebidaEsgotada(b);
      htmlGrupo += `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid #f9f9f9;">
          <div>
            <span style="font-size:0.9rem; font-weight:600;${esgotada ? " color:#999; text-decoration:line-through;" : ""}">${b.nome}</span><br>
            ${esgotada
              ? `<small style="color:#dc3545; font-weight:bold;">ESGOTADO</small>`
              : `<small style="color:#28a745; font-weight:bold;">R$ ${b.preco.toFixed(2).replace('.', ',')}</small>`}
          </div>
          ${esgotada
            ? `<button type="button" disabled class="btn-add" style="padding:4px 10px; font-size:0.8rem; background:#adb5bd; cursor:not-allowed;">Esgotado</button>`
            : `<button type="button" onclick="adicionarDireto('${b.nome}', ${b.preco})" class="btn-add" style="padding:4px 10px; font-size:0.8rem;">+ Pedir</button>`}
        </div>
      `;
    });

    htmlGrupo += `</div>`;
    container.innerHTML += htmlGrupo;
  });
}

// ADICIONAIS DA MARMITA
const ADICIONAIS_MARMITA = [
  { nome: "Ovo frito", preco: 3.00 },
  { nome: "Farofa da casa", preco: 3.00 },
  { nome: "Batata frita", preco: 3.00 }
];

function textoAdicional(a) {
  return `${a.nome} (+ R$ ${a.preco.toFixed(2).replace(".", ",")})`;
}

function abrirModalMontar(idMarmita) {
  if (cardapioDia.statusLoja !== "Aberto") {
    alert("Desculpe, a loja esta fechada no momento!");
    return;
  }

  marmitaEmSelecao = MARMITAS_TIPOS.find(m => m.id === idMarmita);

  document.getElementById("modal-titulo-marmita").innerText = `Montar ${marmitaEmSelecao.nome}`;
  document.getElementById("modal-regras-marmita").innerText = `Escolha o feijao, Arroz, ate ${marmitaEmSelecao.maxCarnes} Carne(s), ate ${marmitaEmSelecao.maxGuarnicoes} Acompanhamento(s).`;

  const boxFeijao = document.querySelector("#modal-montar .grid-checkboxes");
  let htmlFeijao = `
    <label class="check-item"><input type="radio" name="opcao-feijao" value="Feijao Normal da Casa" checked onchange="alternarModoFeijoada(false)"> Feijao Normal da Casa (Incluso)</label>
  `;

  // (a feijoada agora tem seção própria, "Feijoada"; não é mais opção das marmitas)

  htmlFeijao += `<label class="check-item"><input type="radio" name="opcao-feijao" value="SEM FEIJAO" onchange="alternarModoFeijoada(false)"> SEM FEIJAO</label>`;

  if (cardapioDia.feijoesEspeciaisAtivos) {
    cardapioDia.feijoesEspeciaisAtivos.forEach(idx => {
      const feijaoEspecial = BANCO_OPCOES.feijoesEspeciais[idx];
      if (feijaoEspecial) {
        htmlFeijao += `<label class="check-item"><input type="radio" name="opcao-feijao" value="${feijaoEspecial}" onchange="alternarModoFeijoada(false)"> ${feijaoEspecial} (Incluso)</label>`;
      }
    });
  }

  htmlFeijao += `<label class="check-item"><input type="radio" name="opcao-feijao" value="Feijao em Pote Separado (145ml)" onchange="alternarModoFeijoada(false)"> Feijao Separado Pote 145ml (+ R$ 3,00)</label>`;
  boxFeijao.innerHTML = htmlFeijao;

  const boxBases = document.getElementById("box-bases-dia");
  boxBases.innerHTML = "";
  
  (cardapioDia.basesAtivas || [0]).forEach((idx, i) => {
    const nome = BANCO_OPCOES.bases[idx];
    if (nome) {
      boxBases.innerHTML += `
        <label class="check-item">
          <input type="radio" name="base-opcao" value="${nome}" ${i === 0 ? 'checked' : ''}> ${nome}
        </label>
      `;
    }
  });

  boxBases.innerHTML += `
    <label class="check-item">
      <input type="radio" name="base-opcao" value="SEM ARROZ"> SEM ARROZ
    </label>
  `;

  const boxCarnes = document.getElementById("box-carnes-dia");
  boxCarnes.innerHTML = "";
  (cardapioDia.carnesAtivas || [0]).forEach(idx => {
    const nome = BANCO_OPCOES.carnes[idx] ? esc(itemBase("carnes", BANCO_OPCOES.carnes[idx]).exibicao) : undefined;
    if (nome) {
      if (nome.toLowerCase().includes("panqueca")) {
        boxCarnes.innerHTML += `
          <div style="margin: 6px 0; padding: 6px; background: #fff3cd; border-radius: 4px;">
            <label class="check-item" style="font-weight:bold;">
              <input type="checkbox" name="carne-opcao" value="${nome}"> ${nome}
            </label>
            <div style="margin-left: 20px; font-size: 0.85rem; color: #856404; margin-top: 4px;">
              Recheio: 
              <label style="margin-right:8px;"><input type="radio" name="sabor-panqueca-marmita" value="Só Frango" checked> Só Frango</label>
              <label style="margin-right:8px;"><input type="radio" name="sabor-panqueca-marmita" value="Só Carne"> Só Carne</label>
              <label><input type="radio" name="sabor-panqueca-marmita" value="Mista"> Mista</label>
            </div>
          </div>
        `;
      } else {
        boxCarnes.innerHTML += `
          <label class="check-item">
            <input type="checkbox" name="carne-opcao" value="${nome}"> ${nome}
          </label>
        `;
      }
    }
  });

  listaExtras("carnes").filter((x) => x.ativo).forEach((x) => {
    const nome = esc(nomeExibicaoExtra(x));
    boxCarnes.innerHTML += `
      <label class="check-item">
        <input type="checkbox" name="carne-opcao" value="${nome}"> ${nome}
      </label>
    `;
  });

  const boxGuarnicoes = document.getElementById("box-guarnicoes-dia");
  boxGuarnicoes.innerHTML = "";
  (cardapioDia.guarnicoesAtivas || [0]).forEach(idx => {
    const nome = BANCO_OPCOES.guarnicoes[idx] ? esc(itemBase("guarnicoes", BANCO_OPCOES.guarnicoes[idx]).exibicao) : undefined;
    if (nome) {
      boxGuarnicoes.innerHTML += `
        <label class="check-item">
          <input type="checkbox" name="guarnicao-opcao" value="${nome}"> ${nome}
        </label>
      `;
    }
  });

  listaExtras("guarnicoes").filter((x) => x.ativo).forEach((x) => {
    const nome = esc(x.nome);
    boxGuarnicoes.innerHTML += `
      <label class="check-item">
        <input type="checkbox" name="guarnicao-opcao" value="${nome}"> ${nome}
      </label>
    `;
  });

  const boxSalada = document.getElementById("box-salada-dia");
  if (cardapioDia.saladaAtiva) {
    const descSalada = cardapioDia.saladaDiaDesc || "Salada Mista da Casa";
    boxSalada.parentNode.style.display = "block";
    boxSalada.innerHTML = `
      <label class="check-item"><input type="radio" name="opcao-salada" value="SEM SALADA" checked> SEM SALADA (R$ 0,00)</label>
      <label class="check-item"><input type="radio" name="opcao-salada" value="Salada Pequena (${descSalada}) (+ R$ 1,00)"> Salada Pequena: ${descSalada} (+ R$ 1,00)</label>
      <label class="check-item"><input type="radio" name="opcao-salada" value="Salada Media (${descSalada}) (+ R$ 4,00)"> Salada Média: ${descSalada} (+ R$ 4,00)</label>
    `;
  } else {
    boxSalada.parentNode.style.display = "none";
    boxSalada.innerHTML = `<input type="radio" name="opcao-salada" value="SEM SALADA" checked style="display:none;">`;
  }

  const boxAdicionais = document.getElementById("box-adicionais");
  if (boxAdicionais) {
    boxAdicionais.innerHTML = ADICIONAIS_MARMITA.map((a, i) => `
      <label class="check-item"><input type="checkbox" name="adicional-marmita" value="${i}"> ${textoAdicional(a)}</label>
    `).join("");
  }

  document.getElementById("obs-marmita").value = "";
  document.getElementById("modal-montar").style.display = "flex";
}

// ==========================================================================
// CARNES E ACOMPANHAMENTOS CRIADOS PELO DONO
// ==========================================================================
let extrasRascunho = { carnes: {}, guarnicoes: {} };

function limparNomeExtra(texto) {
  return String(texto || "")
    .replace(/\|/g, " ")
    .replace(/\s*[,;]\s*/g, " - ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);
}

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

function sincronizarExtrasDoPainel() {
  [["carnes", "adm-carne-extra"], ["guarnicoes", "adm-guarnicao-extra"]].forEach(([tipo, nomeCampo]) => {
    document.querySelectorAll(`input[name="${nomeCampo}"]`).forEach((caixa) => {
      if (extrasRascunho[tipo] && extrasRascunho[tipo][caixa.value]) extrasRascunho[tipo][caixa.value].ativo = !!caixa.checked;
    });
  });
}

function renderizarExtrasAdmin(tipo) {
  const box = document.getElementById(`admin-extras-${tipo}`);
  if (!box) return;
  const nomeCampo = tipo === "carnes" ? "adm-carne-extra" : "adm-guarnicao-extra";
  const itens = listaExtras(tipo, extrasRascunho);
  box.innerHTML = itens.length
    ? `<div style="font-weight:bold; color:#198754; margin-bottom:4px;">✅ Adicionados por você (${itens.length}):</div>` +
      itens.map((i) => `
        <div style="display:flex; align-items:center; gap:6px; margin-bottom:4px;">
          <label class="check-item" style="flex:1; margin:0;"><input type="checkbox" name="${nomeCampo}" value="${esc(i.id)}" ${i.ativo ? "checked" : ""}> ${esc(nomeExibicaoExtra(i))}</label>
          <button type="button" onclick="editarItem('${tipo}', 'extra', '${esc(i.id)}')" title="Editar" style="background:#ffc107; border:none; border-radius:4px; padding:4px 8px; cursor:pointer;">✏️</button>
          <button type="button" onclick="removerItemExtra('${tipo}', '${esc(i.id)}')" title="Apagar da lista" style="background:#dc3545; color:#fff; border:none; border-radius:4px; padding:4px 8px; cursor:pointer;">🗑️</button>
        </div>`).join("")
    : "";
}

function adicionarItemExtra(tipo) {
  const campoNome = document.getElementById(tipo === "carnes" ? "novo-carne-nome" : "novo-guarnicao-nome");
  const campoPreco = tipo === "carnes" ? document.getElementById("novo-carne-preco") : null;
  const nome = limparNomeExtra(campoNome.value);
  if (!nome) {
    alert("Digite o nome primeiro.");
    return;
  }

  let preco = 0;
  const textoPreco = campoPreco ? String(campoPreco.value || "").trim() : "";
  if (textoPreco) {
    const v = lerValorEmReais(textoPreco);
    if (v === null || v < 0) {
      alert("Valor extra inválido. Escreva só o valor, por exemplo 3,00 (ou deixe em branco).");
      return;
    }
    preco = Math.round(v * 100) / 100;
  }

  const chave = chaveNomeExtra(nome);
  const jaExiste = BANCO_OPCOES[tipo].flatMap((orig) => [orig, itemBase(tipo, orig, ajustesRascunho).exibicao])
    .concat(listaExtras(tipo, extrasRascunho).map(nomeExibicaoExtra))
    .some((x) => chaveNomeExtra(x) === chave);
  if (jaExiste) {
    alert("Esse item já existe na lista. Procure por ele e marque a caixinha.");
    return;
  }

  sincronizarExtrasDoPainel();
  const id = "x" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  extrasRascunho[tipo][id] = preco > 0 ? { nome, preco, ativo: true } : { nome, ativo: true };
  campoNome.value = "";
  if (campoPreco) campoPreco.value = "";
  renderizarExtrasAdmin(tipo);
  campoNome.focus();
}

function removerItemExtra(tipo, id) {
  const item = extrasRascunho[tipo] && extrasRascunho[tipo][id];
  if (!item) return;
  if (!confirm(`Apagar "${item.nome}" da lista? Para ele voltar, será preciso adicionar de novo.`)) return;
  sincronizarExtrasDoPainel();
  delete extrasRascunho[tipo][id];
  if (edicaoAtual && edicaoAtual.origem === "extra" && edicaoAtual.ref === id) {
    edicaoAtual = null;
    renderizarEditorAdmin(tipo);
  }
  renderizarExtrasAdmin(tipo);
}

// ==========================================================================
// EDITAR ITENS (nome e valor extra)
// ==========================================================================
let ajustesRascunho = { carnes: {}, guarnicoes: {} };
let edicaoAtual = null;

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

function renderizarListaBaseAdmin(tipo, usarSalvo) {
  const box = document.getElementById(tipo === "carnes" ? "admin-box-carnes" : "admin-box-guarnicoes");
  if (!box) return;
  const nomeCampo = tipo === "carnes" ? "adm-carne" : "adm-guarnicao";
  let marcados = new Set(cardapioDia[tipo === "carnes" ? "carnesAtivas" : "guarnicoesAtivas"] || []);
  if (!usarSalvo) {
    const atuais = Array.from(document.querySelectorAll(`input[name="${nomeCampo}"]`));
    if (atuais.length) marcados = new Set(atuais.filter((i) => i.checked).map((i) => parseInt(i.value)));
  }
  box.innerHTML = BANCO_OPCOES[tipo].map((original, idx) => {
    const info = itemBase(tipo, original, ajustesRascunho);
    return `<div style="display:flex; align-items:center; gap:4px;">
      <label class="check-item" style="flex:1; margin:0;"><input type="checkbox" name="${nomeCampo}" value="${idx}" ${marcados.has(idx) ? "checked" : ""}> ${esc(info.exibicao)}${info.editado ? ' <small style="color:#fd7e14;">(editado)</small>' : ""}</label>
      <button type="button" onclick="editarItem('${tipo}', 'base', ${idx})" title="Editar este item" style="background:none; border:none; cursor:pointer; font-size:0.95rem;">✏️</button>
    </div>`;
  }).join("");
}

function dadosDoEditor() {
  const { tipo, origem, ref } = edicaoAtual;
  if (origem === "base") {
    const original = BANCO_OPCOES[tipo][ref];
    if (!original) return null;
    const info = itemBase(tipo, original, ajustesRascunho);
    return { titulo: original, nome: info.nome, preco: info.preco, editado: info.editado };
  }
  const item = extrasRascunho[tipo] && extrasRascunho[tipo][ref];
  return item ? { titulo: null, nome: item.nome, preco: Number(item.preco) || 0, editado: false } : null;
}

function renderizarEditorAdmin(tipo) {
  const box = document.getElementById(`admin-editor-${tipo}`);
  if (!box) return;
  if (!edicaoAtual || edicaoAtual.tipo !== tipo) { box.innerHTML = ""; return; }
  const d = dadosDoEditor();
  if (!d) { edicaoAtual = null; box.innerHTML = ""; return; }

  const campo = "padding: 9px; border: 1px solid #ccc; border-radius: 4px; font-size: 0.9rem;";
  const enter = `onkeydown="if(event.key==='Enter'){event.preventDefault();aplicarEdicao('${tipo}');}"`;
  const botao = (cor) => `background:${cor}; color:#fff; border:none; border-radius:4px; padding:8px 14px; font-weight:bold; cursor:pointer;`;
  box.innerHTML = `
    <div style="background:#fff3cd; border:1px solid #ffda6a; border-radius:6px; padding:10px; margin-bottom:10px;">
      <strong>✏️ Editando${d.titulo ? ": " + esc(d.titulo) : " (item que você criou)"}</strong>
      <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:6px;">
        <input type="text" id="editor-nome-${tipo}" maxlength="80" value="${esc(d.nome)}" ${enter} style="flex:2 1 190px; ${campo}">
        ${tipo === "carnes" ? `<input type="text" id="editor-preco-${tipo}" inputmode="decimal" value="${d.preco > 0 ? d.preco.toFixed(2).replace(".", ",") : ""}" placeholder="Valor extra R$ (opcional)" ${enter} style="flex:1 1 130px; ${campo}">` : ""}
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:8px;">
        <button type="button" onclick="aplicarEdicao('${tipo}')" style="${botao("#198754")}">✔ Aplicar edição</button>
        ${d.editado ? `<button type="button" onclick="restaurarItemBase('${tipo}')" style="${botao("#fd7e14")}">↩️ Voltar ao original</button>` : ""}
        <button type="button" onclick="cancelarEdicao('${tipo}')" style="${botao("#6c757d")}">Cancelar</button>
      </div>
      <small style="color:#664d03;">Depois de aplicar, clique em <strong>Salvar Alterações</strong> no fim da tela para os clientes verem.</small>
    </div>`;
}

function editarItem(tipo, origem, ref) {
  sincronizarExtrasDoPainel();
  edicaoAtual = { tipo, origem, ref };
  renderizarEditorAdmin(tipo);
  renderizarEditorAdmin(tipo === "carnes" ? "guarnicoes" : "carnes");
  const campo = document.getElementById(`editor-nome-${tipo}`);
  if (campo) {
    if (campo.scrollIntoView) campo.scrollIntoView({ block: "center" });
    campo.focus();
    if (campo.select) campo.select();
  }
}

function cancelarEdicao(tipo) {
  edicaoAtual = null;
  renderizarEditorAdmin(tipo);
}

function aplicarEdicao(tipo) {
  if (!edicaoAtual || edicaoAtual.tipo !== tipo) return;
  const nome = limparNomeExtra(document.getElementById(`editor-nome-${tipo}`).value);
  if (!nome) {
    alert("O nome não pode ficar vazio.");
    return;
  }

  let preco = 0;
  if (tipo === "carnes") {
    const texto = String(document.getElementById(`editor-preco-${tipo}`).value || "").trim();
    if (texto) {
      const v = lerValorEmReais(texto);
      if (v === null || v < 0) {
        alert("Valor extra inválido. Escreva só o valor, por exemplo 3,00 (ou deixe em branco).");
        return;
      }
      preco = Math.round(v * 100) / 100;
    }
  }

  const { origem, ref } = edicaoAtual;
  const chave = chaveNomeExtra(nome);
  const outros = [];
  BANCO_OPCOES[tipo].forEach((orig, idx) => {
    if (origem === "base" && idx === ref) return;
    outros.push(orig, itemBase(tipo, orig, ajustesRascunho).exibicao);
  });
  listaExtras(tipo, extrasRascunho).forEach((x) => {
    if (origem === "extra" && x.id === ref) return;
    outros.push(nomeExibicaoExtra(x));
  });
  if (outros.some((x) => chaveNomeExtra(x) === chave)) {
    alert("Já existe outro item com esse nome.");
    return;
  }

  sincronizarExtrasDoPainel();
  if (origem === "base") {
    const original = BANCO_OPCOES[tipo][ref];
    const padrao = itemBase(tipo, original, {});
    if (nome === padrao.nome && (tipo !== "carnes" || preco === padrao.preco)) {
      delete ajustesRascunho[tipo][chaveAjuste(original)];
    } else {
      ajustesRascunho[tipo][chaveAjuste(original)] = tipo === "carnes" ? { nome, preco } : { nome };
    }
  } else {
    const item = extrasRascunho[tipo][ref];
    if (!item) return;
    item.nome = nome;
    if (tipo === "carnes" && preco > 0) item.preco = preco; else delete item.preco;
  }

  edicaoAtual = null;
  renderizarEditorAdmin(tipo);
  renderizarExtrasAdmin(tipo);
  renderizarListaBaseAdmin(tipo, false);
}

function restaurarItemBase(tipo) {
  if (!edicaoAtual || edicaoAtual.tipo !== tipo || edicaoAtual.origem !== "base") return;
  delete ajustesRascunho[tipo][chaveAjuste(BANCO_OPCOES[tipo][edicaoAtual.ref])];
  edicaoAtual = null;
  renderizarEditorAdmin(tipo);
  renderizarListaBaseAdmin(tipo, false);
}

// ==========================================================================
// BEBIDAS ESGOTADAS
// ==========================================================================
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

function renderizarBebidasAdmin() {
  const box = document.getElementById("admin-lista-bebidas");
  if (!box) return;
  const esgotadas = BANCO_BEBIDAS_CATEGORIZADO.reduce((soma, g) => soma + g.itens.filter(bebidaEsgotada).length, 0);
  const resumo = document.getElementById("admin-resumo-bebidas");
  if (resumo) resumo.innerHTML = esgotadas ? `🚫 ${esgotadas} bebida${esgotadas > 1 ? "s" : ""} esgotada${esgotadas > 1 ? "s" : ""} agora` : "✅ Todas as bebidas estão disponíveis";

  box.innerHTML = BANCO_BEBIDAS_CATEGORIZADO.map((g) => `
    <h3 style="font-size:0.95rem; color:#d9381e; margin:14px 0 6px; border-bottom:2px solid #f2f2f2; padding-bottom:4px;">${esc(g.categoria)}</h3>
    ${g.itens.map((b) => {
      const e = bebidaEsgotada(b);
      return `<div style="display:flex; justify-content:space-between; align-items:center; gap:8px; padding:7px 0; border-bottom:1px solid #f1f1f1;">
        <div><strong${e ? ' style="color:#999; text-decoration:line-through;"' : ""}>${esc(b.nome)}</strong> <small style="color:#666;">R$ ${b.preco.toFixed(2).replace(".", ",")}</small></div>
        <button type="button" onclick="alternarBebidaEsgotada(${b.id})" style="min-width:150px; background:${e ? "#dc3545" : "#198754"}; color:#fff; border:none; border-radius:5px; padding:8px 10px; font-weight:bold; cursor:pointer;">${e ? "🚫 ESGOTADA (liberar)" : "✅ Disponível (travar)"}</button>
      </div>`;
    }).join("")}`).join("");
}

function alternarBebidaEsgotada(id) {
  const bebida = BANCO_BEBIDAS_CATEGORIZADO.flatMap((g) => g.itens).find((b) => b.id === id);
  if (!bebida) return;
  const chave = "b" + id;
  const estavaEsgotada = bebidaEsgotada(bebida);
  cardapioDia.bebidasEsgotadas = cardapioDia.bebidasEsgotadas || {};
  const ref = database.ref(`cardapioDia/bebidasEsgotadas/${chave}`);
  const pedido = estavaEsgotada ? ref.remove() : ref.set(true);
  if (estavaEsgotada) delete cardapioDia.bebidasEsgotadas[chave]; else cardapioDia.bebidasEsgotadas[chave] = true;
  renderizarBebidasAdmin();
  renderizarBebidas();
  Promise.resolve(pedido).catch((erro) => {
    if (estavaEsgotada) cardapioDia.bebidasEsgotadas[chave] = true; else delete cardapioDia.bebidasEsgotadas[chave];
    renderizarBebidasAdmin();
    renderizarBebidas();
    alert("Não foi possível salvar. Confira a internet e tente de novo. (" + erro.message + ")");
  });
}

function liberarTodasBebidas() {
  if (!cardapioDia.bebidasEsgotadas || !Object.keys(cardapioDia.bebidasEsgotadas).length) {
    alert("Nenhuma bebida está esgotada.");
    return;
  }
  if (!confirm("Liberar TODAS as bebidas para os clientes pedirem?")) return;
  cardapioDia.bebidasEsgotadas = {};
  database.ref("cardapioDia/bebidasEsgotadas").remove().catch((erro) => alert("Não foi possível salvar: " + erro.message));
  renderizarBebidasAdmin();
  renderizarBebidas();
}

// PREÇO DO ESPECIAL DO DIA
function precoDoEspecialDoDia() {
  const p = Number(cardapioDia.especialPreco);
  return p > 0 ? p : PRECO_ESPECIAL_PADRAO;
}

function precoParaCampo(valor) {
  return Number(valor).toFixed(2).replace(".", ",");
}

// ============================================================
// MEUS PRATOS (CATÁLOGO DO DONO): especiais e sugestões com foto
// catalogoPratos/<id> = { tipo: "especial" | "sugestao", nome, desc, preco, mini, criadoEm }
// fotosPratos/<id>    = "data:image/jpeg;base64,..." (foto já reduzida no celular)
// A foto fica separada para o cardápio continuar leve: o cliente só baixa a do prato de hoje.
// ============================================================
let catalogoPratos = {};
let catalogoEspecialRascunho = null;   // { id, nome } escolhido em "Usar hoje" (ainda não salvo)
let catalogoSugestaoRascunho = null;   // { id } escolhido em "Usar hoje" (ainda não salvo)
let textoSugestaoAoAbrir = "";
let catalogoEdicaoId = null;
let catalogoFotoNova = null;           // { foto, mini } da foto escolhida no formulário
let catalogoProcessandoFoto = false;
let catalogoSalvando = false;
let catalogoEscutando = false;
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

// Reduz a foto no próprio celular antes de enviar (foto de câmera tem vários MB)
function reduzirImagem(arquivo, ladoMax, qualidade) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(arquivo);
    const img = new Image();
    img.onload = () => {
      try {
        let w = img.naturalWidth;
        let h = img.naturalHeight;
        if (!w || !h) throw new Error("Imagem vazia.");
        const escala = Math.min(1, ladoMax / Math.max(w, h));
        w = Math.max(1, Math.round(w * escala));
        h = Math.max(1, Math.round(h * escala));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        resolve(canvas.toDataURL("image/jpeg", qualidade));
      } catch (erro) {
        URL.revokeObjectURL(url);
        reject(erro);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("Não foi possível abrir essa imagem. Tente outra foto."));
    };
    img.src = url;
  });
}

async function prepararFotoDoPrato(arquivo) {
  const tentativas = [[900, 0.8], [900, 0.7], [800, 0.6], [700, 0.55]];
  let foto = "";
  for (const [lado, qualidade] of tentativas) {
    foto = await reduzirImagem(arquivo, lado, qualidade);
    if (foto.length <= 160000) break;
  }
  if (foto.length > 400000) throw new Error("A foto ficou grande demais. Tente outra.");
  const mini = await reduzirImagem(arquivo, 96, 0.6);
  return { foto, mini };
}

function catAviso(texto, cor) {
  const el = document.getElementById("cat-aviso");
  if (!el) return;
  el.style.color = cor || "#555";
  el.textContent = texto || "";
}

function prepararCatalogoPratosAdmin() {
  textoSugestaoAoAbrir = document.getElementById("admin-desc-sugestao").value;
  catalogoEspecialRascunho = null;
  catalogoSugestaoRascunho = null;

  if (!document.getElementById("admin-catalogo-pratos")) {
    const ancora = document.getElementById("admin-desc-especial").parentNode;
    const box = document.createElement("div");
    box.id = "admin-catalogo-pratos";
    box.style.cssText = "background:#fff7e6; border:1px solid #ffd591; border-radius:8px; padding:12px; margin-bottom:15px;";
    box.innerHTML = `
      <h3 style="font-size:1rem; color:#d9381e; margin:0 0 4px 0;">🍽️ Meus Pratos (cadastre com foto)</h3>
      <p style="font-size:0.82rem; color:#555; margin:0 0 10px 0;">Cadastre um prato novo <strong>uma vez só</strong>, com nome, descrição e foto. Ele fica salvo aqui e, nos outros dias, é só clicar em <strong>Usar hoje</strong>.</p>

      <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:6px;">
        <select id="cat-tipo" style="flex:1 1 200px; padding:9px; border:1px solid #ccc; border-radius:4px; font-size:0.9rem;">
          <option value="especial">⭐ Especial do Dia</option>
          <option value="sugestao">👨‍🍳 Sugestão do Chef (R$ 25,00)</option>
        </select>
        <input type="text" id="cat-preco" inputmode="decimal" placeholder="Preço R$ (ex: 38,00)" style="flex:1 1 140px; padding:9px; border:1px solid #ccc; border-radius:4px; font-size:0.9rem;">
      </div>
      <input type="text" id="cat-nome" maxlength="80" placeholder="Nome do prato (ex: Strogonoff de Frango)" style="width:100%; padding:9px; border:1px solid #ccc; border-radius:4px; font-size:0.9rem; margin-bottom:6px;">
      <input type="text" id="cat-desc" maxlength="200" placeholder="Descrição (o que vem no prato)" style="width:100%; padding:9px; border:1px solid #ccc; border-radius:4px; font-size:0.9rem; margin-bottom:6px;">

      <label style="display:block; font-size:0.85rem; font-weight:bold; margin-bottom:4px;">📷 Foto do prato:</label>
      <input type="file" id="cat-foto" accept="image/*" style="width:100%; margin-bottom:6px;">
      <img id="cat-preview" alt="Pré-visualização" style="display:none; width:100%; max-width:300px; height:150px; object-fit:cover; border-radius:8px; border:1px solid #ddd; margin-bottom:6px;">

      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        <button type="button" id="cat-btn-salvar" style="flex:2 1 180px; background:#28a745; color:#fff; border:none; border-radius:4px; padding:10px; font-weight:bold; cursor:pointer;">💾 Salvar prato</button>
        <button type="button" id="cat-btn-cancelar" style="display:none; flex:1 1 90px; background:#6c757d; color:#fff; border:none; border-radius:4px; padding:10px; font-weight:bold; cursor:pointer;">Cancelar</button>
      </div>
      <div id="cat-aviso" style="font-size:0.85rem; margin-top:6px; min-height:1em;"></div>

      <div id="cat-lista" style="margin-top:10px;"></div>
    `;
    ancora.insertAdjacentElement("afterend", box);

    const tipo = document.getElementById("cat-tipo");
    tipo.addEventListener("change", ajustarCampoPrecoCatalogo);
    ["cat-nome", "cat-desc", "cat-preco"].forEach((id) => {
      document.getElementById(id).addEventListener("keydown", (e) => {
        if (e.key === "Enter") e.preventDefault();
      });
    });
    document.getElementById("cat-foto").addEventListener("change", aoEscolherFotoDoPrato);
    document.getElementById("cat-btn-salvar").addEventListener("click", salvarPratoCatalogo);
    document.getElementById("cat-btn-cancelar").addEventListener("click", limparFormularioCatalogo);
    document.getElementById("cat-lista").addEventListener("click", aoClicarListaCatalogo);
    ajustarCampoPrecoCatalogo();
  }

  limparFormularioCatalogo();

  if (!catalogoEscutando) {
    catalogoEscutando = true;
    database.ref("catalogoPratos").on("value", (snap) => {
      catalogoPratos = snap.val() || {};
      renderizarListaCatalogo();
    }, (erro) => {
      catalogoEscutando = false;
      catAviso("Não consegui carregar os pratos salvos: " + erro.message, "#c00");
    });
  } else {
    renderizarListaCatalogo();
  }
}

function ajustarCampoPrecoCatalogo() {
  const tipo = document.getElementById("cat-tipo").value;
  const preco = document.getElementById("cat-preco");
  preco.style.display = tipo === "especial" ? "block" : "none";
  if (tipo === "especial" && !preco.value) preco.value = precoParaCampo(PRECO_ESPECIAL_PADRAO);
}

function limparFormularioCatalogo() {
  catalogoEdicaoId = null;
  catalogoFotoNova = null;
  document.getElementById("cat-tipo").value = "especial";
  document.getElementById("cat-tipo").disabled = false;
  document.getElementById("cat-nome").value = "";
  document.getElementById("cat-desc").value = "";
  document.getElementById("cat-preco").value = precoParaCampo(PRECO_ESPECIAL_PADRAO);
  document.getElementById("cat-foto").value = "";
  const prev = document.getElementById("cat-preview");
  prev.style.display = "none";
  prev.removeAttribute("src");
  document.getElementById("cat-btn-salvar").textContent = "💾 Salvar prato";
  document.getElementById("cat-btn-cancelar").style.display = "none";
  ajustarCampoPrecoCatalogo();
}

async function aoEscolherFotoDoPrato(evento) {
  const arquivo = evento.target.files && evento.target.files[0];
  if (!arquivo) return;
  if (arquivo.type && arquivo.type.indexOf("image/") !== 0) {
    catAviso("Esse arquivo não é uma foto.", "#c00");
    evento.target.value = "";
    return;
  }
  catalogoProcessandoFoto = true;
  catAviso("Preparando a foto...", "#555");
  try {
    catalogoFotoNova = await prepararFotoDoPrato(arquivo);
    const prev = document.getElementById("cat-preview");
    prev.src = catalogoFotoNova.foto;
    prev.style.display = "block";
    catAviso("Foto pronta (" + Math.round(catalogoFotoNova.foto.length * 0.75 / 1024) + " KB). No cardápio ela aparece cortada como na pré-visualização.", "#2e7d32");
  } catch (erro) {
    catalogoFotoNova = null;
    catAviso(erro.message || "Não consegui usar essa foto.", "#c00");
  }
  catalogoProcessandoFoto = false;
}

function salvarPratoCatalogo() {
  if (catalogoSalvando) return;
  if (catalogoProcessandoFoto) {
    catAviso("Espere a foto terminar de carregar e clique de novo.", "#c00");
    return;
  }
  const tipo = document.getElementById("cat-tipo").value === "sugestao" ? "sugestao" : "especial";
  const nome = document.getElementById("cat-nome").value.trim();
  const desc = document.getElementById("cat-desc").value.trim();
  if (nome.length < 2) {
    catAviso("Escreva o nome do prato.", "#c00");
    return;
  }

  let preco = 0;
  if (tipo === "especial") {
    const texto = document.getElementById("cat-preco").value.trim();
    const v = texto ? lerValorEmReais(texto) : PRECO_ESPECIAL_PADRAO;
    if (v === null || v <= 0) {
      catAviso("Preço inválido. Escreva só o valor, por exemplo 38,00.", "#c00");
      return;
    }
    preco = Math.round(v * 100) / 100;
  }

  const anterior = catalogoEdicaoId ? catalogoPratos[catalogoEdicaoId] : null;
  if (!catalogoFotoNova && !anterior) {
    catAviso("Escolha a foto do prato.", "#c00");
    return;
  }

  const id = catalogoEdicaoId || database.ref("catalogoPratos").push().key;
  const meta = {
    tipo: tipo,
    nome: nome,
    desc: desc,
    preco: preco,
    mini: catalogoFotoNova ? catalogoFotoNova.mini : (anterior && anterior.mini) || "",
    criadoEm: (anterior && anterior.criadoEm) || Date.now()
  };
  const gravar = { ["catalogoPratos/" + id]: meta };
  if (catalogoFotoNova) gravar["fotosPratos/" + id] = catalogoFotoNova.foto;

  catalogoSalvando = true;
  document.getElementById("cat-btn-salvar").disabled = true;
  catAviso("Salvando...", "#555");
  database.ref().update(gravar).then(() => {
    if (catalogoFotoNova) cacheFotosCatalogo[id] = catalogoFotoNova.foto;
    const editou = !!catalogoEdicaoId;
    limparFormularioCatalogo();
    catAviso(editou
      ? "Prato atualizado! Se ele está no cardápio de hoje, clique em Usar hoje e depois em Salvar Alterações."
      : "Prato salvo! Ele está na lista abaixo. Clique em Usar hoje quando quiser colocá-lo no cardápio.", "#2e7d32");
  }).catch((erro) => {
    catAviso("Não foi possível salvar: " + erro.message, "#c00");
  }).then(() => {
    catalogoSalvando = false;
    document.getElementById("cat-btn-salvar").disabled = false;
  });
}

function renderizarListaCatalogo() {
  const lista = document.getElementById("cat-lista");
  if (!lista) return;
  const ids = Object.keys(catalogoPratos).sort((a, b) =>
    String(catalogoPratos[a].nome || "").localeCompare(String(catalogoPratos[b].nome || ""), "pt-BR"));
  if (!ids.length) {
    lista.innerHTML = `<p style="font-size:0.85rem; color:#888; margin:0;">Nenhum prato cadastrado ainda.</p>`;
    return;
  }
  lista.innerHTML = `<strong style="font-size:0.9rem;">Pratos salvos:</strong>` + ids.map((id) => {
    const p = catalogoPratos[id];
    const ehEspecial = p.tipo !== "sugestao";
    const mini = typeof p.mini === "string" && p.mini.indexOf("data:image/") === 0
      ? `<img src="${esc(p.mini)}" alt="" style="width:52px; height:52px; object-fit:cover; border-radius:6px; flex:none;">`
      : `<div style="width:52px; height:52px; background:#eee; border-radius:6px; flex:none;"></div>`;
    const etiqueta = ehEspecial ? `⭐ Especial · ${esc(formatarReais(p.preco || PRECO_ESPECIAL_PADRAO))}` : "👨‍🍳 Sugestão do Chef";
    const emUso = (ehEspecial && cardapioDia.especialFotoId === id) || (!ehEspecial && cardapioDia.sugestaoFotoId === id)
      ? ` <span style="background:#28a745; color:#fff; border-radius:10px; padding:1px 7px; font-size:0.72rem;">no cardápio</span>` : "";
    return `
      <div style="display:flex; gap:8px; align-items:center; background:#fff; border:1px solid #eee; border-radius:8px; padding:6px; margin-top:6px;">
        ${mini}
        <div style="flex:1; min-width:0;">
          <div style="font-weight:bold; font-size:0.9rem; overflow-wrap:anywhere;">${esc(p.nome)}${emUso}</div>
          <div style="font-size:0.75rem; color:#666;">${etiqueta}</div>
        </div>
        <div style="display:flex; flex-direction:column; gap:4px; flex:none;">
          <button type="button" data-acao="usar" data-id="${esc(id)}" style="background:#28a745; color:#fff; border:none; border-radius:4px; padding:6px 8px; font-size:0.8rem; font-weight:bold; cursor:pointer;">✅ Usar hoje</button>
          <div style="display:flex; gap:4px;">
            <button type="button" data-acao="editar" data-id="${esc(id)}" style="flex:1; background:#0d6efd; color:#fff; border:none; border-radius:4px; padding:5px; font-size:0.8rem; cursor:pointer;">✏️</button>
            <button type="button" data-acao="excluir" data-id="${esc(id)}" style="flex:1; background:#dc3545; color:#fff; border:none; border-radius:4px; padding:5px; font-size:0.8rem; cursor:pointer;">🗑️</button>
          </div>
        </div>
      </div>`;
  }).join("");
}

function aoClicarListaCatalogo(evento) {
  const botao = evento.target.closest("button[data-acao]");
  if (!botao) return;
  const id = botao.getAttribute("data-id");
  if (!catalogoPratos[id]) return;
  const acao = botao.getAttribute("data-acao");
  if (acao === "usar") usarPratoCatalogo(id);
  if (acao === "editar") editarPratoCatalogo(id);
  if (acao === "excluir") excluirPratoCatalogo(id);
}

function usarPratoCatalogo(id) {
  const p = catalogoPratos[id];
  if (!p) return;
  if (p.tipo === "sugestao") {
    const campo = document.getElementById("admin-desc-sugestao");
    campo.value = p.nome + (p.desc ? ": " + p.desc : "");
    document.getElementById("admin-img-sugestao").value = "";
    const sel = document.getElementById("admin-select-sugestao");
    if (sel) sel.value = "";
    catalogoSugestaoRascunho = { id: id };
    catAviso("✅ \"" + p.nome + "\" escolhida como Sugestão do Chef. Agora clique em Salvar Alterações no fim da tela.", "#2e7d32");
    campo.scrollIntoView({ behavior: "smooth", block: "center" });
  } else {
    const campo = document.getElementById("admin-desc-especial");
    campo.value = p.desc || "";
    document.getElementById("admin-img-especial").value = "";
    document.getElementById("admin-preco-especial").value = precoParaCampo(p.preco || PRECO_ESPECIAL_PADRAO);
    const sel = document.getElementById("admin-select-especial");
    if (sel) sel.value = "-1";
    catalogoEspecialRascunho = { id: id, nome: p.nome };
    catAviso("✅ \"" + p.nome + "\" escolhido como Especial do Dia. Agora clique em Salvar Alterações no fim da tela.", "#2e7d32");
    campo.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  renderizarListaCatalogo();
}

function editarPratoCatalogo(id) {
  const p = catalogoPratos[id];
  if (!p) return;
  limparFormularioCatalogo();
  catalogoEdicaoId = id;
  document.getElementById("cat-tipo").value = p.tipo === "sugestao" ? "sugestao" : "especial";
  document.getElementById("cat-tipo").disabled = true;
  document.getElementById("cat-nome").value = p.nome || "";
  document.getElementById("cat-desc").value = p.desc || "";
  document.getElementById("cat-preco").value = precoParaCampo(p.preco || PRECO_ESPECIAL_PADRAO);
  ajustarCampoPrecoCatalogo();
  document.getElementById("cat-btn-salvar").textContent = "💾 Salvar alterações do prato";
  document.getElementById("cat-btn-cancelar").style.display = "block";
  const prev = document.getElementById("cat-preview");
  if (cacheFotosCatalogo[id]) {
    prev.src = cacheFotosCatalogo[id];
    prev.style.display = "block";
  } else if (p.mini) {
    prev.src = p.mini;
    prev.style.display = "block";
    database.ref("fotosPratos/" + id).once("value").then((snap) => {
      const foto = snap.val();
      if (typeof foto === "string" && foto.indexOf("data:image/") === 0) {
        cacheFotosCatalogo[id] = foto;
        if (catalogoEdicaoId === id && !catalogoFotoNova) prev.src = foto;
      }
    }).catch(() => {});
  }
  catAviso("Editando \"" + p.nome + "\". Para trocar a foto, escolha outra; senão deixe como está.", "#555");
  document.getElementById("cat-nome").scrollIntoView({ behavior: "smooth", block: "center" });
}

function excluirPratoCatalogo(id) {
  const p = catalogoPratos[id];
  if (!p) return;
  const ativo = cardapioDia.especialFotoId === id || cardapioDia.sugestaoFotoId === id;
  const aviso = ativo ? "\n\nEle está no cardápio de hoje: o texto continua, mas a foto sai." : "";
  if (!confirm("Excluir o prato \"" + p.nome + "\" e a foto dele?" + aviso)) return;
  const gravar = { ["catalogoPratos/" + id]: null, ["fotosPratos/" + id]: null };
  if (cardapioDia.especialFotoId === id) gravar["cardapioDia/especialFotoId"] = "";
  if (cardapioDia.sugestaoFotoId === id) gravar["cardapioDia/sugestaoFotoId"] = "";
  database.ref().update(gravar).then(() => {
    delete cacheFotosCatalogo[id];
    if (catalogoEspecialRascunho && catalogoEspecialRascunho.id === id) catalogoEspecialRascunho = null;
    if (catalogoSugestaoRascunho && catalogoSugestaoRascunho.id === id) catalogoSugestaoRascunho = null;
    if (catalogoEdicaoId === id) limparFormularioCatalogo();
    catAviso("Prato excluído.", "#555");
  }).catch((erro) => {
    catAviso("Não foi possível excluir: " + erro.message, "#c00");
  });
}

function aplicarEspecialEscolhido(indice) {
  const especial = BANCO_ESPECIAIS[indice];
  if (!especial) return;
  catalogoEspecialRascunho = null;
  document.getElementById("admin-desc-especial").value = especial.desc;
  document.getElementById("admin-img-especial").value = especial.img;
  const campoPreco = document.getElementById("admin-preco-especial");
  if (campoPreco) campoPreco.value = precoParaCampo(especial.preco || PRECO_ESPECIAL_PADRAO);
}

function alternarModoFeijoada(isFeijoada) {
  const boxBases = document.getElementById("box-bases-dia");
  const boxCarnes = document.getElementById("box-carnes-dia");
  const boxGuarnicoes = document.getElementById("box-guarnicoes-dia");

  if (isFeijoada) {
    boxBases.style.opacity = "0.5";
    boxCarnes.style.opacity = "0.5";
    boxGuarnicoes.style.opacity = "0.5";
    
    document.querySelectorAll('input[name="base-opcao"], input[name="carne-opcao"], input[name="guarnicao-opcao"]').forEach(i => {
      i.checked = false;
      i.disabled = true;
    });
  } else {
    boxBases.style.opacity = "1";
    boxCarnes.style.opacity = "1";
    boxGuarnicoes.style.opacity = "1";

    document.querySelectorAll('input[name="base-opcao"], input[name="carne-opcao"], input[name="guarnicao-opcao"]').forEach(i => {
      i.disabled = false;
    });

    const primeiraBase = document.querySelector('input[name="base-opcao"]');
    if (primeiraBase) primeiraBase.checked = true;
  }
}

function fecharModalMontar() {
  document.getElementById("modal-montar").style.display = "none";
}

function confirmarMontagemMarmita() {
  const opcaoFeijao = document.querySelector('input[name="opcao-feijao"]:checked').value;
  const isFeijoada = (opcaoFeijao === "FEIJOADA COMPLETA");

  let baseSelec = "Arroz Branco";
  let carnesSelec = [];
  let guarnicoesSelec = [];

  if (isFeijoada) {
    baseSelec = "Arroz Branco";
    carnesSelec = ["Feijoada da Casa"];
    guarnicoesSelec = ["Couve refogada", "Farofa da casa", "Torresmo crocante"];
  } else {
    baseSelec = document.querySelector('input[name="base-opcao"]:checked')?.value || "Arroz Branco";
    
    document.querySelectorAll('input[name="carne-opcao"]:checked').forEach(c => {
      let nomeCarne = c.value;
      if (nomeCarne.toLowerCase().includes("panqueca")) {
        const saborP = document.querySelector('input[name="sabor-panqueca-marmita"]:checked')?.value || "Só Frango";
        nomeCarne += ` (${saborP})`;
      }
      carnesSelec.push(nomeCarne);
    });

    guarnicoesSelec = Array.from(document.querySelectorAll('input[name="guarnicao-opcao"]:checked')).map(g => g.value);

    if (carnesSelec.length > marmitaEmSelecao.maxCarnes) {
      alert(`Atencao: A ${marmitaEmSelecao.nome} permite no maximo ${marmitaEmSelecao.maxCarnes} carne(s)!`);
      return;
    }

    if (guarnicoesSelec.length > marmitaEmSelecao.maxGuarnicoes) {
      alert(`Atencao: A ${marmitaEmSelecao.nome} permite no maximo ${marmitaEmSelecao.maxGuarnicoes} acompanhamento(s)!`);
      return;
    }
  }

  const opcaoSaladaEl = document.querySelector('input[name="opcao-salada"]:checked');
  const opcaoSalada = opcaoSaladaEl ? opcaoSaladaEl.value : "SEM SALADA";
  const obs = document.getElementById("obs-marmita").value;
  const adicionaisSelec = Array.from(document.querySelectorAll('input[name="adicional-marmita"]:checked'))
    .map((a) => ADICIONAIS_MARMITA[parseInt(a.value)])
    .filter(Boolean);

  let precoFinalMarmita = marmitaEmSelecao.preco;
  
  if (opcaoFeijao.includes("Pote Separado")) {
    precoFinalMarmita += 3.00;
  }
  
  if (opcaoSalada.includes("+ R$ 1,00")) {
    precoFinalMarmita += 1.00;
  } else if (opcaoSalada.includes("+ R$ 4,00")) {
    precoFinalMarmita += 4.00;
  }

  carnesSelec.forEach(carne => {
    const adicional = carne.match(/\+ R\$ (\d+(?:,\d+)?)/);
    if (adicional) {
      precoFinalMarmita += parseFloat(adicional[1].replace(",", "."));
    }
  });

  adicionaisSelec.forEach((a) => { precoFinalMarmita += a.preco; });

  const itemPronto = {
    nome: isFeijoada ? `${marmitaEmSelecao.nome} (Feijoada Completa)` : marmitaEmSelecao.nome,
    preco: precoFinalMarmita,
    precoBase: marmitaEmSelecao.preco,
    detalhes: {
      feijao: opcaoFeijao,
      base: baseSelec,
      carnes: carnesSelec,
      guarnicoes: guarnicoesSelec,
      salada: opcaoSalada,
      adicionais: adicionaisSelec.map(textoAdicional),
      obs: obs
    },
    qtd: 1
  };

  carrinho.push(itemPronto);
  fecharModalMontar();
  renderizarCarrinho();
}

function adicionarDireto(nome, preco) {
  if (cardapioDia.statusLoja !== "Aberto") {
    alert("Loja fechada!");
    return;
  }

  const bebida = achaBebidaPorNome(nome);
  if (bebida && bebidaEsgotada(bebida)) {
    alert(`${nome} acabou! Escolha outra bebida, por favor.`);
    return;
  }

  carrinho.push({
    nome: nome,
    preco: preco,
    detalhes: null,
    qtd: 1
  });
  renderizarCarrinho();
}

function renderizarCarrinho() {
  const container = document.getElementById("itens-carrinho");
  if (carrinho.length === 0) {
    container.innerHTML = '<p class="carrinho-vazio">Seu carrinho esta vazio. Escolha um prato acima!</p>';
    atualizarTotais();
    return;
  }

  container.innerHTML = "";
  carrinho.forEach((item, idx) => {
    let detalheHtml = "";
    if (item.detalhes) {
      detalheHtml = `
        <div class="detalhes-item-carrinho">
          • ${item.detalhes.feijao}<br>
          • ${item.detalhes.base}<br>
          • Carnes: ${item.detalhes.carnes.join(", ") || "Nenhuma"}<br>
          • Acomp: ${item.detalhes.guarnicoes.join(", ") || "Nenhum"}<br>
          • Salada: ${item.detalhes.salada}
          ${item.detalhes.adicionais?.length ? `<br>• Adicionais: ${item.detalhes.adicionais.join(", ")}` : ''}
          ${item.detalhes.obs ? `<br>• Obs: ${item.detalhes.obs}` : ''}
        </div>
      `;
    }

    container.innerHTML += `
      <div class="item-carrinho">
        <div>
          <strong>${item.nome}</strong>
          ${detalheHtml}
          <small style="color:#d9381e; font-weight:bold;">R$ ${item.preco.toFixed(2).replace('.', ',')}</small>
        </div>
        <div>
          <button onclick="removerItemCarrinho(${idx})" style="background:#dc3545; color:white; border:none; padding:4px 8px; border-radius:4px; cursor:pointer;">Remover</button>
        </div>
      </div>
    `;
  });

  atualizarTotais();
}

function removerItemCarrinho(index) {
  carrinho.splice(index, 1);
  renderizarCarrinho();
}

// ==========================================================================
// TAXA DE ENTREGA POR DISTÂNCIA (calculada na Vercel: api/taxa-entrega.js)
// ==========================================================================
const TAXA_ENTREGA_ATIVA = false;

let taxaEntrega = { status: "parado", valor: 0, km: null, chave: "" };
let cidadeUfCep = { cidade: "", uf: "" };
let timerTaxa = null;
let promessaTaxa = null;

function enderecoParaTaxa() {
  if (!TAXA_ENTREGA_ATIVA) return null;
  const select = document.getElementById("cliente-bairro");
  if (!select || select.value === "Retirada") return null;
  const valor = (id) => ((document.getElementById(id) && document.getElementById(id).value) || "").trim();
  const cep = valor("cliente-cep").replace(/\D/g, "");
  const rua = valor("cliente-rua");
  const numero = valor("cliente-numero");
  if (cep.length !== 8 || !rua || !numero || /^buscando/i.test(rua)) return null;
  let bairro = valor("cliente-bairro-nome");
  if (/^buscando/i.test(bairro)) bairro = "";
  return { cep, rua, numero, bairro, cidade: cidadeUfCep.cidade, uf: cidadeUfCep.uf };
}

function comTempoLimite(promessa, ms) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error("tempo esgotado")), ms);
    promessa.then((v) => { clearTimeout(t); resolve(v); }, (e) => { clearTimeout(t); reject(e); });
  });
}

function agendarCalculoTaxa() {
  clearTimeout(timerTaxa);
  timerTaxa = setTimeout(() => { calcularTaxaEntrega(); }, 700);
}

function calcularTaxaEntrega() {
  const endereco = enderecoParaTaxa();
  if (!endereco) {
    taxaEntrega = { status: "parado", valor: 0, km: null, chave: "" };
    atualizarTotais();
    return Promise.resolve(taxaEntrega);
  }

  const chave = JSON.stringify(endereco);
  if (taxaEntrega.chave === chave && (taxaEntrega.status === "ok" || taxaEntrega.status === "erro")) {
    return Promise.resolve(taxaEntrega);
  }
  if (taxaEntrega.chave === chave && taxaEntrega.status === "calculando" && promessaTaxa) {
    return promessaTaxa;
  }

  taxaEntrega = { status: "calculando", valor: 0, km: null, chave };
  atualizarTotais();

  promessaTaxa = comTempoLimite(
    fetch("/api/taxa-entrega", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(endereco)
    }).then((r) => r.json()),
    10000
  )
    .then((dados) => {
      if (taxaEntrega.chave !== chave) return taxaEntrega;
      taxaEntrega = (dados && dados.ok)
        ? { status: "ok", valor: Number(dados.taxa) || 0, km: dados.km, chave }
        : { status: "erro", valor: 0, km: null, chave };
    })
    .catch(() => {
      if (taxaEntrega.chave === chave) taxaEntrega = { status: "erro", valor: 0, km: null, chave };
    })
    .then(() => {
      atualizarTotais();
      return taxaEntrega;
    });

  return promessaTaxa;
}

function garantirTaxaEntrega() {
  return calcularTaxaEntrega().then((taxa) => {
    const atual = enderecoParaTaxa();
    if (atual && JSON.stringify(atual) !== taxa.chave) return garantirTaxaEntrega();
    return taxa;
  });
}

function atualizarTotais() {
  const subtotal = carrinho.reduce((acc, i) => acc + (i.preco * i.qtd), 0);
  const reais = (v) => `R$ ${v.toFixed(2).replace('.', ',')}`;
  document.getElementById("txt-subtotal").innerText = reais(subtotal);

  const select = document.getElementById("cliente-bairro");
  const entrega = TAXA_ENTREGA_ATIVA && !!select && select.value !== "Retirada";
  const linhaTaxa = document.getElementById("linha-taxa");
  const rotuloTaxa = document.getElementById("rotulo-taxa");
  const valorTaxa = document.getElementById("txt-taxa");

  let taxa = 0;
  let aviso = "";
  if (linhaTaxa) linhaTaxa.style.display = entrega ? "flex" : "none";

  if (entrega && rotuloTaxa && valorTaxa) {
    rotuloTaxa.innerText = "Taxa de entrega:";
    if (taxaEntrega.status === "ok") {
      taxa = taxaEntrega.valor;
      rotuloTaxa.innerText = `Taxa de entrega (${String(taxaEntrega.km).replace(".", ",")} km):`;
      valorTaxa.innerText = taxa > 0 ? reais(taxa) : "Grátis";
    } else if (taxaEntrega.status === "calculando") {
      valorTaxa.innerText = "calculando...";
    } else if (taxaEntrega.status === "erro") {
      valorTaxa.innerText = "a confirmar";
      aviso = " + taxa a confirmar";
    } else {
      valorTaxa.innerText = "informe CEP e número";
    }
  }

  document.getElementById("txt-total").innerText = reais(subtotal + taxa) + aviso;
}

function trocarPagamento() {
  const pagamento = document.getElementById("cliente-pagamento").value;
  const boxTroco = document.getElementById("box-troco");

  if (pagamento === "Dinheiro") {
    boxTroco.style.display = "block";
    boxTroco.innerHTML = `
      <label for="cliente-troco">Precisa de troco para quanto?</label>
      <input type="text" id="cliente-troco" placeholder="Ex: Troco para R$ 50,00">
    `;
  } else if (pagamento === "Marcar na Conta") {
    boxTroco.style.display = "block";
    boxTroco.innerHTML = `
      <label for="cliente-troco">Nome do Titular da Conta *</label>
      <input type="text" id="cliente-troco" placeholder="Ex: Conta do Sr. Joao" required>
    `;
  } else {
    boxTroco.style.display = "none";
  }
}

function finalizarPedido() {
  if (carrinho.length === 0) {
    alert("Adicione pelo menos um prato ao carrinho!");
    return;
  }

  const bebidasQueAcabaram = carrinho.filter((i) => !i.detalhes && achaBebidaPorNome(i.nome) && bebidaEsgotada(achaBebidaPorNome(i.nome)));
  if (bebidasQueAcabaram.length) {
    alert(`Acabou: ${bebidasQueAcabaram.map((i) => i.nome).join(", ")}. Remova do carrinho ou escolha outra bebida.`);
    return;
  }

  const nome = document.getElementById("cliente-nome").value;
  const selectEntrega = document.getElementById("cliente-bairro");
  const isRetirada = (selectEntrega.value === "Retirada");

  const cep = isRetirada ? "" : (document.getElementById("cliente-cep")?.value || "");
  const rua = isRetirada ? "" : (document.getElementById("cliente-rua")?.value || "");
  const numero = isRetirada ? "" : (document.getElementById("cliente-numero")?.value || "");
  const complemento = isRetirada ? "" : (document.getElementById("cliente-complemento")?.value || "");
  const bairroNome = isRetirada ? "" : (document.getElementById("cliente-bairro-nome")?.value || "");
  
  const horarioDesejado = document.getElementById("cliente-horario") ? document.getElementById("cliente-horario").value : "";
  const entregaTexto = isRetirada ? "Retirar no Balcão" : "Entrega a Domicílio";
  const pagamento = document.getElementById("cliente-pagamento").value;
  const campoExtra = document.getElementById("cliente-troco") ? document.getElementById("cliente-troco").value : "";

  if (!nome) {
    alert("Preencha seu nome!");
    return;
  }

  if (!isRetirada && (!cep || !rua || !numero || !bairroNome)) {
    alert("Preencha todos os campos obrigatórios de endereço (CEP, Rua, Número e Bairro)!");
    return;
  }

  if (!horarioDesejado) {
    alert("Por favor, selecione o horário desejado para receber ou retirar seu pedido!");
    return;
  }

  const agora = new Date();
  const [horasPedidas, minutosPedidos] = horarioDesejado.split(":").map(Number);
  
  const tempoPedido = new Date();
  tempoPedido.setHours(horasPedidas, minutosPedidos, 0, 0);

  const diferencaMinutos = Math.round((tempoPedido - agora) / 60000);

  if (diferencaMinutos < 25) { 
    alert(`Atenção: Nosso tempo mínimo de preparo e entrega é de 30 a 40 minutos!\n\nSeu pedido foi feito às ${agora.getHours().toString().padStart(2, '0')}:${agora.getMinutes().toString().padStart(2, '0')}. Por favor, escolha um horário a partir de ${new Date(agora.getTime() + 30*60000).getHours().toString().padStart(2, '0')}:${new Date(agora.getTime() + 30*60000).getMinutes().toString().padStart(2, '0')}.`);
    return;
  }

  if (pagamento === "Marcar na Conta" && !campoExtra) {
    alert("Preencha o nome do titular da conta!");
    return;
  }

  if (finalizandoPedido) return;
  finalizandoPedido = true;
  setTimeout(() => { finalizandoPedido = false; }, 8000);

  Promise.all([garantirTaxaEntrega(), proximoNumeroPedido()]).then(([taxa, numeroPedido]) => {

  const subtotal = carrinho.reduce((acc, i) => acc + (i.preco * i.qtd), 0);

  const taxaOk = !isRetirada && taxa.status === "ok";
  const taxaValor = taxaOk ? taxa.valor : 0;
  const taxaAConfirmar = TAXA_ENTREGA_ATIVA && !isRetirada && !taxaOk;
  const totalFinal = subtotal + taxaValor;
  const kmTexto = taxaOk ? String(taxa.km).replace(".", ",") : "";
  const reais = (v) => `R$ ${v.toFixed(2).replace('.', ',')}`;
  const camposTaxa = TAXA_ENTREGA_ATIVA
    ? { subtotal: subtotal, taxaEntrega: taxaValor, distanciaKm: taxaOk ? taxa.km : null, taxaAConfirmar: taxaAConfirmar }
    : {};

  const novoPedido = {
    id: agoraCorrigido().getTime(),
    data: dataLocalISO(agoraCorrigido()),
    numeroPedido: numeroPedido,
    dataHora: agoraCorrigido().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    nome: nome,
    tipo: entregaTexto,
    enderecoCompleto: isRetirada ? "Retirada no Balcão" : `${rua}, Nº ${numero}${complemento ? ' (' + complemento + ')' : ''} - Bairro ${bairroNome}`,
    horarioDesejado: horarioDesejado,
    pagamento: pagamento + (campoExtra ? ` (${campoExtra})` : ""),
    trocoPara: pagamento === "Dinheiro" ? lerValorEmReais(campoExtra) : null,
    itensResumo: carrinho.map((i) => ({ nome: i.nome, preco: Number(i.precoBase !== undefined ? i.precoBase : i.preco) || 0 })),
    ...camposTaxa,
    total: totalFinal,
    impresso: false,
    itensDetalhados: carrinho.map(item => {
      let det = item.nome;
      if (item.detalhes) {
        det += ` | ${item.detalhes.feijao} | ${item.detalhes.base}`;
        if (item.detalhes.carnes?.length) det += ` | Carnes: ${item.detalhes.carnes.join(", ")}`;
        if (item.detalhes.guarnicoes?.length) det += ` | Acomp: ${item.detalhes.guarnicoes.join(", ")}`;
        if (item.detalhes.salada) det += ` | Salada: ${item.detalhes.salada}`;
        if (item.detalhes.adicionais?.length) det += ` | Adicionais: ${item.detalhes.adicionais.join(", ")}`;
        if (item.detalhes.obs) det += ` | Obs: ${item.detalhes.obs}`;
      }
      return det;
    })
  };

  if (!isRetirada) {
    salvarDadosCliente(nome, cep, rua, numero, complemento, bairroNome, cidadeUfCep.cidade, cidadeUfCep.uf);
  } else {
    salvarDadosCliente(nome, "", "", "", "", "");
  }

  let textoItens = "";
  carrinho.forEach((item, i) => {
    textoItens += `*${i+1}. ${item.nome}* - R$ ${item.preco.toFixed(2).replace('.', ',')}\n`;
    if (item.detalhes) {
      if (item.detalhes.feijao) textoItens += `   - ${item.detalhes.feijao}\n`;
      if (item.detalhes.base) textoItens += `   - ${item.detalhes.base}\n`;
      if (item.detalhes.carnes && item.detalhes.carnes.length > 0) {
        item.detalhes.carnes.forEach(c => textoItens += `   - ${c}\n`);
      }
      if (item.detalhes.guarnicoes && item.detalhes.guarnicoes.length > 0) {
        item.detalhes.guarnicoes.forEach(g => textoItens += `   - ${g}\n`);
      }
      if (item.detalhes.salada) textoItens += `   - Salada: ${item.detalhes.salada}\n`;
      if (item.detalhes.adicionais?.length) textoItens += `   - Adicionais: ${item.detalhes.adicionais.join(", ")}\n`;
      if (item.detalhes.obs) textoItens += `   - Obs: ${item.detalhes.obs}\n`;
    }
    textoItens += `\n`;
  });

  let msg = `*NOVO PEDIDO${numeroPedido ? ' Nº ' + numeroPedido : ''} - ROTISSERIA CASTELLO*\n\n`;
  msg += `*ITENS DO PEDIDO:*\n${textoItens}`;
  msg += `*Tipo de Pedido:* ${entregaTexto}\n`;
  msg += `*Horário Desejado:* *${horarioDesejado}* (Prazo est.: 30-40 min)\n`;
  if (TAXA_ENTREGA_ATIVA && !isRetirada) {
    msg += `*Subtotal:* ${reais(subtotal)}\n`;
    msg += taxaOk
      ? `*Taxa de entrega (${kmTexto} km):* ${taxaValor > 0 ? reais(taxaValor) : "Grátis"}\n`
      : `*Taxa de entrega:* a confirmar\n`;
  }
  msg += `*TOTAL DO PEDIDO:* *${reais(totalFinal)}*${taxaAConfirmar ? " (+ taxa de entrega a confirmar)" : ""}\n\n`;
  msg += `*DADOS DO CLIENTE:*\n`;
  msg += `*Nome:* ${nome}\n`;
  
  if (!isRetirada) {
    msg += `*CEP:* ${cep}\n`;
    msg += `*Endereço:* ${rua}, Nº ${numero}${complemento ? ' (' + complemento + ')' : ''}\n`;
    msg += `*Bairro:* ${bairroNome}\n`;
  }
  
  if (pagamento === "Marcar na Conta") {
    msg += `*Forma de Pagamento:* Marcar na Conta (Titular: ${campoExtra})\n`;
  } else {
    msg += `*Forma de Pagamento:* ${pagamento}\n`;
  }

  if (pagamento === "Dinheiro" && campoExtra) msg += `*Troco para:* ${campoExtra}\n`;
  if (pagamento === "Pix") msg += `\n*Chave Pix (CNPJ):* ${CONFIG.chavePix}\n`;

  const urlWhatsapp = `https://wa.me/${CONFIG.telefoneWhatsapp}?text=${encodeURIComponent(msg)}`;
  
  database.ref("pedidos").push(novoPedido)
    .then(() => {
      finalizandoPedido = false;
      window.location.href = urlWhatsapp;
    })
    .catch((erro) => {
      console.error("Erro ao salvar no relatório:", erro);
      finalizandoPedido = false;
      window.location.href = urlWhatsapp;
    });

  });
}

let finalizandoPedido = false;

function proximoNumeroPedido() {
  const dia = dataLocalISO(agoraCorrigido());
  return new Promise((resolve) => {
    const limite = setTimeout(() => resolve(null), 4000);
    database.ref(`contadores/${dia}`).transaction(
      (atual) => (Number(atual) || 0) + 1,
      (erro, confirmado, snapshot) => {
        clearTimeout(limite);
        if (erro || !confirmado) {
          console.error("Não foi possível gerar o número do pedido:", erro);
          resolve(null);
        } else {
          resolve(snapshot.val());
        }
      }
    );
  });
}

function abrirAdmin() {
  prepararAudio();
  const senha = prompt("Senha do Painel:");
  if (senha === CONFIG.senhaAdmin) {
    ativarAlertaPedidos();
    document.getElementById("admin-status").value = cardapioDia.statusLoja;

    let checkFitAdmin = document.getElementById("admin-check-fit");
    let inputFitDesc = document.getElementById("admin-desc-fit");
    if (!checkFitAdmin) {
      const parent = document.getElementById("admin-status").parentNode;
      
      const labelCheckFit = document.createElement("label");
      labelCheckFit.style.display = "block";
      labelCheckFit.style.marginTop = "12px";
      labelCheckFit.style.marginBottom = "5px";
      labelCheckFit.innerHTML = `<input type="checkbox" id="admin-check-fit"> <strong>Disponibilizar Marmitinha Fit Hoje (R$ 17,50)</strong>`;
      
      const labelDescFit = document.createElement("label");
      labelDescFit.style.display = "block";
      labelDescFit.style.fontSize = "0.85rem";
      labelDescFit.style.marginBottom = "10px";
      labelDescFit.innerHTML = `O que vem na Fit hoje:<br><input type="text" id="admin-desc-fit" style="width:100%; padding:6px; margin-top:3px;" placeholder="Ex: Frango Grelhado, Arroz Integral e Legumes">`;

      parent.appendChild(labelCheckFit);
      parent.appendChild(labelDescFit);
      checkFitAdmin = document.getElementById("admin-check-fit");
      inputFitDesc = document.getElementById("admin-desc-fit");
    }
    checkFitAdmin.checked = cardapioDia.fitAtiva !== false;
    inputFitDesc.value = cardapioDia.fitDesc || "";

    let checkComboPAdmin = document.getElementById("admin-check-combop");
    if (!checkComboPAdmin) {
      const parent = document.getElementById("admin-status").parentNode;
      const labelCheckP = document.createElement("label");
      labelCheckP.style.display = "block";
      labelCheckP.style.marginTop = "10px";
      labelCheckP.style.marginBottom = "8px";
      labelCheckP.innerHTML = `<input type="checkbox" id="admin-check-combop"> <strong>Disponibilizar COMBO DE PANQUECAS Hoje (R$ 30,00)</strong>`;
      
      parent.appendChild(labelCheckP);
      checkComboPAdmin = document.getElementById("admin-check-combop");
    }
    checkComboPAdmin.checked = cardapioDia.comboPanquecaAtivo !== false;

    let checkComboCAdmin = document.getElementById("admin-check-combochar");
    if (!checkComboCAdmin) {
      const parentC = document.getElementById("admin-status").parentNode;
      const labelCheckC = document.createElement("label");
      labelCheckC.style.display = "block";
      labelCheckC.style.marginTop = "10px";
      labelCheckC.style.marginBottom = "8px";
      labelCheckC.innerHTML = `<input type="checkbox" id="admin-check-combochar"> <strong>Disponibilizar COMBO DE CHARUTO Hoje (R$ 30,00)</strong>`;

      parentC.appendChild(labelCheckC);
      checkComboCAdmin = document.getElementById("admin-check-combochar");
    }
    checkComboCAdmin.checked = cardapioDia.comboCharutoAtivo !== false;

    let checkFeijoadaAdmin = document.getElementById("admin-check-feijoada");
    if (!checkFeijoadaAdmin) {
      const parent = document.getElementById("admin-status").parentNode;
      const labelCheckF = document.createElement("label");
      labelCheckF.style.display = "block";
      labelCheckF.style.marginTop = "10px";
      labelCheckF.style.marginBottom = "8px";
      labelCheckF.innerHTML = `<input type="checkbox" id="admin-check-feijoada"> <strong>Disponibilizar FEIJOADA Hoje (Mini R$ 25 / Média R$ 29 / Grande R$ 33)</strong>`;
      
      parent.appendChild(labelCheckF);
      checkFeijoadaAdmin = document.getElementById("admin-check-feijoada");
    }
    checkFeijoadaAdmin.checked = cardapioDia.feijoadaAtiva === true;

    let checkKitFeijoadaAdmin = document.getElementById("admin-check-kit-feijoada");
    if (!checkKitFeijoadaAdmin) {
      const parent = document.getElementById("admin-status").parentNode;
      const labelCheckKit = document.createElement("label");
      labelCheckKit.style.display = "block";
      labelCheckKit.style.marginTop = "10px";
      labelCheckKit.style.marginBottom = "8px";
      labelCheckKit.innerHTML = `<input type="checkbox" id="admin-check-kit-feijoada"> <strong>Disponibilizar KIT FEIJOADA Hoje (Médio R$ 89 / Grande R$ 99)</strong>`;
      
      parent.appendChild(labelCheckKit);
      checkKitFeijoadaAdmin = document.getElementById("admin-check-kit-feijoada");
    }
    checkKitFeijoadaAdmin.checked = cardapioDia.kitFeijoadaAtivo === true;

    let checkSaladaAdmin = document.getElementById("admin-check-salada");
    if (!checkSaladaAdmin) {
      const campoSalada = document.getElementById("admin-desc-salada");
      const parent = campoSalada.parentNode;

      const labelCheck = document.createElement("label");
      labelCheck.style.display = "block";
      labelCheck.style.marginBottom = "8px";
      labelCheck.innerHTML = `<input type="checkbox" id="admin-check-salada"> <strong>Disponibilizar Opções de Salada Hoje</strong>`;
      
      parent.insertBefore(labelCheck, campoSalada);
      checkSaladaAdmin = document.getElementById("admin-check-salada");
    }

    checkSaladaAdmin.checked = cardapioDia.saladaAtiva !== false;
    document.getElementById("admin-desc-salada").value = cardapioDia.saladaDiaDesc || "";

    let checkSugestaoAdmin = document.getElementById("admin-check-sugestao");
    if (!checkSugestaoAdmin) {
      const campoSugestao = document.getElementById("admin-desc-sugestao");
      const parent = campoSugestao.parentNode;

      const labelCheckS = document.createElement("label");
      labelCheckS.style.display = "block";
      labelCheckS.style.marginBottom = "8px";
      labelCheckS.innerHTML = `<input type="checkbox" id="admin-check-sugestao"> <strong>Disponibilizar SUGESTÃO DO CHEF Hoje (R$ 25,00)</strong>`;
      
      parent.insertBefore(labelCheckS, parent.firstChild);
      checkSugestaoAdmin = document.getElementById("admin-check-sugestao");
    }
    checkSugestaoAdmin.checked = cardapioDia.sugestaoAtiva !== false;

    let selectSugestaoAdmin = document.getElementById("admin-select-sugestao");
    if (!selectSugestaoAdmin) {
      const campoSugestao = document.getElementById("admin-desc-sugestao");
      const parent = campoSugestao.parentNode;

      const labelSelectS = document.createElement("label");
      labelSelectS.innerHTML = "<strong>Escolha a Sugestão do Chef:</strong>";
      labelSelectS.style.display = "block";

      selectSugestaoAdmin = document.createElement("select");
      selectSugestaoAdmin.id = "admin-select-sugestao";
      selectSugestaoAdmin.style.marginBottom = "8px";
      selectSugestaoAdmin.onchange = function() {
        if (this.value !== "") {
          document.getElementById("admin-desc-sugestao").value = this.value;
          catalogoSugestaoRascunho = null;
        }
      };

      parent.insertBefore(labelSelectS, campoSugestao);
      parent.insertBefore(selectSugestaoAdmin, campoSugestao);
    }

    selectSugestaoAdmin.innerHTML = `<option value="">-- Selecione uma Sugestao da Lista --</option>`;
    BANCO_SUGESTOES.forEach(s => {
      selectSugestaoAdmin.innerHTML += `<option value="${s}">${s}</option>`;
    });

    document.getElementById("admin-desc-sugestao").value = cardapioDia.sugestaoChef;
    document.getElementById("admin-img-sugestao").value = cardapioDia.sugestaoImg || "";

    let checkEspecialAdmin = document.getElementById("admin-check-especial");
    if (!checkEspecialAdmin) {
      const campoEspecial = document.getElementById("admin-desc-especial");
      const parent = campoEspecial.parentNode;

      const labelCheckE = document.createElement("label");
      labelCheckE.style.display = "block";
      labelCheckE.style.marginTop = "12px";
      labelCheckE.style.marginBottom = "8px";
      labelCheckE.innerHTML = `<input type="checkbox" id="admin-check-especial"> <strong>Disponibilizar ESPECIAL DO DIA Hoje</strong>`;
      
      parent.insertBefore(labelCheckE, parent.firstChild);
      checkEspecialAdmin = document.getElementById("admin-check-especial");
    }
    checkEspecialAdmin.checked = cardapioDia.especialAtivo !== false;

    let selectEspecialAdmin = document.getElementById("admin-select-especial");
    if (!selectEspecialAdmin) {
      const campoEspecial = document.getElementById("admin-desc-especial");
      const parent = campoEspecial.parentNode;
      
      const labelSelect = document.createElement("label");
      labelSelect.innerHTML = "<strong>Escolha o Especial de Hoje:</strong>";
      labelSelect.style.display = "block";
      labelSelect.style.marginTop = "10px";

      selectEspecialAdmin = document.createElement("select");
      selectEspecialAdmin.id = "admin-select-especial";
      selectEspecialAdmin.style.marginBottom = "8px";
      selectEspecialAdmin.onchange = function() {
        aplicarEspecialEscolhido(parseInt(this.value));
      };

      parent.insertBefore(labelSelect, campoEspecial);
      parent.insertBefore(selectEspecialAdmin, campoEspecial);
    }

    selectEspecialAdmin.innerHTML = `<option value="-1">-- Selecione um Especial da Lista --</option>`;
    BANCO_ESPECIAIS.forEach((e, idx) => {
      selectEspecialAdmin.innerHTML += `<option value="${idx}">${e.nome} - ${formatarReais(e.preco || PRECO_ESPECIAL_PADRAO)}</option>`;
    });

    document.getElementById("admin-desc-especial").value = cardapioDia.especialDia;
    document.getElementById("admin-img-especial").value = cardapioDia.especialImg || "";
    document.getElementById("admin-preco-especial").value = precoParaCampo(precoDoEspecialDoDia());

    let boxFeijoesAdmin = document.getElementById("admin-box-feijoes");
    if (!boxFeijoesAdmin) {
      const containerBases = document.getElementById("admin-box-bases");
      const subTitle = document.createElement("h3");
      subTitle.innerHTML = "Feijoes Especiais do Dia:";
      boxFeijoesAdmin = document.createElement("div");
      boxFeijoesAdmin.id = "admin-box-feijoes";
      boxFeijoesAdmin.className = "grid-checkboxes-admin";
      containerBases.parentNode.insertBefore(subTitle, containerBases);
      containerBases.parentNode.insertBefore(boxFeijoesAdmin, containerBases);
    }

    boxFeijoesAdmin.innerHTML = "";
    BANCO_OPCOES.feijoesEspeciais.forEach((f, idx) => {
      const checked = (cardapioDia.feijoesEspeciaisAtivos || []).includes(idx) ? 'checked' : '';
      boxFeijoesAdmin.innerHTML += `<label class="check-item"><input type="checkbox" name="adm-feijao" value="${idx}" ${checked}> ${f}</label>`;
    });

    const boxBases = document.getElementById("admin-box-bases");
    boxBases.innerHTML = "";
    BANCO_OPCOES.bases.forEach((b, idx) => {
      const checked = (cardapioDia.basesAtivas || []).includes(idx) ? 'checked' : '';
      boxBases.innerHTML += `<label class="check-item"><input type="checkbox" name="adm-base" value="${idx}" ${checked}> ${b}</label>`;
    });

    ajustesRascunho = JSON.parse(JSON.stringify(cardapioDia.ajustes || {}));
    ajustesRascunho.carnes = ajustesRascunho.carnes || {};
    ajustesRascunho.guarnicoes = ajustesRascunho.guarnicoes || {};
    edicaoAtual = null;
    renderizarListaBaseAdmin("carnes", true);
    renderizarListaBaseAdmin("guarnicoes", true);
    renderizarEditorAdmin("carnes");
    renderizarEditorAdmin("guarnicoes");

    extrasRascunho = JSON.parse(JSON.stringify(cardapioDia.extras || {}));
    extrasRascunho.carnes = extrasRascunho.carnes || {};
    extrasRascunho.guarnicoes = extrasRascunho.guarnicoes || {};
    renderizarExtrasAdmin("carnes");
    renderizarExtrasAdmin("guarnicoes");

    prepararCatalogoPratosAdmin();

    mudarAbaAdmin('config');
    document.getElementById("modal-admin").style.display = "flex";
  } else if (senha !== null) {
    alert("Senha incorreta!");
  }
}

function fecharAdmin() {
  document.getElementById("modal-admin").style.display = "none";
}

function salvarDadosAdmin(event) {
  event.preventDefault();

  const campoPrecoEspecial = document.getElementById("admin-preco-especial");
  const textoPrecoEspecial = campoPrecoEspecial ? String(campoPrecoEspecial.value || "").trim() : "";
  let precoEspecialNovo = PRECO_ESPECIAL_PADRAO;
  if (textoPrecoEspecial) {
    const v = lerValorEmReais(textoPrecoEspecial);
    if (v === null || v <= 0) {
      alert("Preço do especial inválido. Escreva só o valor, por exemplo 38,00.");
      return;
    }
    precoEspecialNovo = Math.round(v * 100) / 100;
  }

  cardapioDia.statusLoja = document.getElementById("admin-status").value;
  
  const checkFit = document.getElementById("admin-check-fit");
  const inputFit = document.getElementById("admin-desc-fit");
  cardapioDia.fitAtiva = checkFit ? checkFit.checked : true;
  cardapioDia.fitDesc = inputFit ? inputFit.value : "";

  const checkComboP = document.getElementById("admin-check-combop");
  cardapioDia.comboPanquecaAtivo = checkComboP ? checkComboP.checked : true;

  const checkComboC = document.getElementById("admin-check-combochar");
  cardapioDia.comboCharutoAtivo = checkComboC ? checkComboC.checked : true;

  const checkSugestao = document.getElementById("admin-check-sugestao");
  cardapioDia.sugestaoAtiva = checkSugestao ? checkSugestao.checked : true;

  const checkEspecial = document.getElementById("admin-check-especial");
  cardapioDia.especialAtivo = checkEspecial ? checkEspecial.checked : true;

  cardapioDia.feijoadaAtiva = document.getElementById("admin-check-feijoada").checked;
  const checkKitFeijoada = document.getElementById("admin-check-kit-feijoada");
  cardapioDia.kitFeijoadaAtivo = checkKitFeijoada ? checkKitFeijoada.checked : false;

  cardapioDia.saladaAtiva = document.getElementById("admin-check-salada").checked;
  cardapioDia.saladaDiaDesc = document.getElementById("admin-desc-salada").value;
  cardapioDia.sugestaoChef = document.getElementById("admin-desc-sugestao").value;
  cardapioDia.sugestaoImg = document.getElementById("admin-img-sugestao").value;
  
  const selectEspecial = document.getElementById("admin-select-especial");
  const idxEspecial = selectEspecial ? parseInt(selectEspecial.value) : -1;
  if (idxEspecial >= 0) {
    cardapioDia.especialNome = BANCO_ESPECIAIS[idxEspecial].nome;
    cardapioDia.especialFotoId = "";
  } else if (catalogoEspecialRascunho) {
    cardapioDia.especialNome = catalogoEspecialRascunho.nome;
    cardapioDia.especialFotoId = catalogoEspecialRascunho.id;
  }

  if (catalogoSugestaoRascunho) {
    cardapioDia.sugestaoFotoId = catalogoSugestaoRascunho.id;
  } else if (!cardapioDia.sugestaoFotoId) {
    cardapioDia.sugestaoFotoId = "";
  } else if (document.getElementById("admin-desc-sugestao").value !== textoSugestaoAoAbrir) {
    // o dono digitou/escolheu outro texto: a foto do prato antigo não vale mais
    cardapioDia.sugestaoFotoId = "";
  }

  cardapioDia.especialDia = document.getElementById("admin-desc-especial").value;
  cardapioDia.especialImg = document.getElementById("admin-img-especial").value;
  cardapioDia.especialPreco = precoEspecialNovo;

  cardapioDia.feijoesEspeciaisAtivos = Array.from(document.querySelectorAll('input[name="adm-feijao"]:checked')).map(i => parseInt(i.value));
  cardapioDia.basesAtivas = Array.from(document.querySelectorAll('input[name="adm-base"]:checked')).map(i => parseInt(i.value));
  cardapioDia.carnesAtivas = Array.from(document.querySelectorAll('input[name="adm-carne"]:checked')).map(i => parseInt(i.value));
  cardapioDia.guarnicoesAtivas = Array.from(document.querySelectorAll('input[name="adm-guarnicao"]:checked')).map(i => parseInt(i.value));

  sincronizarExtrasDoPainel();
  cardapioDia.extras = extrasRascunho;
  cardapioDia.ajustes = ajustesRascunho;

  database.ref("cardapioDia").set(cardapioDia)
    .then(() => {
      fecharAdmin();
      alert("Cardápio do dia atualizado EM TEMPO REAL para todos os computadores e clientes!");
    })
    .catch((error) => {
      alert("Erro ao salvar na nuvem: " + error.message);
    });
}

function mudarAbaAdmin(aba) {
  const abas = {
    config: ["aba-admin-config", "btn-aba-config", "#d9381e"],
    bebidas: ["aba-admin-bebidas", "btn-aba-bebidas", "#0d6efd"],
    relatorio: ["aba-admin-relatorio", "btn-aba-relatorio", "#28a745"]
  };
  Object.keys(abas).forEach((nome) => {
    const [idDiv, idBtn, cor] = abas[nome];
    document.getElementById(idDiv).style.display = nome === aba ? "block" : "none";
    document.getElementById(idBtn).style.background = nome === aba ? cor : "#6c757d";
  });
  if (aba === "bebidas") renderizarBebidasAdmin();
  if (aba === "relatorio") carregarRelatorioVendas();
}

// ==========================================================================
// RELATÓRIO POR DIA + IMPRESSÃO DE COMANDAS
// ==========================================================================
let refRelatorioAtual = null;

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

function mudarDiaRelatorio(delta) {
  const input = document.getElementById("relatorio-data");
  const [a, m, d] = (input.value || dataLocalISO(new Date())).split("-").map(Number);
  input.value = dataLocalISO(new Date(a, m - 1, d + delta));
  carregarRelatorioVendas();
}

function irParaHojeRelatorio() {
  document.getElementById("relatorio-data").value = dataLocalISO(new Date());
  carregarRelatorioVendas();
}

const DIAS_SEMANA_BR = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];

function dataBRdoISO(iso) {
  const [a, m, d] = String(iso).split("-");
  return `${d}/${m}/${a}`;
}

function diaSemanaDoISO(iso) {
  const [a, m, d] = String(iso).split("-").map(Number);
  return DIAS_SEMANA_BR[new Date(a, m - 1, d).getDay()];
}

function rotuloDoItem(nome) {
  return /^Marmitinha Fit/i.test(String(nome)) ? "Marmitinha Fit" : String(nome);
}

function precoBasePorNome(nome) {
  const n = String(nome);
  const marmita = MARMITAS_TIPOS.find((m) => n === m.nome || n.startsWith(m.nome + " ("));
  if (marmita) return marmita.preco;
  if (/^Marmitinha Fit/i.test(n)) return 17.5;
  if (/^Combo de (Panquecas|Charuto)/i.test(n)) return 30;
  if (/^Kit Feijoada M[eé]dio/i.test(n)) return 89;
  if (/^Kit Feijoada Grande/i.test(n)) return 99;
  const feijoada = PRECOS_FEIJOADA.find((f) => n === nomeFeijoada(f));
  if (feijoada) return feijoada.preco;
  const bebida = achaBebidaPorNome(n);
  return bebida ? bebida.preco : null;
}

function itensDoPedido(p) {
  if (Array.isArray(p.itensResumo) && p.itensResumo.length) {
    return p.itensResumo.map((i) => ({ nome: String(i.nome), preco: Number(i.preco) || 0 }));
  }
  const textos = p.itensDetalhados || (p.itens ? [p.itens] : []);
  return textos.map((t) => {
    const nome = String(t).split(" | ")[0];
    return { nome, preco: precoBasePorNome(nome) };
  });
}

const NOMES_PAGAMENTO_RELATORIO = {
  "Pix": "Pix",
  "Dinheiro": "Dinheiro",
  "Cartao de Debito": "Cartão de débito",
  "Cartao de Credito": "Cartão de crédito",
  "Marcar na Conta": "Na conta (caderneta)"
};
const ORDEM_PAGAMENTOS = ["Pix", "Dinheiro", "Cartão de débito", "Cartão de crédito", "Na conta (caderneta)"];

function nomePagamentoRelatorio(texto) {
  const base = String(texto || "").split(" (")[0].trim() || "Não informado";
  return NOMES_PAGAMENTO_RELATORIO[base] || base;
}

function somarNoGrupo(grupo, chave, valor) {
  grupo[chave] = grupo[chave] || { qtd: 0, total: 0 };
  grupo[chave].qtd += 1;
  grupo[chave].total += valor;
}

function resumirDia(pedidos) {
  const r = { qtd: pedidos.length, total: 0, taxas: 0, pagamentos: {}, tipos: {}, itens: {}, totalItens: 0 };
  pedidos.forEach((p) => {
    const total = Number(p.total) || 0;
    r.total += total;
    r.taxas += Number(p.taxaEntrega) || 0;
    somarNoGrupo(r.pagamentos, nomePagamentoRelatorio(p.pagamento), total);
    somarNoGrupo(r.tipos, /retir/i.test(String(p.tipo || "")) ? "Retirada" : "Entrega", total);
    itensDoPedido(p).forEach((it) => {
      const nome = rotuloDoItem(it.nome);
      const chave = `${nome}|${it.preco === null ? "" : it.preco}`;
      if (!r.itens[chave]) r.itens[chave] = { nome, preco: it.preco, qtd: 0 };
      r.itens[chave].qtd += 1;
      r.totalItens += 1;
    });
  });
  r.ticket = r.qtd ? r.total / r.qtd : 0;

  const ordemMarmita = (nome) => {
    const i = MARMITAS_TIPOS.findIndex((m) => nome === m.nome || nome.startsWith(m.nome + " ("));
    return i === -1 ? 99 : i;
  };
  r.listaItens = Object.values(r.itens).sort((a, b) =>
    ordemMarmita(a.nome) - ordemMarmita(b.nome) || b.qtd - a.qtd || a.nome.localeCompare(b.nome, "pt-BR"));
  return r;
}

function linhasPagamentoRelatorio(r) {
  const nomes = ORDEM_PAGAMENTOS.filter((n) => r.pagamentos[n])
    .concat(Object.keys(r.pagamentos).filter((n) => !ORDEM_PAGAMENTOS.includes(n)));
  const linhas = [];
  nomes.forEach((n) => linhas.push({ nome: n, qtd: r.pagamentos[n].qtd, total: r.pagamentos[n].total }));
  const deb = r.pagamentos["Cartão de débito"], cred = r.pagamentos["Cartão de crédito"];
  if (deb && cred) {
    const i = linhas.findIndex((l) => l.nome === "Cartão de crédito");
    linhas.splice(i + 1, 0, { nome: "CARTÕES (total)", qtd: deb.qtd + cred.qtd, total: deb.total + cred.total, forte: true });
  }
  return linhas;
}

function htmlRelatorioDia(r, iso) {
  const linha = (a, b, forte) => `<div style="display:flex; justify-content:space-between; gap:6px;${forte ? " font-weight:bold;" : ""}"><span>${esc(a)}</span><span>${esc(b)}</span></div>`;
  const sep = `<hr style="border: 0; border-top: 1px dashed #000; margin: 6px 0;">`;
  const titulo = (t) => `<p style="margin-top: 6px;"><strong>${esc(t)}</strong></p>`;
  const reais = formatarReais;

  let h = `
    <div style="font-family: monospace; font-size: 10pt; width: 100%; padding: 2px;">
      <h2 style="text-align:center; font-size: 14pt; margin-bottom: 2px;">ROTISSERIA CASTELLO</h2>
      <p style="text-align:center; font-size: 12pt;"><strong>RELATÓRIO DO DIA</strong></p>
      <p style="text-align:center;">${esc(diaSemanaDoISO(iso))}, ${dataBRdoISO(iso)}</p>
      <p style="text-align:center;">Impresso em ${horaAgora()}</p>
      ${sep}
      ${linha("Vendas (pedidos)", r.qtd, true)}
      ${linha("Total vendido", reais(r.total), true)}
      ${linha("Ticket médio", reais(r.ticket), true)}
      ${r.taxas > 0 ? linha("Taxas de entrega (inclusas)", reais(r.taxas)) : ""}
      ${sep}
      ${titulo("FORMAS DE PAGAMENTO")}
      ${linhasPagamentoRelatorio(r).map((l) => linha(`${l.nome} (${l.qtd})`, reais(l.total), l.forte)).join("")}
      ${sep}
      ${titulo("ENTREGA x RETIRADA")}
      ${["Entrega", "Retirada"].filter((n) => r.tipos[n]).map((n) => linha(`${n} (${r.tipos[n].qtd})`, reais(r.tipos[n].total))).join("")}
      ${sep}
      ${titulo("O QUE SAIU")}
      ${r.listaItens.map((it) => linha(`${it.qtd} x ${it.nome}`, it.preco === null ? "" : reais(it.preco))).join("")}
      <p style="margin-top: 4px;"><strong>Total de itens: ${r.totalItens}</strong></p>
      ${sep}
      <p style="margin-top: 8px;"><strong>ANOTAÇÕES:</strong></p>
      ${LINHAS_ANOTACAO}
    </div>
  `;
  return h;
}

function htmlResumoTela(r) {
  if (!r.qtd) return "";
  const caixa = (titulo, conteudo) => `<div style="background:#fff; border:1px solid #ddd; border-radius:8px; padding:10px;"><strong>${titulo}</strong>${conteudo}</div>`;
  const linha = (a, b, forte) => `<div style="display:flex; justify-content:space-between; gap:8px; border-bottom:1px solid #f1f1f1; padding:3px 0;${forte ? " font-weight:bold;" : ""}"><span>${esc(a)}</span><span>${esc(b)}</span></div>`;
  const pagamentos = linhasPagamentoRelatorio(r).map((l) => linha(`${l.nome} (${l.qtd})`, formatarReais(l.total), l.forte)).join("");
  const itens = r.listaItens.map((it) => linha(`${it.qtd} x ${it.nome}`, it.preco === null ? "" : formatarReais(it.preco))).join("");
  return `<div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:10px; margin-bottom:15px; font-size:0.9rem;">
    ${caixa("💳 Formas de pagamento", pagamentos)}
    ${caixa(`🍱 O que saiu (${r.totalItens} itens)`, itens)}
  </div>`;
}

function imprimirRelatorioDia() {
  const campoData = document.getElementById("relatorio-data");
  const iso = (campoData && campoData.value) || dataLocalISO(new Date());
  const pedidos = Object.values(todosPedidosCache || {});
  if (!pedidos.length) {
    alert("Não há pedidos neste dia para imprimir.");
    return;
  }
  const area = document.getElementById("area-impressao-comanda");
  if (!area) {
    alert("Área de impressão não encontrada no index.html.");
    return;
  }
  area.innerHTML = htmlRelatorioDia(resumirDia(pedidos), iso);
  window.print();
}

function carregarRelatorioVendas() {
  const input = document.getElementById("relatorio-data");
  if (!input.value) input.value = dataLocalISO(new Date());

  const [a, m, d] = input.value.split("-").map(Number);
  const inicioDia = new Date(a, m - 1, d, 0, 0, 0, 0).getTime();
  const fimDia = new Date(a, m - 1, d + 1, 0, 0, 0, 0).getTime() - 1;
  const ehHoje = input.value === dataLocalISO(new Date());

  if (refRelatorioAtual) refRelatorioAtual.off();

  refRelatorioAtual = database.ref("pedidos").orderByChild("id").startAt(inicioDia).endAt(fimDia);

  refRelatorioAtual.on("value", (snapshot) => {
    const containerLista = document.getElementById("lista-historico-pedidos");
    const lista = [];
    todosPedidosCache = {};

    snapshot.forEach((filho) => {
      todosPedidosCache[filho.key] = filho.val();
      lista.push({ key: filho.key, p: filho.val() });
    });
    lista.reverse();

    let totalFaturado = 0;
    containerLista.innerHTML = "";

    if (lista.length === 0) {
      containerLista.innerHTML = `<p style="text-align: center; color: #888; padding: 20px 0;">${ehHoje ? "Nenhum pedido registrado hoje até o momento." : "Nenhum pedido registrado neste dia."}</p>`;
    }

    lista.forEach(({ key, p }) => {
      totalFaturado += Number(p.total) || 0;

      const jaImpresso = p.impresso === true;
      const btnStatusImprimir = jaImpresso
        ? `<span style="display:inline-block; background:#6c757d; color:#fff; padding:6px 12px; border-radius:4px; font-weight:bold; margin-right:6px;">✅ IMPRESSO${p.impressoEm ? " às " + esc(p.impressoEm) : ""}</span><button onclick="reimprimirComandaPedido('${key}')" style="background:#fd7e14; color:#fff; border:none; padding:6px 12px; border-radius:4px; font-weight:bold; cursor:pointer;">🔁 Reimprimir</button>`
        : `<button onclick="imprimirComandaPedido('${key}')" style="background:#28a745; color:#fff; border:none; padding:6px 12px; border-radius:4px; font-weight:bold; cursor:pointer;">🖨️ Imprimir Pedido</button>`;

      const itensStr = p.itensDetalhados
        ? p.itensDetalhados.map(esc).join("<br>• ")
        : esc(p.itens);

      containerLista.innerHTML += `
        <div style="background: ${jaImpresso ? '#f1f1f1' : '#ffffff'}; border: 1px solid #ddd; border-left: 5px solid ${jaImpresso ? '#6c757d' : '#28a745'}; padding: 12px; border-radius: 6px; margin-bottom: 10px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 6px;">
            <strong style="color: #333; font-size: 1rem;">${p.numeroPedido ? `<span style="background:#212529; color:#fff; border-radius:4px; padding:1px 7px; margin-right:6px;">Nº ${esc(p.numeroPedido)}</span>` : ""}⏰ ${esc(p.dataHora)} - ${esc(p.nome)}</strong>
            <span style="background:#28a745; color:white; padding: 3px 8px; border-radius:4px; font-weight:bold;">${formatarReais(p.total)}</span>
          </div>
          <small style="display:block; color:#444; font-size: 0.85rem; margin-bottom: 4px;">• ${itensStr}</small>
          <small style="display:block; color:#666; margin-bottom: 8px;">🛵 ${esc(p.tipo)}${textoTaxaPedido(p)} | 💳 ${esc(p.pagamento)} | 🕒 Entregar às: <strong>${esc(p.horarioDesejado)}</strong></small>
          ${p.enderecoCompleto ? `<small style="display:block; color:#666; margin-bottom: 8px;">📍 ${esc(p.enderecoCompleto)}</small>` : ''}
          ${p.reimpressoes ? `<small style="display:block; color:#b45309; margin-bottom: 6px;">🔁 Reimpresso ${esc(p.reimpressoes)}x${p.ultimaReimpressaoEm ? " (última às " + esc(p.ultimaReimpressaoEm) + ")" : ""}</small>` : ''}
          <div style="text-align: right; margin-top: 5px;">
            ${btnStatusImprimir}
          </div>
        </div>
      `;
    });

    const qtdPedidos = lista.length;
    const ticketMedio = qtdPedidos > 0 ? (totalFaturado / qtdPedidos) : 0;

    document.getElementById("dash-faturamento").innerText = formatarReais(totalFaturado);
    document.getElementById("dash-total-pedidos").innerText = qtdPedidos;
    document.getElementById("dash-ticket-medio").innerText = formatarReais(ticketMedio);

    const caixaResumo = document.getElementById("rel-resumo-dia");
    if (caixaResumo) caixaResumo.innerHTML = htmlResumoTela(resumirDia(lista.map((x) => x.p)));
  });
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

function blocoPagamentoHtml(p) {
  const forma = String(p.pagamento || "");
  const total = Math.round((Number(p.total) || 0) * 100) / 100;

  if (!/^dinheiro/i.test(forma)) {
    return `<p>PAGAMENTO: ${esc(p.pagamento)}</p>
      <p style="font-size: 12pt;"><strong>TOTAL: ${formatarReais(p.total)}</strong></p>`;
  }

  const num = (v) => v.toFixed(2).replace(".", ",");
  const linha = (a, b, forte) => `<div style="display:flex; justify-content:space-between;${forte ? " font-size: 12pt; font-weight: bold;" : ""}"><span>${a}</span><span>${b}</span></div>`;
  const textoTroco = (forma.match(/\((.*)\)/) || [])[1] || "";
  const trocoPara = (p.trocoPara !== undefined && p.trocoPara !== null) ? Number(p.trocoPara) : lerValorEmReais(textoTroco);

  let h = linha("Total", num(total));
  if (trocoPara !== null && trocoPara > total) {
    h += linha("LEVAR TROCO DE:", num(Math.round((trocoPara - total) * 100) / 100));
    h += linha("Total a Receber", num(trocoPara), true);
  } else {
    h += linha("Total a Receber", num(total), true);
    if (textoTroco && trocoPara !== total) h += `<p>OBS. TROCO: ${esc(textoTroco)} (conferir)</p>`;
  }
  h += `<p style="font-size: 14pt; font-weight: bold; margin-top: 4px;">PAGAMENTO EM DINHEIRO</p>`;
  return h;
}

function blocoTaxaHtml(p) {
  if (!/entrega/i.test(String(p.tipo || "")) || (p.subtotal === undefined && !p.taxaAConfirmar)) return "";
  const num = (v) => (Number(v) || 0).toFixed(2).replace(".", ",");
  const linha = (a, b) => `<div style="display:flex; justify-content:space-between;"><span>${a}</span><span>${b}</span></div>`;
  let h = linha("Subtotal", num(p.subtotal));
  if (p.taxaAConfirmar) {
    h += `<p style="font-size: 12pt;"><strong>TAXA DE ENTREGA A CONFIRMAR</strong></p>`;
  } else {
    const km = (p.distanciaKm !== undefined && p.distanciaKm !== null) ? ` (${String(p.distanciaKm).replace(".", ",")} km)` : "";
    h += linha(`Taxa de entrega${km}`, Number(p.taxaEntrega) > 0 ? num(p.taxaEntrega) : "Grátis");
  }
  return h;
}

function textoTaxaPedido(p) {
  if (p.taxaAConfirmar) return " (taxa a confirmar)";
  if (p.distanciaKm !== undefined && p.distanciaKm !== null) {
    return ` (${String(p.distanciaKm).replace(".", ",")} km${Number(p.taxaEntrega) > 0 ? " · taxa R$ " + Number(p.taxaEntrega).toFixed(2).replace(".", ",") : " · sem taxa"})`;
  }
  return "";
}

const LINHAS_ANOTACAO = Array.from({ length: 4 }, () =>
  `<div style="height: 8mm; border-bottom: 1px dotted #000;"></div>`).join("");

function linhasDoItem(texto) {
  const partes = String(texto ?? "").split(" | ");
  const nome = partes[0];
  const dividir = (t) => String(t).split(/,\s*(?![^()]*\))/).map((s) => s.trim()).filter(Boolean);

  const carnes = [], acomp = [], extras = [], semRotulo = [];
  partes.slice(1).forEach((seg) => {
    if (seg.startsWith("Carnes: ")) carnes.push(...dividir(seg.slice(8)));
    else if (seg.startsWith("Acomp: ")) acomp.push(...dividir(seg.slice(7)));
    else if (seg.startsWith("Salada: ")) extras.push(seg);
    else if (seg.startsWith("Adicionais: ")) dividir(seg.slice(12)).forEach((a) => extras.push("+ " + a));
    else if (seg.startsWith("Obs: ")) extras.push("OBS: " + seg.slice(5));
    else semRotulo.push(seg);
  });

  const [feijao, base, ...outros] = semRotulo;
  const linhas = [base, feijao, ...carnes, ...acomp, ...extras, ...outros].filter(Boolean);
  return { nome, linhas };
}

function montarComandaHtml(p, segundaVia) {
  const linha = `<hr style="border: 0; border-top: 1px dashed #000; margin: 6px 0;">`;

  let html = `
    <div style="font-family: monospace; font-size: 10pt; width: 100%; padding: 2px;">
      <h2 style="text-align:center; font-size: 14pt; margin-bottom: 2px;">ROTISSERIA CASTELLO</h2>
      ${p.numeroPedido ? `<p style="text-align:center; font-size: 18pt;"><strong>PEDIDO Nº ${esc(p.numeroPedido)}</strong></p>` : ""}
      ${segundaVia ? `<p style="text-align:center; font-size: 12pt;"><strong>*** 2ª VIA - REIMPRESSÃO ***</strong></p>` : ""}
      ${linha}
      <p style="font-size: 12pt;"><strong>HORÁRIO: ${esc(p.horarioDesejado)}</strong></p>
      <p>PEDIDO EM: ${esc(p.dataHora)}</p>
      <p>CLIENTE: ${esc(p.nome)}</p>
      <p>TIPO: ${esc(p.tipo)}</p>
      ${p.enderecoCompleto ? `<p>END: ${esc(p.enderecoCompleto)}</p>` : ''}
      ${linha}
      <p><strong>ITENS:</strong></p>
  `;

  const itens = p.itensDetalhados || [p.itens];
  // preço de cada item ao lado do nome (ajuda quem monta a conferir o tamanho da marmita)
  const precosItens = itensDoPedido(p).map((x) => x.preco);
  itens.forEach((it, i) => {
    const { nome, linhas } = linhasDoItem(it);
    if (i > 0) html += linha;
    const preco = precosItens.length === itens.length ? precosItens[i] : null;
    html += `<div style="display:flex; justify-content:space-between; gap:6px; margin-top: 6px;"><span><strong>- ${esc(nome)}</strong></span>${preco > 0 ? `<span><strong>${formatarReais(preco)}</strong></span>` : ""}</div>`;
    linhas.forEach((l) => {
      html += `<p style="margin-left: 10px; font-size: 11pt;">${esc(l)}</p>`;
    });
  });

  html += `
      ${linha}
      ${blocoTaxaHtml(p)}
      ${blocoPagamentoHtml(p)}
      ${linha}
      <p style="margin-top: 8px;"><strong>ANOTAÇÕES:</strong></p>
      ${LINHAS_ANOTACAO}
    </div>
  `;
  return html;
}

function horaAgora() {
  return new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

function imprimirComandaPedido(key) {
  const p = todosPedidosCache[key] || pedidosAlerta[key];
  if (!p) return;

  const areaImp = document.getElementById("area-impressao-comanda");
  if (!areaImp) {
    alert("Área de impressão não encontrada no index.html.");
    return;
  }

  areaImp.innerHTML = montarComandaHtml(p, false);
  const hora = horaAgora();

  database.ref(`pedidos/${key}/impresso`).transaction(
    (atual) => (atual === true ? undefined : true),
    (erro, confirmado) => {
      if (erro) {
        console.error("Erro ao travar impressão:", erro);
        window.print();
        return;
      }

      if (!confirmado) {
        database.ref(`pedidos/${key}/impressoEm`).once("value").then((s) => {
          mostrarAvisoImpresso(key, p, s.val());
          alert(`Este pedido já foi impresso${s.val() ? " às " + s.val() : ""}. Para evitar duplicidade, não foi impresso de novo. Se precisar de outra via, use o botão "Reimprimir" no relatório.`);
        });
        return;
      }

      database.ref(`pedidos/${key}`).update({ impressoEm: hora });
      mostrarAvisoImpresso(key, p, hora);
      window.print();
    }
  );
}

function reimprimirComandaPedido(key) {
  const p = todosPedidosCache[key] || pedidosAlerta[key];
  if (!p) return;

  const areaImp = document.getElementById("area-impressao-comanda");
  if (!areaImp) {
    alert("Área de impressão não encontrada no index.html.");
    return;
  }

  const qtd = Number(p.reimpressoes) || 0;
  const aviso = `O pedido${p.numeroPedido ? " Nº " + p.numeroPedido : ""} de ${p.nome} já foi impresso${p.impressoEm ? " às " + p.impressoEm : ""}${qtd ? " (e reimpresso " + qtd + "x)" : ""}.\n\nImprimir uma 2ª via mesmo assim?`;
  if (!confirm(aviso)) return;

  areaImp.innerHTML = montarComandaHtml(p, true);
  const hora = horaAgora();

  database.ref(`pedidos/${key}/reimpressoes`).transaction(
    (n) => (Number(n) || 0) + 1,
    (erro) => {
      if (erro) {
        console.error("Erro ao registrar reimpressão:", erro);
      } else {
        database.ref(`pedidos/${key}`).update({ impresso: true, ultimaReimpressaoEm: hora });
        mostrarAvisoImpresso(key, p, p.impressoEm, hora);
      }
      window.print();
    }
  );
}

// ==========================================================================
// ALERTA SONORO DE NOVOS PEDIDOS
// ==========================================================================
let audioCtx = null;
let alertaAtivo = false;
let pedidosAlerta = {};
let avisosImpressos = {};
const timersAvisos = {};
let intervaloApito = null;

function prepararAudio() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
  } catch (e) {
    console.error("Áudio indisponível:", e);
  }
}

const VOLUME_APITO = 1.0;

function tocarApito() {
  if (!audioCtx) return;
  if (audioCtx.state === "suspended") audioCtx.resume();
  const t0 = audioCtx.currentTime;
  [[880, 0], [1175, 0.3], [880, 0.6]].forEach(([freq, atraso]) => {
    const osc = audioCtx.createOscillator();
    const ganho = audioCtx.createGain();
    osc.type = "square";
    osc.frequency.value = freq;
    ganho.gain.setValueAtTime(0.0001, t0 + atraso);
    ganho.gain.exponentialRampToValueAtTime(VOLUME_APITO, t0 + atraso + 0.03);
    ganho.gain.exponentialRampToValueAtTime(0.0001, t0 + atraso + 0.25);
    osc.connect(ganho);
    ganho.connect(audioCtx.destination);
    osc.start(t0 + atraso);
    osc.stop(t0 + atraso + 0.27);
  });
}

function ativarAlertaPedidos() {
  if (alertaAtivo) return;
  alertaAtivo = true;

  const chip = document.createElement("div");
  chip.id = "chip-alerta-pedidos";
  chip.style.cssText = "position:fixed; bottom:10px; left:10px; z-index:9999998; background:#198754; color:#fff; padding:6px 10px; border-radius:20px; font-size:0.75rem; font-weight:bold; box-shadow:0 2px 8px rgba(0,0,0,0.3);";
  chip.innerHTML = `🔔 Alerta de pedidos ativo <button type="button" onclick="prepararAudio(); tocarApito();" style="margin-left:6px; background:#fff; color:#198754; border:none; border-radius:10px; padding:2px 8px; font-weight:bold; cursor:pointer;">Testar som</button>`;
  document.body.appendChild(chip);

  database.ref("pedidos").orderByKey().limitToLast(1).once("value").then((snap) => {
    let ultimaChave = null;
    snap.forEach((filho) => { ultimaChave = filho.key; });

    let consulta = database.ref("pedidos").orderByKey();
    if (ultimaChave) consulta = consulta.startAt(ultimaChave);

    consulta.on("child_added", (s) => {
      if (s.key === ultimaChave) return;
      novoPedidoAlerta(s.key, s.val());
    });

    consulta.on("child_changed", (s) => {
      if (s.val() && s.val().impresso === true) {
        mostrarAvisoImpresso(s.key, s.val(), s.val().impressoEm, s.val().reimpressoes ? s.val().ultimaReimpressaoEm : null);
      }
    });
  }).catch((erro) => {
    console.error("Erro ao ativar alerta de pedidos:", erro);
    alertaAtivo = false;
    chip.remove();
  });
}

function novoPedidoAlerta(key, p) {
  if (!p || p.impresso === true) return;
  pedidosAlerta[key] = p;
  renderizarAlertas();
  tocarApito();
  atualizarRepeticaoApito();
}

function removerAlerta(key) {
  if (!pedidosAlerta[key]) return;
  delete pedidosAlerta[key];
  renderizarAlertas();
  atualizarRepeticaoApito();
}

function atualizarRepeticaoApito() {
  const pendentes = Object.keys(pedidosAlerta).length;
  if (pendentes > 0 && !intervaloApito) {
    intervaloApito = setInterval(tocarApito, 6000);
  } else if (pendentes === 0 && intervaloApito) {
    clearInterval(intervaloApito);
    intervaloApito = null;
  }
}

function imprimirPedidoDoAlerta(key) {
  imprimirComandaPedido(key);
}

function mostrarAvisoImpresso(key, p, hora, horaReimpressao) {
  delete pedidosAlerta[key];
  const anterior = avisosImpressos[key];
  avisosImpressos[key] = {
    nome: p.nome,
    numeroPedido: p.numeroPedido,
    total: p.total,
    hora: hora || (anterior && anterior.hora) || null,
    reimpresso: horaReimpressao || (anterior && anterior.reimpresso) || null
  };
  clearTimeout(timersAvisos[key]);
  timersAvisos[key] = setTimeout(() => dispensarAvisoImpresso(key), 60000);
  renderizarAlertas();
  atualizarRepeticaoApito();
}

function dispensarAvisoImpresso(key) {
  clearTimeout(timersAvisos[key]);
  delete avisosImpressos[key];
  renderizarAlertas();
}

function renderizarAlertas() {
  let container = document.getElementById("alerta-novos-pedidos");
  if (!container) {
    container = document.createElement("div");
    container.id = "alerta-novos-pedidos";
    container.style.cssText = "position:fixed; top:10px; left:10px; right:10px; max-width:420px; margin-left:auto; z-index:9999999; display:flex; flex-direction:column; gap:8px; max-height:90vh; overflow-y:auto;";
    document.body.appendChild(container);
  }

  const htmlPendentes = Object.keys(pedidosAlerta).map((key) => {
    const p = pedidosAlerta[key];
    const qtdItens = (p.itensDetalhados || []).length;
    return `
      <div style="background:#fff3cd; border:2px solid #fd7e14; border-radius:8px; padding:10px; box-shadow:0 4px 14px rgba(0,0,0,0.35); color:#333;">
        <strong style="display:block;">🔔 Novo pedido${p.numeroPedido ? " Nº " + esc(p.numeroPedido) : ""}! ${esc(p.nome)} - ${formatarReais(p.total)}</strong>
        <small style="display:block; margin:4px 0 8px;">
          ${esc(p.tipo)} | 🕒 para as <strong>${esc(p.horarioDesejado)}</strong>${qtdItens ? ` | ${qtdItens} item(ns)` : ""}
        </small>
        <div style="display:flex; gap:8px;">
          <button type="button" onclick="imprimirPedidoDoAlerta('${key}')" style="flex:2; background:#28a745; color:#fff; border:none; padding:10px; border-radius:6px; font-weight:bold; cursor:pointer;">🖨️ Imprimir</button>
          <button type="button" onclick="removerAlerta('${key}')" style="flex:1; background:#6c757d; color:#fff; border:none; padding:10px; border-radius:6px; cursor:pointer;">Dispensar</button>
        </div>
      </div>`;
  }).join("");

  const htmlImpressos = Object.keys(avisosImpressos).map((key) => {
    const a = avisosImpressos[key];
    return `
      <div style="background:#d1e7dd; border:2px solid #198754; border-radius:8px; padding:10px; box-shadow:0 4px 14px rgba(0,0,0,0.35); color:#0f5132;">
        <strong style="display:block;">${a.reimpresso ? "🔁 REIMPRESSO (2ª via)" : "✅ JÁ IMPRESSO"}${a.numeroPedido ? " Nº " + esc(a.numeroPedido) : ""}: ${esc(a.nome)} - ${formatarReais(a.total)}${a.reimpresso ? " (às " + esc(a.reimpresso) + ")" : (a.hora ? " (às " + esc(a.hora) + ")" : "")}</strong>
        <small style="display:block; margin:4px 0 8px;">${a.reimpresso ? "A 2ª via foi impressa. O pedido continua marcado como impresso." : "Não precisa imprimir de novo."}</small>
        <button type="button" onclick="dispensarAvisoImpresso('${key}')" style="width:100%; background:#198754; color:#fff; border:none; padding:8px; border-radius:6px; font-weight:bold; cursor:pointer;">OK</button>
      </div>`;
  }).join("");

  container.innerHTML = htmlPendentes + htmlImpressos;
}