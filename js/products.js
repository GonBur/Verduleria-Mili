export const CATEGORIES = [
  { id: 'todos', label: 'Todos los productos' },
  { id: 'mayor', label: 'Por Mayor y Sacos' },
  { id: 'tuberculos', label: 'Papas, Camotes y Yuca' },
  { id: 'verduras', label: 'Verduras y Hortalizas' },
  { id: 'zapallos', label: 'Zapallos y Choclos' },
  { id: 'hierbas', label: 'Hierbas y Atados' }
];

export const PRODUCTS = [
  {
    id: 'papa', nombre: 'Papa (Kilos y Sacos)', categoria: 'tuberculos', categoriaNombre: 'Papas, Camotes y Yuca',
    descripcion: 'Venta por menor (S/ 4.00 el kilo) y por mayor en sacos completos para hogares, restaurantes y negocios.',
    imagen: 'assets/img/productos/papa.jpg', alt: 'Papa fresca por kilo y por saco en Verdulería Mily Sullana',
    etiqueta: 'S/ 4.00 / kg · Mayor/Menor', etiquetaTipo: 'temporada', destacado: 1,
    opciones: [
      { id: '1kg', etiqueta: '1 kg (Menor) - S/ 4.00', precio: 4.00 },
      { id: '5kg', etiqueta: '5 kg - S/ 20.00', precio: 20.00 },
      { id: '10kg', etiqueta: '10 kg - S/ 40.00', precio: 40.00 },
      { id: 'saco-50kg', etiqueta: 'Saco 50 kg (Cotizar mayor)', precio: 200.00 }
    ]
  },
  {
    id: 'tomate', nombre: 'Tomate', categoria: 'verduras', categoriaNombre: 'Verduras y Hortalizas',
    descripcion: 'Tomate fresco por kilo (S/ 3.00/kg) y pedidos por mayor para cocinas y comercios.',
    imagen: 'assets/img/productos/tomate.jpg', alt: 'Tomate fresco por kilo en Verdulería Mily',
    etiqueta: 'S/ 3.00 / kg', etiquetaTipo: 'temporada', destacado: 2,
    opciones: [
      { id: '1kg', etiqueta: '1 kg - S/ 3.00', precio: 3.00 },
      { id: '500g', etiqueta: '500 g - S/ 1.50', precio: 1.50 },
      { id: '5kg', etiqueta: '5 kg (Mayor) - S/ 15.00', precio: 15.00 }
    ]
  },
  {
    id: 'camote-blanco', nombre: 'Camote Blanco (Kilos y Sacos)', categoria: 'tuberculos', categoriaNombre: 'Papas, Camotes y Yuca',
    descripcion: 'Camote blanco fresco a S/ 2.50 el kilo. Disponible por kilos al menor y por sacos al por mayor.',
    imagen: 'assets/img/productos/camote-blanco.jpg', alt: 'Camote blanco fresco por kilo y saco',
    etiqueta: 'S/ 2.50 / kg · Mayor/Menor', etiquetaTipo: 'temporada', destacado: 3,
    opciones: [
      { id: '1kg', etiqueta: '1 kg (Menor) - S/ 2.50', precio: 2.50 },
      { id: '5kg', etiqueta: '5 kg - S/ 12.50', precio: 12.50 },
      { id: 'saco-50kg', etiqueta: 'Saco 50 kg (Mayor)', precio: 125.00 }
    ]
  },
  {
    id: 'camote-morado', nombre: 'Camote Morado (Kilos y Sacos)', categoria: 'tuberculos', categoriaNombre: 'Papas, Camotes y Yuca',
    descripcion: 'Camote morado fresco a S/ 2.50 el kilo. Venta por kilos y por sacos enteros al por mayor.',
    imagen: 'assets/img/productos/camote-morado.jpg', alt: 'Camote morado fresco por kilo y saco',
    etiqueta: 'S/ 2.50 / kg · Mayor/Menor', etiquetaTipo: 'temporada', destacado: 4,
    opciones: [
      { id: '1kg', etiqueta: '1 kg (Menor) - S/ 2.50', precio: 2.50 },
      { id: '5kg', etiqueta: '5 kg - S/ 12.50', precio: 12.50 },
      { id: 'saco-50kg', etiqueta: 'Saco 50 kg (Mayor)', precio: 125.00 }
    ]
  },
  {
    id: 'camote-amarillo', nombre: 'Camote Amarillo (Kilos y Sacos)', categoria: 'tuberculos', categoriaNombre: 'Papas, Camotes y Yuca',
    descripcion: 'Camote amarillo dulce a S/ 2.50 el kilo. Venta por menor y por sacos para cevicherías y negocios.',
    imagen: 'assets/img/productos/camote-amarillo.jpg', alt: 'Camote amarillo fresco por kilo y saco',
    etiqueta: 'S/ 2.50 / kg · Mayor/Menor', etiquetaTipo: 'temporada', destacado: 5,
    opciones: [
      { id: '1kg', etiqueta: '1 kg (Menor) - S/ 2.50', precio: 2.50 },
      { id: '5kg', etiqueta: '5 kg - S/ 12.50', precio: 12.50 },
      { id: 'saco-50kg', etiqueta: 'Saco 50 kg (Mayor)', precio: 125.00 }
    ]
  },
  {
    id: 'sacos-mayor-mix', nombre: 'Sacos al Por Mayor (Papas y Camotes)', categoria: 'mayor', categoriaNombre: 'Por Mayor y Sacos',
    descripcion: 'Abastecimiento por sacos completos de papa (S/ 4.00/kg ref.) y camote blanco, morado o amarillo (S/ 2.50/kg ref.) para bodegas, restaurantes y familias.',
    imagen: 'assets/img/productos/sacos-mayor.jpg', alt: 'Sacos de papas y camotes al por mayor en Mily',
    etiqueta: 'Venta por Mayor', etiquetaTipo: 'canasta', destacado: 6,
    opciones: [
      { id: 'saco-camote-50', etiqueta: 'Saco Camote (~50 kg ref.)', precio: 125.00 },
      { id: 'saco-papa-50', etiqueta: 'Saco Papa (~50 kg ref.)', precio: 200.00 }
    ]
  },
  {
    id: 'cebolla', nombre: 'Cebolla (según tamaño)', categoria: 'verduras', categoriaNombre: 'Verduras y Hortalizas',
    descripcion: 'Cebolla fresca por kilo y por mayor. El precio varía según tamaño: Grande S/ 4.00, Mediana S/ 3.00 y Chica S/ 2.00.',
    imagen: 'assets/img/productos/cebolla.jpg', alt: 'Cebolla fresca en tamaños grande, mediana y chica',
    etiqueta: 'Varía tamaño', etiquetaTipo: 'canasta', destacado: 7,
    opciones: [
      { id: 'grande-1kg', etiqueta: 'Grande (1 kg) - S/ 4.00', precio: 4.00 },
      { id: 'mediana-1kg', etiqueta: 'Mediana (1 kg) - S/ 3.00', precio: 3.00 },
      { id: 'chica-1kg', etiqueta: 'Chica (1 kg) - S/ 2.00', precio: 2.00 }
    ]
  },
  {
    id: 'pepinillo', nombre: 'Pepinillo', categoria: 'verduras', categoriaNombre: 'Verduras y Hortalizas',
    descripcion: 'Pepinillo fresco y crocante a S/ 1.00 el kilo, por menor y por mayor.',
    imagen: 'assets/img/productos/pepinillo.jpg', alt: 'Pepinillo fresco por kilo',
    etiqueta: 'S/ 1.00 / kg', etiquetaTipo: 'oferta', destacado: 8,
    opciones: [
      { id: '1kg', etiqueta: '1 kg - S/ 1.00', precio: 1.00 },
      { id: '5kg', etiqueta: '5 kg - S/ 5.00', precio: 5.00 }
    ]
  },
  {
    id: 'pimiento', nombre: 'Pimiento', categoria: 'verduras', categoriaNombre: 'Verduras y Hortalizas',
    descripcion: 'Pimiento fresco para saltados y guisos. Venta por unidad a S/ 0.50.',
    imagen: 'assets/img/productos/pimiento.jpg', alt: 'Pimiento fresco por unidad',
    etiqueta: 'S/ 0.50 / un.', etiquetaTipo: 'oferta', destacado: 9,
    opciones: [
      { id: '1un', etiqueta: '1 unidad (S/ 0.50)', precio: 0.50 },
      { id: '2un', etiqueta: '2 unidades (S/ 1.00)', precio: 1.00 },
      { id: '4un', etiqueta: '4 unidades (S/ 2.00)', precio: 2.00 }
    ]
  },
  {
    id: 'choclo', nombre: 'Choclo', categoria: 'zapallos', categoriaNombre: 'Zapallos y Choclos',
    descripcion: 'Choclo tierno seleccionado. Precio por unidad a S/ 2.00 (disponible por menor y mayor).',
    imagen: 'assets/img/productos/choclo.jpg', alt: 'Choclo fresco por unidad',
    etiqueta: 'S/ 2.00 / un.', etiquetaTipo: 'temporada', destacado: 10,
    opciones: [
      { id: '1un', etiqueta: '1 unidad (S/ 2.00)', precio: 2.00 },
      { id: '3un', etiqueta: '3 unidades (S/ 6.00)', precio: 6.00 },
      { id: '12un', etiqueta: 'Docena (12 un.) - S/ 24.00', precio: 24.00 }
    ]
  },
  {
    id: 'maiz-morado', nombre: 'Maíz Morado', categoria: 'zapallos', categoriaNombre: 'Zapallos y Choclos',
    descripcion: 'Maíz morado por kilo a S/ 8.00 para chicha morada y mazamorra.',
    imagen: 'assets/img/productos/maiz-morado.jpg', alt: 'Maíz morado por kilo',
    etiqueta: 'S/ 8.00 / kg', etiquetaTipo: 'temporada', destacado: 11,
    opciones: [
      { id: '1kg', etiqueta: '1 kg - S/ 8.00', precio: 8.00 },
      { id: '500g', etiqueta: '500 g - S/ 4.00', precio: 4.00 }
    ]
  },
  {
    id: 'ajos', nombre: 'Ajos', categoria: 'verduras', categoriaNombre: 'Verduras y Hortalizas',
    descripcion: 'Ajos frescos por kilo a S/ 10.00, firmes y aromáticos.',
    imagen: 'assets/img/productos/ajos.jpg', alt: 'Ajos frescos por kilo',
    etiqueta: 'S/ 10.00 / kg', etiquetaTipo: 'temporada', destacado: 12,
    opciones: [
      { id: '1kg', etiqueta: '1 kg - S/ 10.00', precio: 10.00 },
      { id: '500g', etiqueta: '500 g - S/ 5.00', precio: 5.00 },
      { id: '250g', etiqueta: '250 g (1/4 kg) - S/ 2.50', precio: 2.50 }
    ]
  },
  {
    id: 'zapallo', nombre: 'Zapallo', categoria: 'zapallos', categoriaNombre: 'Zapallos y Choclos',
    descripcion: 'Zapallo fresco por kilo a S/ 4.00, ideal para locros y sopas.',
    imagen: 'assets/img/productos/zapallo.jpg', alt: 'Zapallo fresco por kilo',
    etiqueta: 'S/ 4.00 / kg', etiquetaTipo: 'temporada', destacado: 13,
    opciones: [
      { id: '1kg', etiqueta: '1 kg - S/ 4.00', precio: 4.00 },
      { id: '500g', etiqueta: '500 g - S/ 2.00', precio: 2.00 }
    ]
  },
  {
    id: 'macre', nombre: 'Macre', categoria: 'zapallos', categoriaNombre: 'Zapallos y Choclos',
    descripcion: 'Macre fresco por kilo a S/ 3.50, rendidor y sabroso para caldos y guisos.',
    imagen: 'assets/img/productos/macre.jpg', alt: 'Macre fresco por kilo',
    etiqueta: 'S/ 3.50 / kg', etiquetaTipo: 'temporada', destacado: 14,
    opciones: [
      { id: '1kg', etiqueta: '1 kg - S/ 3.50', precio: 3.50 },
      { id: '500g', etiqueta: '500 g - S/ 1.75', precio: 1.75 }
    ]
  },
  {
    id: 'yuca', nombre: 'Yuca', categoria: 'tuberculos', categoriaNombre: 'Papas, Camotes y Yuca',
    descripcion: 'Yuca fresca por kilo a S/ 3.00, suave para sancochar o freír.',
    imagen: 'assets/img/productos/yuca.jpg', alt: 'Yuca fresca por kilo',
    etiqueta: 'S/ 3.00 / kg', etiquetaTipo: 'temporada', destacado: 15,
    opciones: [
      { id: '1kg', etiqueta: '1 kg - S/ 3.00', precio: 3.00 },
      { id: '500g', etiqueta: '500 g - S/ 1.50', precio: 1.50 },
      { id: '5kg', etiqueta: '5 kg - S/ 15.00', precio: 15.00 }
    ]
  },
  {
    id: 'apio-poro', nombre: 'Apio y Poro', categoria: 'hierbas', categoriaNombre: 'Hierbas y Atados',
    descripcion: 'Apio y poro frescos seleccionados para sopas, caldos y fondos.',
    imagen: 'assets/img/productos/apio-poro.jpg', alt: 'Apio y poro frescos',
    etiqueta: 'Hierbas frescas', etiquetaTipo: 'temporada', destacado: 16,
    opciones: [
      { id: 'atado', etiqueta: '1 Atado', precio: 2.00 },
      { id: '1kg', etiqueta: '1 kg', precio: 3.50 }
    ]
  },
  {
    id: 'culantro', nombre: 'Culantro', categoria: 'hierbas', categoriaNombre: 'Hierbas y Atados',
    descripcion: 'Culantro fresco y aromático para seco, aguadito y aderezos.',
    imagen: 'assets/img/productos/culantro.jpg', alt: 'Culantro fresco',
    etiqueta: 'Hierba fresca', etiquetaTipo: 'temporada', destacado: 17,
    opciones: [
      { id: 'atado', etiqueta: '1 Atado', precio: 1.00 },
      { id: '1kg', etiqueta: '1 kg', precio: 5.00 }
    ]
  },
  {
    id: 'cebolla-china', nombre: 'Cebolla China', categoria: 'hierbas', categoriaNombre: 'Hierbas y Atados',
    descripcion: 'Cebolla china fresca para saltados, chaufa y sopas.',
    imagen: 'assets/img/productos/cebolla-china.jpg', alt: 'Cebolla china fresca',
    etiqueta: 'Hierba fresca', etiquetaTipo: 'temporada', destacado: 18,
    opciones: [
      { id: 'atado', etiqueta: '1 Atado', precio: 1.00 },
      { id: '1kg', etiqueta: '1 kg', precio: 4.50 }
    ]
  },
  {
    id: 'hierba-buena', nombre: 'Hierba Buena', categoria: 'hierbas', categoriaNombre: 'Hierbas y Atados',
    descripcion: 'Hierba buena fresca para infusiones, caldos y cocina tradicional.',
    imagen: 'assets/img/productos/hierba-buena.jpg', alt: 'Hierba buena fresca',
    etiqueta: 'Hierba fresca', etiquetaTipo: 'temporada', destacado: 19,
    opciones: [
      { id: 'atado', etiqueta: '1 Atado', precio: 1.00 },
      { id: '1kg', etiqueta: '1 kg', precio: 5.00 }
    ]
  },
  {
    id: 'espinaca', nombre: 'Espinaca', categoria: 'hierbas', categoriaNombre: 'Hierbas y Atados',
    descripcion: 'Espinaca fresca de hoja verde para guisos, tortillas y ensaladas.',
    imagen: 'assets/img/productos/espinaca.jpg', alt: 'Espinaca fresca',
    etiqueta: 'Hoja verde', etiquetaTipo: 'temporada', destacado: 20,
    opciones: [
      { id: 'atado', etiqueta: '1 Atado', precio: 2.00 },
      { id: '1kg', etiqueta: '1 kg', precio: 4.50 }
    ]
  },
  {
    id: 'albahaca', nombre: 'Albahaca', categoria: 'hierbas', categoriaNombre: 'Hierbas y Atados',
    descripcion: 'Albahaca fresca aromática para salsas, pastas y preparaciones caseras.',
    imagen: 'assets/img/productos/albahaca.jpg', alt: 'Albahaca fresca',
    etiqueta: 'Hierba fresca', etiquetaTipo: 'temporada', destacado: 21,
    opciones: [
      { id: 'atado', etiqueta: '1 Atado', precio: 1.50 },
      { id: '1kg', etiqueta: '1 kg', precio: 6.00 }
    ]
  },
  {
    id: 'huacatay', nombre: 'Huacatay', categoria: 'hierbas', categoriaNombre: 'Hierbas y Atados',
    descripcion: 'Huacatay fresco tradicional para ocopa, aderezos y platos típicos.',
    imagen: 'assets/img/productos/huacatay.jpg', alt: 'Huacatay fresco',
    etiqueta: 'Hierba fresca', etiquetaTipo: 'temporada', destacado: 22,
    opciones: [
      { id: 'atado', etiqueta: '1 Atado', precio: 1.50 },
      { id: '1kg', etiqueta: '1 kg', precio: 6.00 }
    ]
  }
];
