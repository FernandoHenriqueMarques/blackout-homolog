import type { ImageMetadata } from 'astro';

import cortinas from '../assets/images/produtos/cortinas.jpg';
import persianas from '../assets/images/produtos/persianas.jpg';
import cortinasMotorizadas from '../assets/images/produtos/cortinas-motorizadas.jpg';
import telaSolar from '../assets/images/produtos/tela-solar.jpg';
import persianasExternas from '../assets/images/produtos/persianas-externas.jpg';
import papelDeParede from '../assets/images/produtos/papel-de-parede.jpg';
import toldos from '../assets/images/produtos/toldos.jpg';
import cabeceiras from '../assets/images/produtos/cabeceiras.jpg';
import pisoVinilico from '../assets/images/produtos/piso-vinilico.jpg';
import tapetes from '../assets/images/produtos/tapetes.jpg';
import cortinaHospitalar from '../assets/images/produtos/cortina-hospitalar.jpg';

/*
 * RASCUNHO DE CONTEÚDO — homologação.
 * Trechos com [CONFIRMAR] dependem de informação da loja (preço, prazo, garantia,
 * tecidos/linhas trabalhadas). Em homolog eles aparecem destacados em amarelo.
 * Antes da virada para produção: buscar "[CONFIRMAR]" no projeto e resolver todos.
 */

export type Faq = { pergunta: string; resposta: string };
export type Tipo = { nome: string; descricao: string };

export type Produto = {
  slug: string;
  nome: string;
  /** usado em frases: "orçamento de {assunto}" */
  assunto: string;
  imagem: ImageMetadata;
  imagemAlt: string;
  /** meta description (≤ 160 caracteres) */
  descricaoCurta: string;
  /** frase do card na home */
  chamada: string;
  intro: string[];
  tipos: Tipo[];
  ambientes: string[];
  prazo: string;
  garantia: string;
  faq: Faq[];
  /** schema.org: Product para itens vendidos sob medida, Service quando é mais serviço */
  schemaType: 'Product' | 'Service';
};

const PRAZO_PADRAO =
  'O prazo de produção e instalação é informado no orçamento, depois da medição. [CONFIRMAR prazo médio em dias úteis]';
const GARANTIA_PADRAO =
  'Garantia de [CONFIRMAR] contra defeitos de fabricação e de instalação, conforme o produto e o fabricante.';

export const PRODUTOS: Produto[] = [
  {
    slug: 'cortinas',
    nome: 'Cortinas',
    assunto: 'cortinas',
    imagem: cortinas,
    imagemAlt: 'Cortina sob medida instalada em sala de estar',
    descricaoCurta:
      'Cortinas sob medida em Fortaleza e Mossoró: blackout, linho, voil e wave. Medição no local, confecção e instalação pela equipe Blackout.',
    chamada: 'Blackout, linho, voil e wave — feitas sob medida para cada janela.',
    intro: [
      'As cortinas são a forma mais versátil de controlar luz, privacidade e acústica de um ambiente, e ainda definem boa parte da decoração. Na Blackout, cada cortina é confeccionada sob medida a partir da medição feita no local.',
      'Trabalhamos com tecidos que vão do blackout total, que bloqueia a entrada de luz em quartos e home theaters, até tecidos leves como voil e linho, que filtram a claridade e deixam o ambiente mais aconchegante. [CONFIRMAR tecidos e marcas trabalhados]',
    ],
    tipos: [
      { nome: 'Cortina blackout', descricao: 'Tecido ou forro que bloqueia a luz quase totalmente. Ideal para quartos, salas de TV e ambientes que precisam de escuro durante o dia.' },
      { nome: 'Cortina de linho e tecidos naturais', descricao: 'Caimento elegante e textura natural; filtra a luz sem escurecer o ambiente. [CONFIRMAR]' },
      { nome: 'Cortina de voil', descricao: 'Tecido leve e translúcido, usado sozinho ou em conjunto com blackout (cortina dupla).' },
      { nome: 'Cortina wave e de prega', descricao: 'Acabamentos de trilho que definem o formato das ondas do tecido: wave (ondas contínuas), prega americana, macho, entre outros. [CONFIRMAR acabamentos oferecidos]' },
    ],
    ambientes: ['Quartos', 'Salas de estar e de jantar', 'Home theater', 'Escritórios', 'Hotéis e pousadas'],
    prazo: PRAZO_PADRAO,
    garantia: GARANTIA_PADRAO,
    faq: [
      { pergunta: 'Qual a diferença entre cortina blackout e cortina comum?', resposta: 'A cortina blackout tem um tecido ou forro emborrachado que bloqueia a passagem da luz. A cortina comum (linho, voil, gaze) apenas filtra a claridade. É comum combinar as duas no mesmo trilho.' },
      { pergunta: 'Vocês fazem cortina sob medida?', resposta: 'Sim. Todas as cortinas são confeccionadas sob medida, a partir da medição feita pela nossa equipe no local.' },
      { pergunta: 'Quanto custa uma cortina?', resposta: 'O valor depende da largura e altura do vão, do tecido escolhido e do tipo de trilho ou varão. Por isso o orçamento é feito após a medição. [CONFIRMAR se há valor de referência por metro]' },
    ],
    schemaType: 'Product',
  },
  {
    slug: 'persianas',
    nome: 'Persianas',
    assunto: 'persianas',
    imagem: persianas,
    imagemAlt: 'Persiana instalada em janela de ambiente residencial',
    descricaoCurta:
      'Persianas sob medida em Fortaleza e Mossoró: rolô, double vision, romana e horizontal. Medição, fabricação e instalação com a Blackout.',
    chamada: 'Rolô, double vision, romana e horizontal, com controle preciso da luz.',
    intro: [
      'Persianas são práticas, fáceis de limpar e permitem regular com precisão a entrada de luz. Por isso são a escolha mais comum em apartamentos, escritórios e ambientes corporativos.',
      'A Blackout faz a medição no local, indica o modelo mais adequado para cada janela e cuida da instalação. Os modelos podem ser manuais ou motorizados.',
    ],
    tipos: [
      { nome: 'Persiana rolô', descricao: 'Tecido único que enrola em um tubo superior. Disponível em versões translúcidas, tela solar e blackout.' },
      { nome: 'Persiana double vision', descricao: 'Faixas intercaladas de tecido opaco e translúcido que permitem dosar a luz sem recolher a persiana.' },
      { nome: 'Persiana romana', descricao: 'Recolhe em gomos horizontais de tecido, com visual mais próximo de uma cortina.' },
      { nome: 'Persiana horizontal', descricao: 'Lâminas horizontais de alumínio ou madeira, com ajuste de inclinação. [CONFIRMAR materiais]' },
      { nome: 'Persiana vertical', descricao: 'Lâminas verticais, indicadas para vãos largos e portas de correr. [CONFIRMAR]' },
    ],
    ambientes: ['Salas', 'Quartos', 'Escritórios', 'Salas de reunião', 'Consultórios'],
    prazo: PRAZO_PADRAO,
    garantia: GARANTIA_PADRAO,
    faq: [
      { pergunta: 'Persiana ou cortina: qual escolher?', resposta: 'Persianas ocupam menos espaço, são mais fáceis de limpar e dão controle mais preciso da luz. Cortinas trazem mais aconchego e absorção acústica. Muitos projetos combinam as duas.' },
      { pergunta: 'Qual persiana escurece mais?', resposta: 'A persiana rolô com tecido blackout é a que mais bloqueia a luz. Para escurecimento total, o ideal é que ela seja instalada por dentro do vão ou com sobreposição generosa.' },
      { pergunta: 'Dá para motorizar uma persiana?', resposta: 'Sim. Rolô, double vision e romana podem receber motor, com controle remoto ou automação residencial.' },
    ],
    schemaType: 'Product',
  },
  {
    slug: 'cortinas-motorizadas',
    nome: 'Cortinas Motorizadas',
    assunto: 'cortinas motorizadas',
    imagem: cortinasMotorizadas,
    imagemAlt: 'Cortina motorizada em ambiente moderno',
    descricaoCurta:
      'Cortinas e persianas motorizadas em Fortaleza e Mossoró, com controle remoto, interruptor ou automação. Projeto e instalação Blackout.',
    chamada: 'Abra e feche com controle remoto, interruptor, celular ou assistente de voz.',
    intro: [
      'Cortinas e persianas motorizadas trazem conforto e praticidade: abrem e fecham com um toque no controle remoto, num interruptor de parede ou pelo celular. São especialmente úteis em janelas altas, pé-direito duplo e vãos grandes.',
      'A Blackout dimensiona o motor para o peso e a largura de cada cortina e faz a instalação completa. Os sistemas podem ser integrados a automação residencial. [CONFIRMAR marcas de motor e compatibilidade com Alexa/Google]',
    ],
    tipos: [
      { nome: 'Cortina com trilho motorizado', descricao: 'O motor movimenta os carrinhos no trilho, abrindo e fechando cortinas de tecido.' },
      { nome: 'Persiana motorizada', descricao: 'Motor tubular para persianas rolô, double vision e romana.' },
      { nome: 'Acionamento', descricao: 'Controle remoto, interruptor de parede, aplicativo e integração com automação. [CONFIRMAR opções disponíveis]' },
    ],
    ambientes: ['Salas com pé-direito duplo', 'Quartos', 'Home theater', 'Salas de reunião', 'Auditórios'],
    prazo: PRAZO_PADRAO,
    garantia: 'Garantia do motor de [CONFIRMAR] conforme o fabricante, além da garantia de instalação de [CONFIRMAR].',
    faq: [
      { pergunta: 'Precisa de obra para instalar cortina motorizada?', resposta: 'É preciso um ponto de energia próximo ao trilho ou à persiana. Em muitos casos dá para aproveitar a instalação existente; nossa equipe avalia isso na medição.' },
      { pergunta: 'Funciona com Alexa ou Google Assistente?', resposta: 'Com o módulo adequado, sim. [CONFIRMAR modelos compatíveis]' },
      { pergunta: 'Dá para motorizar uma cortina que eu já tenho?', resposta: 'Depende do trilho e do peso da cortina. Avaliamos na visita técnica. [CONFIRMAR]' },
    ],
    schemaType: 'Product',
  },
  {
    slug: 'tela-solar',
    nome: 'Tela Solar',
    assunto: 'tela solar',
    imagem: telaSolar,
    imagemAlt: 'Persiana de tela solar filtrando a luz do sol',
    descricaoCurta:
      'Tela solar em Fortaleza e Mossoró: reduz calor e claridade sem perder a vista. Persianas rolô e sistemas externos sob medida pela Blackout.',
    chamada: 'Reduz o calor e a claridade sem tirar a vista da janela.',
    intro: [
      'A tela solar é um tecido técnico microperfurado que filtra a radiação do sol, reduz o calor e o ofuscamento, e ainda preserva a vista para o lado de fora. É uma das soluções mais procuradas no clima quente do Ceará e do Rio Grande do Norte.',
      'Pode ser usada em persianas rolô internas ou em sistemas externos, em fachadas e varandas. O fator de abertura (porcentagem de furos) define o equilíbrio entre visibilidade e proteção. [CONFIRMAR fatores de abertura e marcas disponíveis]',
    ],
    tipos: [
      { nome: 'Persiana rolô tela solar', descricao: 'Uso interno, em salas, escritórios e quartos com muita incidência de sol.' },
      { nome: 'Tela solar externa', descricao: 'Instalada do lado de fora da janela ou varanda; barra o calor antes que ele chegue ao vidro.' },
      { nome: 'Fator de abertura', descricao: 'Telas mais fechadas (ex.: 1% a 3%) protegem mais; mais abertas (5% a 10%) dão mais visibilidade. [CONFIRMAR]' },
    ],
    ambientes: ['Salas com sol da tarde', 'Escritórios', 'Varandas', 'Fachadas comerciais', 'Clínicas'],
    prazo: PRAZO_PADRAO,
    garantia: GARANTIA_PADRAO,
    faq: [
      { pergunta: 'Tela solar deixa ver para fora?', resposta: 'Sim. De dia, quem está dentro enxerga o lado de fora, e de fora a visão para dentro fica reduzida. À noite, com luz acesa, o efeito se inverte.' },
      { pergunta: 'Tela solar escurece o ambiente?', resposta: 'Ela reduz a claridade e o ofuscamento, mas não escurece totalmente. Para escuro total, use tecido blackout ou combine os dois.' },
      { pergunta: 'Tela solar reduz o calor?', resposta: 'Sim, ela barra parte da radiação solar. A redução é maior quando a tela é instalada do lado de fora da janela.' },
    ],
    schemaType: 'Product',
  },
  {
    slug: 'persianas-externas',
    nome: 'Persianas Externas',
    assunto: 'persianas externas',
    imagem: persianasExternas,
    imagemAlt: 'Persiana externa instalada em fachada',
    descricaoCurta:
      'Persianas externas em Fortaleza e Mossoró para fachadas, varandas e áreas gourmet. Proteção contra sol, vento e chuva, sob medida.',
    chamada: 'Proteção contra sol, vento e chuva em varandas, fachadas e áreas gourmet.',
    intro: [
      'Persianas externas protegem varandas, áreas gourmet e fachadas contra sol, vento e chuva, sem fechar o ambiente de forma permanente. Quando recolhidas, praticamente desaparecem.',
      'São fabricadas com materiais resistentes ao tempo e podem ser manuais ou motorizadas. A Blackout avalia a exposição ao vento e ao sol do local para indicar o sistema certo. [CONFIRMAR modelos e materiais]',
    ],
    tipos: [
      { nome: 'Rolô externo com tela solar', descricao: 'Tela técnica resistente a UV, guiada por cabos ou trilhos laterais.' },
      { nome: 'Persiana externa motorizada', descricao: 'Acionamento por controle remoto, ideal para vãos grandes.' },
      { nome: 'Fechamento de varanda', descricao: 'Proteção para varandas e áreas gourmet, mantendo ventilação. [CONFIRMAR]' },
    ],
    ambientes: ['Varandas', 'Áreas gourmet', 'Fachadas', 'Coberturas', 'Restaurantes'],
    prazo: PRAZO_PADRAO,
    garantia: GARANTIA_PADRAO,
    faq: [
      { pergunta: 'Persiana externa aguenta chuva e vento?', resposta: 'Ela é feita com materiais próprios para área externa. Em ventos fortes, o recomendado é recolher a persiana. Sistemas com guias laterais resistem melhor ao vento.' },
      { pergunta: 'Precisa de autorização do condomínio?', resposta: 'Em apartamentos, alterações na fachada costumam depender das regras do condomínio. Vale consultar o síndico antes; podemos ajudar com as informações técnicas do produto.' },
    ],
    schemaType: 'Product',
  },
  {
    slug: 'papel-de-parede',
    nome: 'Papel de Parede',
    assunto: 'papel de parede',
    imagem: papelDeParede,
    imagemAlt: 'Parede revestida com papel de parede decorativo',
    descricaoCurta:
      'Papel de parede em Fortaleza e Mossoró: catálogos com estampas, texturas e vinílicos laváveis, com aplicação feita pela Blackout.',
    chamada: 'Estampas, texturas e vinílicos laváveis, com aplicação profissional.',
    intro: [
      'O papel de parede muda a cara de um ambiente em pouco tempo e sem a sujeira de uma reforma. Nos showrooms da Blackout você consulta catálogos com estampas, texturas, listras e efeitos de materiais como linho, cimento e madeira.',
      'Além da venda, fazemos a medição da parede e a aplicação. [CONFIRMAR marcas e catálogos disponíveis]',
    ],
    tipos: [
      { nome: 'Papel de parede vinílico', descricao: 'Mais resistente à umidade e lavável; indicado para áreas de uso intenso.' },
      { nome: 'Papel de parede texturizado', descricao: 'Imita materiais como linho, palha, cimento queimado e madeira.' },
      { nome: 'Papel infantil e temático', descricao: 'Estampas para quartos de crianças e ambientes lúdicos. [CONFIRMAR]' },
    ],
    ambientes: ['Salas', 'Quartos', 'Quartos infantis', 'Halls e corredores', 'Escritórios e lojas'],
    prazo: 'A aplicação é agendada depois da compra, conforme disponibilidade do material. [CONFIRMAR prazo médio]',
    garantia: GARANTIA_PADRAO,
    faq: [
      { pergunta: 'Quantos rolos de papel de parede eu preciso?', resposta: 'Depende da área da parede, do tamanho do rolo e do encaixe da estampa. Na medição calculamos a quantidade exata para evitar sobras ou falta de material.' },
      { pergunta: 'Papel de parede pode ir na cozinha ou no banheiro?', resposta: 'Modelos vinílicos laváveis podem ser usados em áreas com alguma umidade, longe do contato direto com água.' },
      { pergunta: 'Vocês aplicam o papel de parede?', resposta: 'Sim, nossa equipe faz a aplicação. [CONFIRMAR se a aplicação é cobrada à parte]' },
    ],
    schemaType: 'Product',
  },
  {
    slug: 'toldos',
    nome: 'Toldos',
    assunto: 'toldos',
    imagem: toldos,
    imagemAlt: 'Toldo instalado em área externa',
    descricaoCurta:
      'Toldos sob medida em Fortaleza e Mossoró para casas, varandas e comércios: retráteis, fixos e de braço articulado. Projeto e instalação Blackout.',
    chamada: 'Sombra para varandas, fachadas e comércios: retráteis, fixos e articulados.',
    intro: [
      'Toldos criam sombra e protegem do sol e da chuva em varandas, quintais, garagens e fachadas comerciais, aumentando a área útil do imóvel.',
      'A Blackout projeta o toldo de acordo com o tamanho do vão e o uso do espaço, e faz a instalação completa. Podem ser manuais ou motorizados. [CONFIRMAR lonas e estruturas disponíveis]',
    ],
    tipos: [
      { nome: 'Toldo retrátil de braço articulado', descricao: 'Abre e recolhe conforme a necessidade; pode ser motorizado.' },
      { nome: 'Toldo fixo', descricao: 'Estrutura permanente para cobertura de entradas, janelas e garagens. [CONFIRMAR]' },
      { nome: 'Toldo cortina', descricao: 'Desce na vertical, protegendo janelas e varandas do sol lateral. [CONFIRMAR]' },
    ],
    ambientes: ['Varandas', 'Fachadas de lojas', 'Quintais e áreas de lazer', 'Garagens', 'Restaurantes e cafés'],
    prazo: PRAZO_PADRAO,
    garantia: GARANTIA_PADRAO,
    faq: [
      { pergunta: 'Toldo retrátil pode ficar aberto com vento?', resposta: 'Com vento forte o recomendado é recolher. Toldos motorizados podem receber sensor de vento que recolhe automaticamente. [CONFIRMAR disponibilidade]' },
      { pergunta: 'Qual lona dura mais?', resposta: 'Lonas acrílicas e de PVC de boa gramatura têm maior durabilidade e resistência a UV. [CONFIRMAR lonas trabalhadas]' },
    ],
    schemaType: 'Product',
  },
  {
    slug: 'cabeceiras',
    nome: 'Cabeceiras',
    assunto: 'cabeceiras',
    imagem: cabeceiras,
    imagemAlt: 'Cabeceira estofada sob medida em quarto',
    descricaoCurta:
      'Cabeceiras estofadas sob medida em Fortaleza e Mossoró, em tecidos e formatos que combinam com cortinas e papel de parede do quarto.',
    chamada: 'Estofadas e sob medida, combinando com o resto do quarto.',
    intro: [
      'A cabeceira é o ponto focal do quarto. Feita sob medida, ela pode ocupar toda a parede da cama, combinar com as cortinas e o papel de parede, e deixar o ambiente mais confortável.',
      'A Blackout produz cabeceiras estofadas em diversos tecidos e formatos, para camas de solteiro a king. [CONFIRMAR modelos, tecidos e se a produção é própria]',
    ],
    tipos: [
      { nome: 'Cabeceira estofada lisa', descricao: 'Visual limpo e moderno.' },
      { nome: 'Cabeceira em módulos ou gomos', descricao: 'Painéis estofados que podem cobrir toda a parede. [CONFIRMAR]' },
      { nome: 'Cabeceira com capitonê', descricao: 'Acabamento clássico com botões. [CONFIRMAR]' },
    ],
    ambientes: ['Quartos de casal', 'Quartos de solteiro', 'Hotéis e pousadas'],
    prazo: PRAZO_PADRAO,
    garantia: GARANTIA_PADRAO,
    faq: [
      { pergunta: 'A cabeceira é feita sob medida?', resposta: 'Sim, a largura e a altura são definidas de acordo com a cama e a parede. [CONFIRMAR]' },
      { pergunta: 'Posso escolher o tecido?', resposta: 'Sim, há opções de tecidos e cores no showroom. [CONFIRMAR]' },
    ],
    schemaType: 'Product',
  },
  {
    slug: 'piso-vinilico',
    nome: 'Piso Vinílico',
    assunto: 'piso vinílico',
    imagem: pisoVinilico,
    imagemAlt: 'Piso vinílico com acabamento amadeirado',
    descricaoCurta:
      'Piso vinílico em Fortaleza e Mossoró: instalação rápida, conforto térmico e acústico, visual de madeira. Venda e instalação pela Blackout.',
    chamada: 'Visual de madeira, conforto acústico e instalação rápida, sem quebra-quebra.',
    intro: [
      'O piso vinílico une visual de madeira, conforto ao caminhar e redução de ruído. A instalação é rápida e geralmente pode ser feita sobre o piso existente, sem quebra-quebra.',
      'A Blackout vende e instala piso vinílico em réguas e mantas. [CONFIRMAR tipos (colado / clicado), marcas e espessuras]',
    ],
    tipos: [
      { nome: 'Piso vinílico colado', descricao: 'Réguas finas coladas sobre contrapiso nivelado.' },
      { nome: 'Piso vinílico clicado', descricao: 'Encaixe entre réguas, sem cola; instalação ainda mais rápida.' },
      { nome: 'Rodapés e acabamentos', descricao: 'Rodapés e perfis para arremate. [CONFIRMAR]' },
    ],
    ambientes: ['Quartos', 'Salas', 'Escritórios', 'Lojas', 'Clínicas'],
    prazo: PRAZO_PADRAO,
    garantia: GARANTIA_PADRAO,
    faq: [
      { pergunta: 'Pode instalar piso vinílico sobre cerâmica?', resposta: 'Na maioria dos casos sim, desde que o piso esteja firme e nivelado. Rejuntes muito fundos podem precisar de regularização. Avaliamos na medição.' },
      { pergunta: 'Piso vinílico pode molhar?', resposta: 'Pode ser limpo com pano úmido, mas não é indicado para áreas com água em excesso, como boxe de banheiro.' },
    ],
    schemaType: 'Product',
  },
  {
    slug: 'tapetes',
    nome: 'Tapetes',
    assunto: 'tapetes',
    imagem: tapetes,
    imagemAlt: 'Tapete decorativo em sala de estar',
    descricaoCurta:
      'Tapetes em Fortaleza e Mossoró: modelos prontos e sob medida para salas, quartos e escritórios, nos showrooms da Blackout.',
    chamada: 'Prontos ou sob medida, para fechar a decoração do ambiente.',
    intro: [
      'O tapete delimita espaços, traz conforto e ajuda a absorver ruídos. Nos showrooms da Blackout você encontra opções para salas, quartos e escritórios.',
      '[CONFIRMAR se há tapetes sob medida, materiais (sisal, algodão, sintéticos) e marcas]',
    ],
    tipos: [
      { nome: 'Tapetes para sala', descricao: 'Tamanhos para delimitar estar e jantar.' },
      { nome: 'Tapetes para quarto', descricao: 'Peças e passadeiras ao redor da cama.' },
      { nome: 'Tapetes sob medida', descricao: '[CONFIRMAR]' },
    ],
    ambientes: ['Salas de estar', 'Quartos', 'Escritórios', 'Halls'],
    prazo: '[CONFIRMAR prazo para tapetes sob medida e pronta entrega]',
    garantia: GARANTIA_PADRAO,
    faq: [
      { pergunta: 'Qual o tamanho certo de tapete para a sala?', resposta: 'Como regra geral, o tapete deve ficar sob pelo menos os pés da frente do sofá e das poltronas, unindo o conjunto.' },
    ],
    schemaType: 'Product',
  },
  {
    slug: 'cortina-hospitalar',
    nome: 'Cortina Hospitalar',
    assunto: 'cortina hospitalar',
    imagem: cortinaHospitalar,
    imagemAlt: 'Cortina hospitalar divisória em quarto de hospital',
    descricaoCurta:
      'Cortinas hospitalares divisórias em Fortaleza e Mossoró para hospitais, clínicas e consultórios, com trilhos e tecidos próprios para saúde.',
    chamada: 'Divisórias para hospitais, clínicas e consultórios, com tecidos próprios.',
    intro: [
      'Cortinas hospitalares separam leitos e áreas de atendimento garantindo privacidade ao paciente. Precisam de tecidos fáceis de higienizar e trilhos que permitam correr a cortina com uma mão.',
      'A Blackout atende hospitais, clínicas e consultórios, incluindo projetos corporativos de maior escala. [CONFIRMAR tecidos (antichamas, antimicrobianos) e normas atendidas]',
    ],
    tipos: [
      { nome: 'Cortina divisória de leito', descricao: 'Trilho no teto em formato reto, L ou U, com tecido e tela superior para ventilação.' },
      { nome: 'Tecidos técnicos', descricao: 'Opções laváveis e com tratamento antichamas ou antimicrobiano. [CONFIRMAR]' },
      { nome: 'Persianas para áreas de saúde', descricao: 'Persianas de fácil limpeza para consultórios e quartos. [CONFIRMAR]' },
    ],
    ambientes: ['Hospitais', 'Clínicas', 'Consultórios', 'Laboratórios', 'Pronto-atendimentos'],
    prazo: PRAZO_PADRAO,
    garantia: GARANTIA_PADRAO,
    faq: [
      { pergunta: 'Vocês atendem hospitais e empresas?', resposta: 'Sim. A Blackout atende projetos corporativos e hospitalares e tem clientes como Unimed. [CONFIRMAR se pode citar clientes]' },
      { pergunta: 'Como é feita a higienização da cortina hospitalar?', resposta: 'Os tecidos próprios para saúde podem ser lavados conforme as orientações do fabricante e os protocolos da instituição. [CONFIRMAR]' },
    ],
    schemaType: 'Product',
  },
];

export const getProduto = (slug: string) => PRODUTOS.find((p) => p.slug === slug);
