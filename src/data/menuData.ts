export type CategoryFilterId =
  | 'all'
  | 'tacos-extras'
  | 'cortes'
  | 'entradas'
  | 'bebidas';

export interface MenuItem {
  id: string;
  name: string;
  orderLabel?: string;
  price: number | null;
  priceDisplay?: string;
  categoryLabel: string;
  variants?: string[];
  featured?: boolean;
}

export interface ShowcaseMedia {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
  priceTag?: string;
  fallbackLabel: string;
}

export const RESTAURANT_INFO = {
  name: 'Asadero del Valle',
  tagline: 'Tacos, Cortes y Más',
  schedule: 'De 6 a 11 PM',
  deliveryBadge: 'Servicio a Domicilio',
  phoneDisplay: '644 417 6364',
  phoneHref: 'tel:6444176364',
  whatsappDisplay: '644 259 7675',
  whatsappNumber: '526442597675',
  whatsappHref: 'https://wa.me/526442597675',
  logoUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrBBrwF1cdyTFau-5lDZeE4_XIXr39pNT0V1zwA5FqgnnBNNf9vro2PV9iUQt2hyF_D0J7vlLPFVCefnKTLKVXPwQp_ogX1MCP4H-ma55UClSWYMoelqSZZjgXgtOj-CjFjfgqLegvyBw5djeTYvYor6ZX31J0njSn-5C0O23QElbVlhC6Vzajq-DmHb4Oqtfv5prsQ7LyawEKs6r62LH281-WfQcbW5rfE5TIzXKf6B6BxDP3pLNA',
};

export const HERO_MEDIA: { left: ShowcaseMedia; right: ShowcaseMedia } = {
  left: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrD4E7j_84tLdI19baHwvLblQf1MnVXyj80MVE6JxyxsBkHV1y3953C2pLzWQNzdFPTWrsNCOdQmLolgT-VcbfIEdJxjl0F3SU-XPY_fTr3M71VLiwWcCQRTZH2bvO2XLuOhCJJgMBAINFh_Nr-P22UxzPMvpCOYobj14vns0G-Muuw1rSh80QeuRwFXzWigcrOxYxJZx4pgfdXFvaugi9_q-YO8VD-ujBVsyJRm-_KhWCT4y0_cDQB1ccND',
    alt: 'Tacos al carbón en tabla de madera con pico de gallo',
    title: 'Tacos de Asadero',
    priceTag: 'Desde $100',
    fallbackLabel: 'Tacos al Carbón',
  },
  right: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCC8P8sdYQs_v8lLK3ZH3ejYV9YbgANod04xrkph8IOSPYXSYaB2gk5fQd_DQ6WYNuhslMkQ1zGapPUA42OLfFkw95H09XPG1MNV3QKSAIZGll0Ho8zOYjdBTcNrCDEbbL13SmKca5uhZKvMfNgoa2qv0dJ4xhkyzYJmAmcOQSVwk6G04ALO-E5xi_U7zSLl5ecdYCj4OvI4fPHkwq3cB4jSrU0tjTlZjn7W35rR2QRoEI2uCdwec5P87IyUQ',
    alt: 'Cortes finos al carbón en sartén de hierro',
    title: 'Cortes Finos y Rib Eye',
    priceTag: 'Desde $130',
    fallbackLabel: 'Cortes Finos',
  },
};

export const SECTION_MEDIA = {
  lorenzaCostra: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrBFGBHKgX9cLjU0Hqv2gCaRG_TAbk1Z2QarcgLWpSGjjlxJLIehZrYzNiRJSzceMzW7BbB4UUR3eMoMyns-JBLqARtv0ZQbOKogyGl3Vur-qd9L35wzSFPu8X1vZnd_cjz-dI23x0LcDXD7FgI9ras4nrUQ1--DXPp07HJka_y5ZvN3AlhOPBZzKVhfz45C1l7bbYmCLxIc4P6qaw8cChj8z-ATaHaP5nNlRovhtMnSfb-anbR7ctUSDVPZmRm_',
    alt: 'Lorenza, Costra y Chorreada con salsas verde y roja',
    title: 'Lorenzas, Costras y Chorreadas',
    subtitle:
      'Tortilla dorada al carbón, queso gratinado, carne asada y salsas de la casa.',
    fallbackLabel: 'Lorenzas y Costras',
  },
  cortesFinos: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCC8P8sdYQs_v8lLK3ZH3ejYV9YbgANod04xrkph8IOSPYXSYaB2gk5fQd_DQ6WYNuhslMkQ1zGapPUA42OLfFkw95H09XPG1MNV3QKSAIZGll0Ho8zOYjdBTcNrCDEbbL13SmKca5uhZKvMfNgoa2qv0dJ4xhkyzYJmAmcOQSVwk6G04ALO-E5xi_U7zSLl5ecdYCj4OvI4fPHkwq3cB4jSrU0tjTlZjn7W35rR2QRoEI2uCdwec5P87IyUQ',
    alt: 'Cortes finos Rib Eye y Cabrería al carbón',
    title: 'Cortes Finos al Carbón',
    subtitle:
      'Rib Eye, Cabrería y Short-Rib asados a las brasas con guarniciones tradicionales.',
    fallbackLabel: 'Rib Eye y Cabrería',
  },
  tuetanosEntradas: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrCZXNwBFPutxcpK2yUIjC1rHbfi4oySX9d0AHVyZP1Bck_AtWXooXgtVvvI_etI06vImifm4let5Iwgry2Xsqz01YgdhMQp9fmXYXOmXPII0TGQAP_NdoZVWBwYSwmFWYLsy9-fAIBC2iBet1_xpPzTDeUykHsChphVGIM58YsdniJZ1Kt1MtytCJJihEoUM2WfrLlnDSwRF2GYMcRWo5a60Pm-T_eTbqbSlQLcieVvlgimwmt2XSQmUIbgKlT2In_9',
    alt: 'Orden de tuétanos asados sobre tortillas de maíz',
    title: 'Tuétanos, Panela y Queso Fundido',
    subtitle:
      'Entradas calientes directo de las brasas, ideales para abrir apetito en la mesa.',
    fallbackLabel: 'Tuétanos y Queso Fundido',
  },
  bebidasCervezas: {
    src: 'https://lh3.googleusercontent.com/aida/ALJJyrC-NKRXS7rNW6D2kjPUq3F4VzyrJWz8kPmijn5BwidW8B4di2kXn8j8hVbTCmnUnOzCWh7wJxPeIOFy76TeL7ax7Hp_5mE_GnyXbBFTb74YiVGQomeGju1JCL4y3CnJcoMc-wSt2t-ROEhQ5PwynM8RpVaio3wi2KUf03WDnLZZRU-ScDU5LdrhoXqN0quXQNiVJ3GS44hUO05Z_UOw0nN5bvIy6tUA74Bzde1vj7wfONs1A2Cjq9Dk-jnryGS1aXc',
    alt: 'Cervezas frías y bebidas en Asadero del Valle',
    title: 'Cerveza Fría y Destilados',
    subtitle:
      'Acompaña tus cortes con cerveza bien fría, aguas frescas de sabor o shots de Bacanora y Tequila.',
    fallbackLabel: 'Cervezas y Destilados',
  },
};

export const FILTER_TABS: { id: CategoryFilterId; label: string }[] = [
  { id: 'all', label: 'Todo el Menú' },
  { id: 'tacos-extras', label: 'Tacos, Extras y Postres' },
  { id: 'cortes', label: 'De Corte, Costillas y Cortes Finos' },
  { id: 'entradas', label: 'Entradas y Queso Fundido' },
  { id: 'bebidas', label: 'Bebidas' },
];

export const TACOS_ITEMS: MenuItem[] = [
  { id: 'taco-sencillo', name: 'Tacos', orderLabel: 'Taco de Asadero', price: 105, categoryLabel: 'Tacos' },
  { id: 'taco-carne-verdura', name: 'Carne con Verdura', price: 150, categoryLabel: 'Tacos' },
  { id: 'taco-lorenza', name: 'Lorenza', price: 110, categoryLabel: 'Tacos' },
  { id: 'taco-caramelo', name: 'Caramelo', price: 110, categoryLabel: 'Tacos' },
  { id: 'taco-quesadilla', name: 'Quesadilla', price: 140, categoryLabel: 'Tacos' },
  { id: 'taco-torito', name: 'Torito', price: 125, categoryLabel: 'Tacos' },
  { id: 'taco-papa-preparada', name: 'Papa preparada', price: 260, categoryLabel: 'Tacos' },
  { id: 'taco-gordita', name: 'Gordita', price: 190, categoryLabel: 'Tacos' },
  { id: 'taco-chorreada', name: 'Chorreada', price: 100, categoryLabel: 'Tacos' },
  { id: 'taco-orden-pollo', name: 'Orden de Pollo (Pollo de 5 tacos)', price: 475, categoryLabel: 'Tacos' },
  { id: 'taco-costra', name: 'Costra', price: 170, categoryLabel: 'Tacos' },
  { id: 'taco-nopal-carne', name: 'Nopal con Carne', price: 170, categoryLabel: 'Tacos' },
  { id: 'taco-torerita-puerco', name: 'Taco Torerita de puerco (Kowi)', price: 105, categoryLabel: 'Tacos' },
];

export const EXTRAS_ITEMS: MenuItem[] = [
  { id: 'extra-chipilones', name: 'Chipilones', price: 40, categoryLabel: 'Extras' },
  { id: 'extra-dorada-queso', name: 'Dorada con queso', price: 48, categoryLabel: 'Extras' },
  { id: 'extra-pellizcada', name: 'Pellizcada con asientos', price: 50, categoryLabel: 'Extras' },
  { id: 'extra-dorada-queso-frijol', name: 'Dorada con queso y frijol', price: 48, categoryLabel: 'Extras' },
  { id: 'extra-cebolla-asada', name: 'Orden de cebolla asada', price: 40, categoryLabel: 'Extras' },
  { id: 'extra-nopales-asados', name: 'Orden de Nopales asados', price: 73, categoryLabel: 'Extras' },
  { id: 'extra-calabazas-asadas', name: 'Orden de calabazas asadas', price: 73, categoryLabel: 'Extras' },
  { id: 'extra-verdura-asada', name: 'Orden de verdura asada', price: 95, categoryLabel: 'Extras' },
  { id: 'extra-guacamole', name: 'Orden de Guacamole', price: 85, categoryLabel: 'Extras' },
];

export const POSTRES_ITEMS: MenuItem[] = [
  {
    id: 'postre-tapioca-flan-chocoflan',
    name: 'Tapioca, Flan, ChocoFlan',
    orderLabel: 'Postre (Tapioca / Flan / ChocoFlan)',
    price: 70,
    categoryLabel: 'Postres',
    variants: ['Tapioca', 'Flan', 'ChocoFlan'],
  },
];

export const DE_CORTE_ITEMS: MenuItem[] = [
  { id: 'corte-taco', name: 'Taco', orderLabel: 'Taco de Corte', price: 185, categoryLabel: 'De Corte' },
  { id: 'corte-quesadilla', name: 'Quesadilla', orderLabel: 'Quesadilla de Corte', price: 205, categoryLabel: 'De Corte' },
  { id: 'corte-caramelo', name: 'Caramelo', orderLabel: 'Caramelo de Corte', price: 195, categoryLabel: 'De Corte' },
  { id: 'corte-torito', name: 'Torito', orderLabel: 'Torito de Corte', price: 200, categoryLabel: 'De Corte' },
  { id: 'corte-lorenza', name: 'Lorenza', orderLabel: 'Lorenza de Corte', price: 195, categoryLabel: 'De Corte' },
  { id: 'corte-gordita', name: 'Gordita', orderLabel: 'Gordita de Corte', price: 230, categoryLabel: 'De Corte' },
  { id: 'corte-costra', name: 'Costra', orderLabel: 'Costra de Corte', price: 205, categoryLabel: 'De Corte' },
  { id: 'corte-papa', name: 'Papa', orderLabel: 'Papa de Corte', price: 360, categoryLabel: 'De Corte' },
  { id: 'corte-nopal', name: 'Nopal Corte', price: 200, categoryLabel: 'De Corte' },
];

export const COSTILLAS_ITEMS: MenuItem[] = [
  { id: 'costilla-rib-eye', name: 'Rib Eye', orderLabel: 'Costilla Rib Eye', price: 130, categoryLabel: 'Costillas' },
  { id: 'costilla-cabreria', name: 'Cabrería', orderLabel: 'Costilla Cabrería', price: 130, categoryLabel: 'Costillas' },
];

export const CORTES_FINOS_ITEMS: MenuItem[] = [
  { id: 'fino-personal', name: 'Personal (490 gms.)', orderLabel: 'Corte Fino Personal (490 gms.)', price: 570, categoryLabel: 'Cortes Finos' },
  { id: 'fino-cuarto', name: '1/4 (3 personas)', orderLabel: 'Corte Fino 1/4 (3 personas)', price: 1300, priceDisplay: '$1,300', categoryLabel: 'Cortes Finos' },
  { id: 'fino-medio', name: '1/2 (5 personas)', orderLabel: 'Corte Fino 1/2 (5 personas)', price: 2100, priceDisplay: '$2,100', categoryLabel: 'Cortes Finos' },
  { id: 'fino-short-rib', name: '1/4 Costilla Short-Rib', price: 1300, priceDisplay: '$1,300', categoryLabel: 'Cortes Finos' },
  { id: 'fino-costilla-cargada', name: 'Costilla Cargada', price: 200, categoryLabel: 'Cortes Finos' },
];

export const PANELA_ASADA_ITEMS: MenuItem[] = [
  { id: 'entrada-panela-cuarto', name: '1/4', orderLabel: 'Panela Asada 1/4', price: 80, categoryLabel: 'Panela Asada' },
  { id: 'entrada-panela-media', name: '1/2', orderLabel: 'Panela Asada 1/2', price: 160, categoryLabel: 'Panela Asada' },
  { id: 'entrada-panela-orden', name: 'Orden', orderLabel: 'Panela Asada Orden', price: 230, categoryLabel: 'Panela Asada' },
];

export const ENTRADAS_MAIN_ITEMS: MenuItem[] = [
  { id: 'entrada-papada', name: 'Papada (Taco o equivalente)', price: 125, categoryLabel: 'Entradas' },
  { id: 'entrada-salchicha', name: 'Salchicha Campestre (Taco o equivalente)', price: 80, categoryLabel: 'Entradas' },
  { id: 'entrada-chorizo', name: 'Chorizo (Taco o Equivalente)', price: 80, categoryLabel: 'Entradas' },
  { id: 'entrada-papa-preparada', name: 'Papa Preparada', orderLabel: 'Entrada Papa Preparada', price: 260, categoryLabel: 'Entradas' },
  { id: 'entrada-papa-sin-carne', name: 'Papa Sin Carne', price: 150, categoryLabel: 'Entradas' },
  { id: 'entrada-papa-sal-mantequilla', name: 'Papa Sal y Mantequilla', price: 150, categoryLabel: 'Entradas' },
  { id: 'entrada-tuetano', name: 'Tuetano orden (3 piezas)', price: 150, categoryLabel: 'Entradas' },
  { id: 'entrada-frijoles-puercos', name: 'Frijoles puercos', price: 58, categoryLabel: 'Entradas' },
  { id: 'entrada-frijoles-charros', name: 'Frijoles Charros', price: 58, categoryLabel: 'Entradas' },
];

export const QUESO_FUNDIDO_ITEMS: MenuItem[] = [
  { id: 'queso-natural', name: 'Queso Fundido Natural', price: 260, categoryLabel: 'Queso Fundido' },
  { id: 'queso-champinones', name: 'Queso Fundido c/Champiñones', price: 290, categoryLabel: 'Queso Fundido' },
  { id: 'queso-morron', name: 'Queso Fundido c/Morrón', price: 290, categoryLabel: 'Queso Fundido' },
  { id: 'queso-salchicha', name: 'Queso Fundido c/Salchicha', price: 290, categoryLabel: 'Queso Fundido' },
  { id: 'queso-combinado', name: 'Queso Fundido c/Champiñon, salchicha y Morrón', price: 290, categoryLabel: 'Queso Fundido' },
];

export const BEBIDAS_LEFT_ITEMS: MenuItem[] = [
  { id: 'bebida-refrescos', name: 'Refrescos', price: 40, categoryLabel: 'Bebidas' },
  { id: 'bebida-agua-sabor', name: 'Agua de Sabor', price: 40, categoryLabel: 'Bebidas' },
  { id: 'bebida-agua-litro', name: 'Agua de Sabor Litro', price: 60, categoryLabel: 'Bebidas' },
  { id: 'bebida-cafe', name: 'Café', price: 55, categoryLabel: 'Bebidas' },
];

export const BEBIDAS_RIGHT_ITEMS: MenuItem[] = [
  { id: 'bebida-cerveza', name: 'CERVEZA', orderLabel: 'Cerveza', price: 55, categoryLabel: 'Bebidas', featured: true },
  { id: 'bebida-bacanora', name: 'Shot 2 Onzas Bacanora - Regional', price: null, categoryLabel: 'Destilados' },
  { id: 'bebida-don-julio', name: 'Shot 2 Onzas Tequila - Don Julio 70', price: null, categoryLabel: 'Destilados' },
  { id: 'bebida-maestro-dobel', name: 'Shot 2 Onzas Tequila - Maestro Dobel', price: null, categoryLabel: 'Destilados' },
  { id: 'bebida-hornitos', name: 'Shot 2 Onzas Tequila - Hornitos', price: null, categoryLabel: 'Destilados' },
];

export function formatMxn(price: number): string {
  return `$${price.toLocaleString('es-MX')}`;
}
