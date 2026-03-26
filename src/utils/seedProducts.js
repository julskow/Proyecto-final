const connectMongo = require('../config/db');
const Product = require('../models/product.model');

function withCodes(items, category, prefix) {
  return items.map((item, index) => ({
    ...item,
    code: `${prefix}-${String(index + 1).padStart(3, '0')}`,
    category,
    thumbnails: item.thumbnails || [],
  }));
}

const technologyProducts = [
  {
    title: 'Smartphone Nova X5 256GB',
    description:
      'Smartphone con pantalla AMOLED de 6.7 pulgadas, 12GB de RAM y carga rápida de 65W. Ideal para productividad, redes sociales y fotografía móvil avanzada.',
    price: 879999,
    status: true,
    stock: 18,
  },
  {
    title: 'Notebook UltraBook Air 14',
    description:
      'Notebook liviana con procesador de última generación, 16GB de RAM y SSD de 512GB. Pensada para trabajo remoto, estudio y multitarea diaria.',
    price: 1299999,
    status: true,
    stock: 12,
  },
  {
    title: 'Auriculares NoiseBlock Pro',
    description:
      'Auriculares inalámbricos con cancelación activa de ruido, autonomía de 35 horas y micrófonos duales. Perfectos para videollamadas y música en movimiento.',
    price: 159999,
    status: true,
    stock: 34,
  },
  {
    title: 'Smartwatch Pulse Fit 2',
    description:
      'Reloj inteligente con sensor de ritmo cardíaco, oxígeno en sangre y GPS integrado. Incluye más de 100 modos deportivos y notificaciones en tiempo real.',
    price: 219999,
    status: true,
    stock: 26,
  },
  {
    title: 'Tablet Vision Tab 11',
    description:
      'Tablet de 11 pulgadas con lápiz digital incluido, almacenamiento de 256GB y batería de larga duración. Diseñada para consumir contenido y tomar apuntes.',
    price: 599999,
    status: true,
    stock: 15,
  },
  {
    title: 'Cámara Web 4K StreamCam',
    description:
      'Cámara web en resolución 4K con enfoque automático y corrección de luz inteligente. Excelente para streaming, clases virtuales y reuniones profesionales.',
    price: 129999,
    status: true,
    stock: 28,
  },
  {
    title: 'Teclado Mecánico Titan RGB',
    description:
      'Teclado mecánico con switches hot-swap, retroiluminación RGB configurable y estructura de aluminio. Brinda precisión y confort para largas sesiones.',
    price: 189999,
    status: true,
    stock: 22,
  },
  {
    title: 'Mouse Gamer Apex 12000 DPI',
    description:
      'Mouse ergonómico con sensor óptico de alta precisión, botones programables y peso ajustable. Recomendado para gaming competitivo y diseño.',
    price: 89999,
    status: true,
    stock: 31,
  },
  {
    title: 'Monitor IPS 27 QHD',
    description:
      'Monitor de 27 pulgadas con resolución QHD, tasa de refresco de 165Hz y soporte HDR. Ofrece colores precisos para edición visual y entretenimiento.',
    price: 499999,
    status: true,
    stock: 11,
  },
  {
    title: 'Parlante Bluetooth Sonic Mini',
    description:
      'Parlante portátil resistente al agua con sonido estéreo, conexión Bluetooth 5.3 y autonomía de 18 horas. Ideal para viajes y reuniones al aire libre.',
    price: 74999,
    status: true,
    stock: 40,
  },
  {
    title: 'Disco SSD NVMe 1TB Turbo',
    description:
      'Unidad de estado sólido NVMe PCIe de alto rendimiento con velocidades de lectura superiores a 5000MB/s. Mejora de forma notable el tiempo de carga.',
    price: 139999,
    status: true,
    stock: 30,
  },
  {
    title: 'Router WiFi 6 Mesh Core',
    description:
      'Router doble banda con tecnología WiFi 6 y cobertura extendida para hogares grandes. Permite múltiples dispositivos conectados sin pérdida de velocidad.',
    price: 209999,
    status: true,
    stock: 19,
  },
  {
    title: 'Impresora Multifunción EcoInk',
    description:
      'Impresora multifunción con sistema de tinta continua, escáner integrado y conectividad WiFi. Diseñada para oficinas pequeñas y uso doméstico intensivo.',
    price: 329999,
    status: true,
    stock: 13,
  },
  {
    title: 'Micrófono USB StudioCast',
    description:
      'Micrófono de condensador con patrón cardioide y reducción de ruido de fondo. Ofrece calidad profesional para podcast, streaming y grabaciones caseras.',
    price: 114999,
    status: true,
    stock: 24,
  },
  {
    title: 'Silla Gamer Ergoflex',
    description:
      'Silla ergonómica con soporte lumbar ajustable, reclinación 180 grados y apoyabrazos 3D. Pensada para jornadas largas frente a la computadora.',
    price: 429999,
    status: true,
    stock: 9,
  },
  {
    title: 'Power Bank 20000mAh FastCharge',
    description:
      'Batería externa de alta capacidad con puertos USB-C y carga rápida bidireccional. Permite recargar celulares, tablets y accesorios durante todo el día.',
    price: 69999,
    status: true,
    stock: 50,
  },
  {
    title: 'Drone Aerial 4K Lite',
    description:
      'Drone compacto con cámara 4K estabilizada, retorno automático y modo seguimiento inteligente. Excelente para capturar video aéreo recreativo.',
    price: 899999,
    status: false,
    stock: 0,
  },
  {
    title: 'Consola Retro Station 128GB',
    description:
      'Consola retro con miles de juegos clásicos preinstalados, dos joysticks inalámbricos y salida HDMI. Ideal para entretenimiento familiar y nostálgico.',
    price: 249999,
    status: true,
    stock: 16,
  },
  {
    title: 'Lector eBook Glow 7',
    description:
      'Lector de libros electrónicos con pantalla antirreflejo, luz cálida ajustable y batería para semanas. Diseñado para lectura cómoda de día y de noche.',
    price: 289999,
    status: true,
    stock: 14,
  },
  {
    title: 'Proyector Smart Beam FHD',
    description:
      'Proyector Full HD con sistema smart integrado, enfoque automático y conectividad inalámbrica. Convierte cualquier ambiente en una sala de cine.',
    price: 679999,
    status: true,
    stock: 10,
  },
];

const kitchenProducts = [
  {
    title: 'Freidora de Aire Crisp 6L',
    description:
      'Freidora sin aceite de 6 litros con panel digital y programas automáticos. Permite cocinar comidas crocantes con menos grasa y en menos tiempo.',
    price: 219999,
    status: true,
    stock: 21,
  },
  {
    title: 'Licuadora PowerMix 1200W',
    description:
      'Licuadora de alto rendimiento con jarra de vidrio templado, 6 velocidades y función pulso. Ideal para batidos, salsas y preparaciones densas.',
    price: 149999,
    status: true,
    stock: 25,
  },
  {
    title: 'Cafetera Espresso Barista Home',
    description:
      'Cafetera espresso con bomba de 20 bares, vaporizador de leche y portafiltro profesional. Diseñada para preparar café intenso con crema perfecta.',
    price: 339999,
    status: true,
    stock: 14,
  },
  {
    title: 'Horno Eléctrico Chef 45L',
    description:
      'Horno eléctrico de gran capacidad con convección, temporizador y control de temperatura preciso. Perfecto para hornear, gratinar y asar.',
    price: 289999,
    status: true,
    stock: 13,
  },
  {
    title: 'Tostadora Dual Crunch',
    description:
      'Tostadora de doble ranura ancha con 7 niveles de tostado y funciones descongelar/recalentar. Brinda resultados uniformes en cada uso.',
    price: 69999,
    status: true,
    stock: 33,
  },
  {
    title: 'Batidora Planetaria MixMaster',
    description:
      'Batidora planetaria con bowl de acero inoxidable, múltiples accesorios y motor potente. Facilita masas, cremas y mezclas de repostería exigente.',
    price: 259999,
    status: true,
    stock: 18,
  },
  {
    title: 'Procesadora Multifunción CutPro',
    description:
      'Procesadora con cuchillas de acero, disco rallador y vaso licuador adicional. Reduce tiempos de preparación en recetas diarias.',
    price: 199999,
    status: true,
    stock: 16,
  },
  {
    title: 'Pava Eléctrica Thermo 1.7L',
    description:
      'Pava eléctrica de 1.7 litros con corte automático y base giratoria 360 grados. Calienta agua de forma rápida y segura para infusiones.',
    price: 55999,
    status: true,
    stock: 37,
  },
  {
    title: 'Sartén Antiadherente Pro 28cm',
    description:
      'Sartén de aluminio forjado con recubrimiento antiadherente premium y mango soft-touch. Apta para cocinas a gas e inducción.',
    price: 45999,
    status: true,
    stock: 45,
  },
  {
    title: 'Set Cuchillos Chef 8 Piezas',
    description:
      'Set de cuchillos de acero inoxidable con afilador y soporte de madera. Incluye piezas esenciales para corte preciso de carnes y vegetales.',
    price: 84999,
    status: true,
    stock: 29,
  },
  {
    title: 'Balanza Digital Kitchen Scale',
    description:
      'Balanza digital de precisión con capacidad de 10kg y display retroiluminado. Fundamental para recetas de panadería y control de porciones.',
    price: 29999,
    status: true,
    stock: 42,
  },
  {
    title: 'Microondas QuickHeat 28L',
    description:
      'Microondas de 28 litros con grill, descongelado automático y programas rápidos. Optimiza el calentado y cocción de comidas cotidianas.',
    price: 279999,
    status: true,
    stock: 12,
  },
  {
    title: 'Vaporera Eléctrica Healthy Steam',
    description:
      'Vaporera de tres niveles con temporizador y apagado automático. Preserva nutrientes y textura en verduras, arroz y pescados.',
    price: 119999,
    status: true,
    stock: 20,
  },
  {
    title: 'Wok de Acero Carbono 30cm',
    description:
      'Wok de acero carbono con distribución homogénea del calor y mango ergonómico. Ideal para salteados intensos y cocciones rápidas.',
    price: 63999,
    status: true,
    stock: 26,
  },
  {
    title: 'Cacerola Alta 24cm con Tapa',
    description:
      'Cacerola antiadherente de alta profundidad con tapa de vidrio templado y salida de vapor. Recomendada para guisos, salsas y pastas.',
    price: 72999,
    status: true,
    stock: 31,
  },
  {
    title: 'Molde Silicona Repostería Set',
    description:
      'Set de moldes de silicona aptos para horno y freezer, fáciles de desmoldar y limpiar. Excelente para muffins, budines y postres caseros.',
    price: 24999,
    status: true,
    stock: 48,
  },
  {
    title: 'Exprimidor Eléctrico Citrus Max',
    description:
      'Exprimidor con motor silencioso, doble cono y sistema anti goteo. Permite obtener jugo fresco en pocos segundos sin esfuerzo.',
    price: 49999,
    status: true,
    stock: 27,
  },
  {
    title: 'Cuchilla Picadora Manual Turbo',
    description:
      'Picadora manual compacta con sistema de cuerda retráctil y cuchillas de acero inoxidable. Útil para hierbas, cebolla y frutos secos.',
    price: 18999,
    status: true,
    stock: 52,
  },
  {
    title: 'Parrilla Eléctrica Indoor Grill',
    description:
      'Parrilla eléctrica de interior con placas antiadherentes y control de temperatura variable. Ideal para carnes, vegetales y sandwiches grillados.',
    price: 234999,
    status: false,
    stock: 0,
  },
  {
    title: 'Termo Acero Inox 1L',
    description:
      'Termo de acero inoxidable de doble pared con aislamiento térmico superior. Mantiene bebidas calientes o frías durante varias horas.',
    price: 42999,
    status: true,
    stock: 39,
  },
];

const cleaningProducts = [
  {
    title: 'Aspiradora Ciclónica TurboClean',
    description:
      'Aspiradora sin bolsa con tecnología ciclónica, filtros HEPA y potencia regulable. Captura polvo fino y alérgenos en pisos y alfombras.',
    price: 319999,
    status: true,
    stock: 17,
  },
  {
    title: 'Mopa Spray EasyShine',
    description:
      'Mopa con rociador integrado y paño de microfibra reutilizable. Simplifica la limpieza diaria de pisos sin necesidad de balde.',
    price: 44999,
    status: true,
    stock: 44,
  },
  {
    title: 'Escoba Multiuso FiberPro',
    description:
      'Escoba de cerdas resistentes para interior y exterior con mango reforzado. Diseñada para remover suciedad seca de forma eficiente.',
    price: 16999,
    status: true,
    stock: 60,
  },
  {
    title: 'Kit Balde + Escurridor 16L',
    description:
      'Sistema de balde con escurridor ergonómico y mopa giratoria de alto rendimiento. Reduce el esfuerzo en limpiezas profundas.',
    price: 59999,
    status: true,
    stock: 36,
  },
  {
    title: 'Limpiador Desinfectante 5L',
    description:
      'Desinfectante concentrado para superficies lavables con fragancia fresca y acción antibacteriana. Ideal para cocina, baño y pisos.',
    price: 22999,
    status: true,
    stock: 75,
  },
  {
    title: 'Detergente Premium 3L',
    description:
      'Detergente líquido desengrasante con alto poder de limpieza y cuidado de manos. Remueve grasa difícil en vajilla y utensilios.',
    price: 18999,
    status: true,
    stock: 82,
  },
  {
    title: 'Lavandina Gel Protección Color',
    description:
      'Lavandina en gel de adherencia prolongada para sanitización de baños y superficies. Brinda limpieza profunda sin salpicaduras.',
    price: 11999,
    status: true,
    stock: 90,
  },
  {
    title: 'Guantes Reforzados Talle M',
    description:
      'Guantes de limpieza con interior flocado y palma antideslizante para mayor agarre. Protegen la piel durante tareas prolongadas.',
    price: 7999,
    status: true,
    stock: 120,
  },
  {
    title: 'Paños Microfibra Pack x6',
    description:
      'Paños de microfibra ultra absorbentes que limpian sin rayar ni dejar pelusas. Aptos para vidrio, acero inoxidable y muebles.',
    price: 9999,
    status: true,
    stock: 110,
  },
  {
    title: 'Escobilla Baño ProFlex',
    description:
      'Escobilla sanitaria con cerdas de alta densidad y base ventilada para secado rápido. Facilita la higiene del inodoro.',
    price: 14999,
    status: true,
    stock: 58,
  },
  {
    title: 'Limpia Vidrios Antivaho 500ml',
    description:
      'Limpiador de vidrios con fórmula antiempañante y secado rápido. Deja una terminación brillante en ventanas, espejos y mamparas.',
    price: 8999,
    status: true,
    stock: 95,
  },
  {
    title: 'Limpiador de Acero Inoxidable',
    description:
      'Producto especializado para electrodomésticos de acero inoxidable, elimina huellas y marcas. Protege la superficie con una película ligera.',
    price: 12999,
    status: true,
    stock: 68,
  },
  {
    title: 'Aromatizante Ambiental FreshHome',
    description:
      'Aromatizante en aerosol de larga duración con notas cítricas y florales. Ayuda a mantener ambientes limpios y agradables.',
    price: 10999,
    status: true,
    stock: 84,
  },
  {
    title: 'Cepillo de Mano Cerdas Duras',
    description:
      'Cepillo manual robusto para juntas, azulejos y zonas difíciles. Ideal para remover suciedad acumulada en rincones.',
    price: 6999,
    status: true,
    stock: 102,
  },
  {
    title: 'Bolsa Residuos Reforzada 60L x30',
    description:
      'Bolsas para residuos de alta resistencia con sellado seguro y excelente capacidad de carga. Aptas para uso doméstico intensivo.',
    price: 14999,
    status: true,
    stock: 140,
  },
  {
    title: 'Limpiador Antigrasa Cocina Max',
    description:
      'Desengrasante potente para hornallas, campanas y mesadas con acción rápida. Facilita la limpieza de grasa adherida sin esfuerzo.',
    price: 13999,
    status: true,
    stock: 88,
  },
  {
    title: 'Esponjas Doble Cara Pack x12',
    description:
      'Esponjas con lado suave y abrasivo para lavado de vajilla y superficies resistentes. Durables y de secado rápido.',
    price: 8999,
    status: true,
    stock: 130,
  },
  {
    title: 'Robot Aspirador SmartClean S2',
    description:
      'Robot aspirador con mapeo láser, control por app y programación de rutinas. Mantiene pisos limpios de forma automática todos los días.',
    price: 799999,
    status: true,
    stock: 7,
  },
  {
    title: 'Hidrolavadora Compact Jet 1500W',
    description:
      'Hidrolavadora compacta para patios, veredas y vehículos con boquillas intercambiables. Ofrece limpieza de alta presión en exteriores.',
    price: 269999,
    status: true,
    stock: 11,
  },
  {
    title: 'Detergente Ropa Hipoalergénico 3L',
    description:
      'Detergente para ropa con fórmula hipoalergénica, apta para prendas delicadas y piel sensible. Limpia profundamente sin dañar fibras.',
    price: 25999,
    status: false,
    stock: 0,
  },
];

const homeProducts = [
  {
    title: 'Sofá Modular Comfort 3 Cuerpos',
    description:
      'Sofá modular tapizado en tela resistente con asientos de alta densidad y diseño contemporáneo. Aporta comodidad y estilo al living principal.',
    price: 1499999,
    status: true,
    stock: 6,
  },
  {
    title: 'Mesa Ratona Nordic Oak',
    description:
      'Mesa ratona de inspiración nórdica con tapa símil roble y estructura metálica. Combina practicidad y estética minimalista en el hogar.',
    price: 289999,
    status: true,
    stock: 14,
  },
  {
    title: 'Lámpara de Pie WarmLight',
    description:
      'Lámpara de pie con brazo regulable y luz cálida ambiental. Ideal para crear un rincón de lectura confortable y elegante.',
    price: 149999,
    status: true,
    stock: 19,
  },
  {
    title: 'Alfombra Tejida Soft 200x300',
    description:
      'Alfombra de textura suave y base antideslizante que mejora la acústica del ambiente. Recomendada para salas y dormitorios amplios.',
    price: 239999,
    status: true,
    stock: 12,
  },
  {
    title: 'Juego de Sábanas Queen 600H',
    description:
      'Juego de sábanas de algodón de 600 hilos con tacto suave y excelente respirabilidad. Brinda descanso premium en cualquier estación.',
    price: 99999,
    status: true,
    stock: 28,
  },
  {
    title: 'Acolchado Nórdico Reversible',
    description:
      'Acolchado reversible con relleno hipoalergénico y costuras reforzadas. Mantiene el calor sin perder ligereza durante el invierno.',
    price: 179999,
    status: true,
    stock: 22,
  },
  {
    title: 'Set Almohadones Decorativos x4',
    description:
      'Set de almohadones con fundas desmontables y texturas combinadas. Aporta color y confort a sillones, camas y espacios de estar.',
    price: 59999,
    status: true,
    stock: 37,
  },
  {
    title: 'Cortinas Blackout Premium',
    description:
      'Cortinas blackout con terminación térmica y sistema de ojales metálicos. Reducen entrada de luz y ayudan al aislamiento del ambiente.',
    price: 129999,
    status: true,
    stock: 24,
  },
  {
    title: 'Organizador Zapatero 5 Niveles',
    description:
      'Zapatero de múltiples niveles con estructura liviana y diseño compacto. Optimiza el orden del hogar en dormitorios o pasillos.',
    price: 74999,
    status: true,
    stock: 33,
  },
  {
    title: 'Perchero Metálico Industrial',
    description:
      'Perchero de caño reforzado con estante inferior y gran capacidad de carga. Ideal para recibidores, vestidores o locales pequeños.',
    price: 114999,
    status: true,
    stock: 17,
  },
  {
    title: 'Mueble TV Escandinavo 180cm',
    description:
      'Rack para TV de estilo escandinavo con puertas corredizas y espacio para dispositivos. Combina diseño funcional y gran capacidad de guardado.',
    price: 499999,
    status: true,
    stock: 8,
  },
  {
    title: 'Espejo Decorativo Redondo 80cm',
    description:
      'Espejo de marco fino metálico con estética moderna para ampliar visualmente espacios. Perfecto para living, baño o dormitorio principal.',
    price: 159999,
    status: true,
    stock: 15,
  },
  {
    title: 'Biblioteca Slim 6 Estantes',
    description:
      'Biblioteca vertical de seis estantes con estructura robusta y diseño compacto. Permite organizar libros, decoración y accesorios.',
    price: 209999,
    status: true,
    stock: 12,
  },
  {
    title: 'Set Vajilla Cerámica 24 Piezas',
    description:
      'Vajilla de cerámica esmaltada con diseño sobrio y alta durabilidad. Incluye platos playos, hondos, postre y bowls para seis personas.',
    price: 189999,
    status: true,
    stock: 20,
  },
  {
    title: 'Canasto de Ropa Plegable 90L',
    description:
      'Canasto plegable con interior impermeable y asas reforzadas para transporte cómodo. Solución práctica para orden y lavado semanal.',
    price: 34999,
    status: true,
    stock: 46,
  },
  {
    title: 'Reloj de Pared Minimal 40cm',
    description:
      'Reloj decorativo de pared con mecanismo silencioso y numeración moderna. Agrega un detalle funcional y elegante a cualquier ambiente.',
    price: 47999,
    status: true,
    stock: 31,
  },
  {
    title: 'Difusor de Aromas Ultrasonic',
    description:
      'Difusor ultrasónico con luz ambiental LED y temporizador configurable. Mejora el clima del hogar con aceites esenciales y aromaterapia.',
    price: 69999,
    status: true,
    stock: 26,
  },
  {
    title: 'Juego Toallas Algodón x5',
    description:
      'Set de toallas de algodón peinado con gran capacidad de absorción y secado rápido. Incluye medidas para manos, cuerpo y rostro.',
    price: 89999,
    status: true,
    stock: 35,
  },
  {
    title: 'Mesa Comedor Extendible 6/8',
    description:
      'Mesa de comedor extensible con superficie resistente y diseño contemporáneo. Se adapta a reuniones diarias y encuentros familiares.',
    price: 899999,
    status: true,
    stock: 7,
  },
  {
    title: 'Sillón Reclinable Relax Plus',
    description:
      'Sillón reclinable acolchado con apoyapiés integrado y respaldo ergonómico. Pensado para descanso prolongado y máximo confort en el hogar.',
    price: 999999,
    status: false,
    stock: 0,
  },
];

const seedProducts = [
  ...withCodes(technologyProducts, 'tecnologia', 'TEC'),
  ...withCodes(kitchenProducts, 'cocina', 'COC'),
  ...withCodes(cleaningProducts, 'limpieza', 'LIM'),
  ...withCodes(homeProducts, 'hogar', 'HOG'),
];

async function runSeed() {
  try {
    await connectMongo();
    await Product.deleteMany({});
    await Product.insertMany(seedProducts);

    console.log(`Seed completado: ${seedProducts.length} productos cargados`);
    process.exit(0);
  } catch (error) {
    console.error('Error ejecutando seed:', error.message);
    process.exit(1);
  }
}

runSeed();
