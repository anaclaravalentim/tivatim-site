import type { Product } from "../types";
import { unsplash, categoryGalleryExtras } from "../lib/images";

function buildGallery(mainPhotoId: string, category: Product["category"]) {
  return [mainPhotoId, ...categoryGalleryExtras[category]].map((id) => unsplash(id, 900, 82));
}

const PHOTO = {
  notebook: "1496181133206-80ce9b88a853",
  monitor: "1593305841991-05c297ba4575",
  ssd: "1597852074816-d933c7d2b988",
  speaker: "1589256469067-ea99122bbdc4",
  smartphone: "1511707171634-5f897ff02aa9",
  board: "1562408590-e32931084e23",
  rack: "1558494949-ef010cbdcc31",
  network: "1606904825846-647eb07f5be2",
};

// Produtos mais vendidos da Tivatim, em ordem de unidades vendidas.
// Fotos provisórias: trocar pelas fotos reais no banco de dados.
export const products: Product[] = [
  {
    id: "p1",
    title: "SSD NVMe M.2 Patriot P300",
    category: "informatica",
    badge: "destaque",
    image: unsplash(PHOTO.ssd),
    gallery: buildGallery(PHOTO.ssd, "informatica"),
    tags: ["ssd", "nvme", "m.2", "512gb", "patriot", "armazenamento"],
    description:
      "SSD M.2 NVMe para atualizar notebooks e computadores, com inicialização e abertura de programas muito mais rápidas que um HD tradicional.",
    specs: [
      { label: "Capacidade", value: "512GB" },
      { label: "Formato", value: "M.2 2280" },
      { label: "Interface", value: "NVMe PCIe Gen 3 x4" },
      { label: "Velocidade de leitura", value: "até 1700MB/s" },
      { label: "Velocidade de gravação", value: "até 1100MB/s" },
    ],
  },
  {
    id: "p2",
    title: "Smartphone Samsung Galaxy A17",
    category: "telefonia",
    badge: "destaque",
    image: unsplash(PHOTO.smartphone),
    gallery: buildGallery(PHOTO.smartphone, "telefonia"),
    tags: ["smartphone", "celular", "samsung", "galaxy", "a17", "4g"],
    description:
      "Smartphone Samsung Galaxy A17 para o dia a dia da equipe e da empresa. Consulte também a versão de 256GB.",
    specs: [
      { label: "Marca", value: "Samsung" },
      { label: "Modelo", value: "Galaxy A17" },
      { label: "Armazenamento", value: "128GB" },
      { label: "Memória RAM", value: "4GB" },
      { label: "Conectividade", value: "4G" },
      { label: "Cor", value: "Preto" },
    ],
  },
  {
    id: "p3",
    title: "Fonte Carregador para Notebook Dell",
    category: "informatica",
    badge: "destaque",
    image: unsplash(PHOTO.notebook),
    gallery: buildGallery(PHOTO.notebook, "informatica"),
    tags: ["fonte", "carregador", "notebook", "dell", "90w"],
    description:
      "Fonte carregadora para notebooks Dell, bivolt automática. Consulte a compatibilidade com o seu modelo e outras fontes para notebook.",
    specs: [
      { label: "Potência", value: "90W" },
      { label: "Conector", value: "4.5 x 3.0mm" },
      { label: "Tensão de entrada", value: "Bivolt" },
      { label: "Cor", value: "Preto" },
    ],
  },
  {
    id: "p4",
    title: "Notebook HP 256R G9",
    category: "informatica",
    badge: "destaque",
    image: unsplash(PHOTO.notebook),
    gallery: buildGallery(PHOTO.notebook, "informatica"),
    tags: ["notebook", "hp", "i5", "16gb", "ssd", "windows 11"],
    description:
      "Notebook HP com processador Intel Core i5 de 13ª geração, 16GB de memória e SSD, indicado para o uso corporativo no dia a dia.",
    specs: [
      { label: "Processador", value: "Intel Core i5 13ª geração" },
      { label: "Memória RAM", value: "16GB" },
      { label: "Armazenamento", value: "256GB SSD" },
      { label: "Tela", value: "15,6\" LCD" },
      { label: "Sistema operacional", value: "Windows 11 Home SL" },
      { label: "Cor", value: "Cinza escuro" },
      { label: "Tensão", value: "Bivolt" },
    ],
  },
  {
    id: "p5",
    title: "Memória RAM DDR4 para Notebook",
    category: "informatica",
    image: unsplash(PHOTO.board),
    gallery: buildGallery(PHOTO.board, "informatica"),
    tags: ["memória", "ram", "ddr4", "notebook", "kingston", "crucial", "sodimm"],
    description:
      "Módulos de memória DDR4 SODIMM para notebook, para dar mais fôlego a equipamentos que já estão em uso. Trabalhamos com Kingston e Crucial.",
    specs: [
      { label: "Tipo", value: "DDR4 SODIMM (notebook)" },
      { label: "Capacidades", value: "8GB e 16GB" },
      { label: "Marcas", value: "Kingston e Crucial" },
      { label: "Frequências", value: "2666MHz e 3200MHz" },
    ],
  },
  {
    id: "p6",
    title: "Monitor Samsung Essential S3",
    category: "informatica",
    image: unsplash(PHOTO.monitor),
    gallery: buildGallery(PHOTO.monitor, "informatica"),
    tags: ["monitor", "samsung", "24", "full hd", "120hz", "hdmi"],
    description:
      "Monitor Samsung de 24 polegadas com taxa de atualização de 120Hz, para trabalho e uso geral com imagem fluida.",
    specs: [
      { label: "Tela", value: "24\" Full HD" },
      { label: "Taxa de atualização", value: "120Hz" },
      { label: "Tempo de resposta", value: "5ms" },
      { label: "Entrada de vídeo", value: "HDMI" },
      { label: "Cor", value: "Preto" },
    ],
  },
  {
    id: "p7",
    title: "Cabo de Rede Patch Cord",
    category: "informatica",
    image: unsplash(PHOTO.network),
    gallery: buildGallery(PHOTO.network, "informatica"),
    tags: ["cabo de rede", "patch cord", "rj45", "cat5e", "rede"],
    description:
      "Patch cord RJ45 de 2 metros para ligar computadores, switches e roteadores na rede da sua empresa.",
    specs: [
      { label: "Categoria", value: "Cat5e" },
      { label: "Conectores", value: "RJ45" },
      { label: "Comprimento", value: "2 metros" },
      { label: "Cor", value: "Azul" },
    ],
  },
  {
    id: "p8",
    title: "SSD SanDisk Plus NVMe M.2",
    category: "informatica",
    image: unsplash(PHOTO.ssd),
    gallery: buildGallery(PHOTO.ssd, "informatica"),
    tags: ["ssd", "sandisk", "1tb", "nvme", "m.2"],
    description:
      "SSD SanDisk Plus de 1TB em formato M.2 NVMe, com bastante espaço e velocidade para notebooks e desktops.",
    specs: [
      { label: "Capacidade", value: "1TB" },
      { label: "Formato", value: "M.2 PCIe NVMe" },
      { label: "Velocidade de leitura", value: "até 3200MB/s" },
      { label: "Velocidade de gravação", value: "até 2500MB/s" },
    ],
  },
  {
    id: "p9",
    title: "Cabo de Rede Furukawa Soho Plus Cat6",
    category: "informatica",
    image: unsplash(PHOTO.rack),
    gallery: buildGallery(PHOTO.rack, "informatica"),
    tags: ["cabo de rede", "furukawa", "cat6", "utp", "305m", "cabeamento"],
    description:
      "Caixa de cabo de rede Furukawa Soho Plus Cat6 para projetos de cabeamento estruturado. Disponível nas cores azul e vermelho.",
    specs: [
      { label: "Marca", value: "Furukawa" },
      { label: "Linha", value: "Soho Plus" },
      { label: "Categoria", value: "Cat6 U/UTP 24AWG" },
      { label: "Comprimento", value: "Caixa com 305 metros" },
      { label: "Cores", value: "Azul e vermelho" },
    ],
  },
  {
    id: "p10",
    title: "Caixa de Som Amplificada Bluetooth e Rádio TRC",
    category: "audio-video",
    image: unsplash(PHOTO.speaker),
    gallery: buildGallery(PHOTO.speaker, "audio-video"),
    tags: ["caixa de som", "amplificada", "bluetooth", "rádio", "120w", "trc"],
    description:
      "Caixa de som amplificada com Bluetooth e rádio, indicada para eventos, treinamentos e ambientes de trabalho.",
    specs: [
      { label: "Marca", value: "TRC" },
      { label: "Potência", value: "120W" },
      { label: "Conectividade", value: "Bluetooth e rádio" },
      { label: "Tensão", value: "127/220V" },
      { label: "Cor", value: "Preto" },
    ],
  },
  {
    id: "p11",
    title: "Switch Gigabit PoE",
    category: "informatica",
    image: unsplash(PHOTO.network),
    gallery: buildGallery(PHOTO.network, "informatica"),
    tags: ["switch", "poe", "gigabit", "rede", "câmeras"],
    description:
      "Switch Gigabit com 4 portas PoE, que alimenta câmeras e outros dispositivos de rede pelo próprio cabo.",
    specs: [
      { label: "Portas PoE", value: "4" },
      { label: "Velocidade", value: "Gigabit (10/100/1000 Mbps)" },
      { label: "Modelo", value: "DS-3E1505P-EI/M" },
    ],
  },
  {
    id: "p12",
    title: "Conversor de Mídia SC/UPC Gigabit Monomodo",
    category: "informatica",
    image: unsplash(PHOTO.rack),
    gallery: buildGallery(PHOTO.rack, "informatica"),
    tags: ["conversor de mídia", "fibra óptica", "monomodo", "gigabit", "sc"],
    description:
      "Conversor de mídia para ligar redes de fibra óptica e cabo de rede, com alcance de até 20km.",
    specs: [
      { label: "Conector", value: "SC/UPC" },
      { label: "Velocidade", value: "Gigabit" },
      { label: "Fibra", value: "Monomodo" },
      { label: "Alcance", value: "até 20km" },
      { label: "Modelo", value: "MC210CS" },
    ],
  },
];
