import { Categoria, Producto } from '../models';

export const CATEGORIAS_INVENTARIO: Categoria[] = [
  {
    "id": 1,
    "nombre": "Procesador / CPU",
    "slug": "procesador_cpu",
    "fichaTecnica": "procesador_cpu"
  },
  {
    "id": 2,
    "nombre": "Tarjeta Gráfica / GPU",
    "slug": "tarjeta_grafica_gpu",
    "fichaTecnica": "tarjeta_grafica_gpu"
  },
  {
    "id": 3,
    "nombre": "Placa Madre",
    "slug": "placa_madre",
    "fichaTecnica": "placa_madre"
  },
  {
    "id": 4,
    "nombre": "Memoria RAM",
    "slug": "memoria_ram",
    "fichaTecnica": "memoria_ram"
  },
  {
    "id": 5,
    "nombre": "Almacenamiento",
    "slug": "almacenamiento",
    "fichaTecnica": "almacenamiento"
  },
  {
    "id": 6,
    "nombre": "Fuente de Alimentación",
    "slug": "fuente_alimentacion_psu",
    "fichaTecnica": "fuente_alimentacion_psu"
  },
  {
    "id": 7,
    "nombre": "Refrigeración",
    "slug": "refrigeracion",
    "fichaTecnica": "refrigeracion"
  },
  {
    "id": 8,
    "nombre": "Gabinete",
    "slug": "gabinete_case",
    "fichaTecnica": "gabinete_case"
  },
  {
    "id": 9,
    "nombre": "Periféricos",
    "slug": "perifericos",
    "fichaTecnica": "perifericos"
  }
];

export const PRODUCTOS_INVENTARIO: Producto[] = [
  {
    "id": 1,
    "nombre": "ASUS PRIME B550M-K",
    "descripcion": "Esta es una placa base de formato Micro-ATX diseñada para procesadores de AMD utilizando el socket AM4 y el chipset B550. Está muy bien equipada para montar tu PC, ya que incluye cuatro ranuras para memoria RAM DDR4 y te permite instalar almacenamiento ultrarrápido gracias a sus dos puertos M.2 con soporte para tecnología PCIe 4.0.",
    "precio": 299.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/ASUS PRIME B550M-K.png",
    "categoria": {
      "id": 1,
      "nombre": "Procesador / CPU",
      "slug": "procesador_cpu"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "nucleos_hilos": "14 núcleos / 20 hilos",
      "frecuencia_base_turbo_ghz": "3.8 GHz / 5.5 GHz",
      "cache_l2_l3": "32 MB L3",
      "socket_generacion": "LGA 1700",
      "tdp_watts": 125
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 2,
    "nombre": "DeepCool LS720 ARGB 360mm",
    "descripcion": "Se trata de un sistema de refrigeración líquida (AIO) de alto rendimiento con un enorme radiador de 360 mm. Para mantener las temperaturas a raya, incorpora tres ventiladores FC120 ARGB PWM de 120 mm, y su bomba de agua de cuarta generación destaca visualmente por tener un elegante diseño de espejo infinito. Además, es muy versátil, ya que es compatible con los sockets modernos como Intel LGA 1700/1200 y AMD AM5/AM4.",
    "precio": 229.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/DeepCool LS720 ARGB 360mm.png",
    "categoria": {
      "id": 7,
      "nombre": "Refrigeración",
      "slug": "refrigeracion"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "tdp_soportado_watts": 300,
      "tamano_radiador_ventilador_mm": "360 mm (3x 120mm)"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 3,
    "nombre": "Intel Core Ultra 7 (Series 2) Unlocked",
    "descripcion": "Este es un potente procesador de nueva generación basado en la arquitectura Arrow Lake y diseñado para el zócalo LGA 1851. Al ser una versión \"Unlocked\" (desbloqueada), te da la libertad de hacerle overclock para exprimir aún más su rendimiento. Una de sus grandes ventajas es que integra una NPU dedicada para tareas de inteligencia artificial y destaca por tener una eficiencia energética muy mejorada.",
    "precio": 389.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/Intel Core Ultra 7 (Series 2) Unlocked.png",
    "categoria": {
      "id": 1,
      "nombre": "Procesador / CPU",
      "slug": "procesador_cpu"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "nucleos_hilos": "16 núcleos / 24 hilos",
      "frecuencia_base_turbo_ghz": "3.8 GHz / 5.5 GHz",
      "cache_l2_l3": "32 MB L3",
      "socket_generacion": "LGA 1851",
      "tdp_watts": 120
    },
    "nuevo": true,
    "oferta": false
  },
  {
    "id": 4,
    "nombre": "Intel Core Ultra 5 (Series 2) Unlocked",
    "descripcion": "Estamos ante un procesador muy equilibrado de la arquitectura Arrow Lake para el zócalo LGA 1851. Orientado a la gama media-alta, es ideal tanto para gaming como para multitarea exigente. Al igual que su hermano mayor, tiene el multiplicador desbloqueado, lo que te permite ajustar y potenciar su rendimiento si te gusta el overclocking.",
    "precio": 279.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/Intel Core Ultra 5 (Series 2) Unlocked.png",
    "categoria": {
      "id": 1,
      "nombre": "Procesador / CPU",
      "slug": "procesador_cpu"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "nucleos_hilos": "14 núcleos / 20 hilos",
      "frecuencia_base_turbo_ghz": "3.8 GHz / 5.5 GHz",
      "cache_l2_l3": "32 MB L3",
      "socket_generacion": "LGA 1851",
      "tdp_watts": 65
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 5,
    "nombre": "Intel Core Ultra 9 (Series 2)",
    "descripcion": "Este es el procesador tope de gama de la serie Arrow Lake para el zócalo LGA 1851. Está pensado para los usuarios más entusiastas que buscan el máximo rendimiento posible, ya que te ofrece la mayor cantidad de núcleos de rendimiento y eficiencia de toda su generación, ideal para tareas ultra pesadas o el gaming más extremo.",
    "precio": 599.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/Intel Core Ultra 9 (Series 2).png",
    "categoria": {
      "id": 1,
      "nombre": "Procesador / CPU",
      "slug": "procesador_cpu"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "nucleos_hilos": "24 núcleos / 32 hilos",
      "frecuencia_base_turbo_ghz": "3.8 GHz / 5.5 GHz",
      "cache_l2_l3": "32 MB L3",
      "socket_generacion": "LGA 1851",
      "tdp_watts": 170
    },
    "nuevo": false,
    "oferta": true
  },
  {
    "id": 6,
    "nombre": "AMD Ryzen 9 9000 Series con 3D V-Cache",
    "descripcion": "Este brutal procesador, basado en la moderna arquitectura Zen 5 para el zócalo AM5, es una auténtica bestia para videojuegos. Su secreto radica en la tecnología 3D V-Cache, la cual apila una cantidad masiva de memoria caché L3 directamente en el chip, logrando así que los juegos alcancen las tasas de cuadros por segundo más altas del mercado.",
    "precio": 599.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/AMD Ryzen 9 9000 Series con 3D V-Cache.png",
    "categoria": {
      "id": 1,
      "nombre": "Procesador / CPU",
      "slug": "procesador_cpu"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "nucleos_hilos": "24 núcleos / 32 hilos",
      "frecuencia_base_turbo_ghz": "3.8 GHz / 5.5 GHz",
      "cache_l2_l3": "36 MB L3 / 96 MB 3D V-Cache",
      "socket_generacion": "AM5",
      "tdp_watts": 170
    },
    "nuevo": true,
    "oferta": false
  },
  {
    "id": 7,
    "nombre": "Gigabyte GeForce RTX 5080 GAMING OC 16G",
    "descripcion": "Esta es una impresionante tarjeta gráfica impulsada por la arquitectura NVIDIA Blackwell. Viene equipada con 16 GB de rapidísima memoria VRAM GDDR7 y un masivo sistema de refrigeración WINDFORCE 3X con tres ventiladores para mantenerla fresca. Además, cuenta con overclock de fábrica para darte un extra de potencia y soporta la última tecnología de escalado DLSS 4.",
    "precio": 1199.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/Gigabyte GeForce RTX 5080 GAMING OC 16G.png",
    "categoria": {
      "id": 2,
      "nombre": "Tarjeta Gráfica / GPU",
      "slug": "tarjeta_grafica_gpu"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "vram_capacidad_gb": 16,
      "vram_tipo": "GDDR6X",
      "nucleos_procesamiento": 10752,
      "ancho_bus_bits": 256,
      "tdp_conector_alimentacion": "360 W (16-pin PCIe Gen 5)",
      "tdp_watts": 360
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 8,
    "nombre": "Gigabyte GeForce RTX 5090 GAMING OC 32G",
    "descripcion": "Estamos hablando de la tarjeta gráfica insignia absoluta de NVIDIA con arquitectura Blackwell, diseñada para jugar sin problemas en resoluciones 4K e incluso 8K, o para trabajos pesadísimos de Inteligencia Artificial. Cuenta con unos increíbles 32 GB de memoria VRAM GDDR7 y está acompañada por el inmenso disipador WINDFORCE 3X que garantiza que toda esa potencia bruta se mantenga a buena temperatura.",
    "precio": 2499.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/Gigabyte GeForce RTX 5090 GAMING OC 32G.png",
    "categoria": {
      "id": 2,
      "nombre": "Tarjeta Gráfica / GPU",
      "slug": "tarjeta_grafica_gpu"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "vram_capacidad_gb": 32,
      "vram_tipo": "GDDR6X",
      "nucleos_procesamiento": 16384,
      "ancho_bus_bits": 512,
      "tdp_conector_alimentacion": "575 W (16-pin PCIe Gen 5)",
      "tdp_watts": 575
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 9,
    "nombre": "Cooler Master MasterCase H500",
    "descripcion": "Este es un gabinete de formato Mid-Tower que destaca muchísimo por su excelente flujo de aire. Para lograrlo, incluye de fábrica dos ventiladores frontales gigantes de 200 mm con iluminación ARGB y uno trasero de 120 mm. Físicamente luce genial, permitiéndote lucir tus componentes gracias a su panel lateral de cristal templado, y te da la opción de usar un panel frontal de malla o acrílico transparente según tu gusto.",
    "precio": 149.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/Cooler Master MasterCase H500.png",
    "categoria": {
      "id": 8,
      "nombre": "Gabinete",
      "slug": "gabinete_case"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "compatibilidad_factor_forma": "E-ATX / ATX / Micro-ATX / Mini-ITX",
      "longitud_max_gpu": 380,
      "flujo_aire_airflow": "Mesh frontal de alto flujo con filtros antipolvo"
    },
    "nuevo": true,
    "oferta": false
  },
  {
    "id": 10,
    "nombre": "Sapphire PURE AMD Radeon RX 9070 XT 16GB",
    "descripcion": "Se trata de una tarjeta gráfica de muy alto rendimiento ensamblada por Sapphire para su elegante línea PURE. Cuenta con 16 GB de memoria de video y destaca muchísimo por su hermoso diseño en color blanco inmaculado, respaldado por un sistema de refrigeración de triple ventilador que garantiza excelentes temperaturas mientras juegas.",
    "precio": 649.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/Sapphire PURE AMD Radeon RX 9070 XT 16GB.png",
    "categoria": {
      "id": 2,
      "nombre": "Tarjeta Gráfica / GPU",
      "slug": "tarjeta_grafica_gpu"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "vram_capacidad_gb": 16,
      "vram_tipo": "GDDR6",
      "nucleos_procesamiento": 6144,
      "ancho_bus_bits": 256,
      "tdp_conector_alimentacion": "304 W (16-pin PCIe Gen 5)",
      "tdp_watts": 304
    },
    "nuevo": false,
    "oferta": true
  },
  {
    "id": 11,
    "nombre": "ASUS PRIME AMD Radeon RX 9070 XT OC Edition 16GB",
    "descripcion": "Esta es una potente tarjeta gráfica de ASUS que te ofrece 16 GB de memoria VRAM GDDR6. Pertenece a la línea PRIME, lo que se traduce en un diseño muy sobrio y elegante en tonos negro y plata. Viene con un sistema de enfriamiento de tres ventiladores y, al ser una edición OC, trae un overclock aplicado desde fábrica para que obtengas más rendimiento directamente al sacarla de la caja.",
    "precio": 649.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/ASUS PRIME AMD Radeon RX 9070 XT OC Edition 16GB.png",
    "categoria": {
      "id": 2,
      "nombre": "Tarjeta Gráfica / GPU",
      "slug": "tarjeta_grafica_gpu"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "vram_capacidad_gb": 16,
      "vram_tipo": "GDDR6",
      "nucleos_procesamiento": 6144,
      "ancho_bus_bits": 256,
      "tdp_conector_alimentacion": "304 W (16-pin PCIe Gen 5)",
      "tdp_watts": 304
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 12,
    "nombre": "Noctua NH-D15 chromax.black",
    "descripcion": "Este es uno de los mejores disipadores por aire para procesadores del mercado. Tiene un diseño masivo de doble torre térmica y viene acompañado de dos silenciosos ventiladores NF-A15 HS-PWM de 140 mm. Lo mejor de esta edición \"chromax.black\" es que abandona los colores tradicionales de la marca para ofrecerte un acabado totalmente negro, desde el disipador y los heatpipes hasta los propios ventiladores.",
    "precio": 299.0,
    "stock": 15,
    "imagenUrl": null,
    "categoria": {
      "id": 1,
      "nombre": "Procesador / CPU",
      "slug": "procesador_cpu"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "nucleos_hilos": "14 núcleos / 20 hilos",
      "frecuencia_base_turbo_ghz": "3.8 GHz / 5.5 GHz",
      "cache_l2_l3": "32 MB L3",
      "socket_generacion": "LGA 1700",
      "tdp_watts": 125
    },
    "nuevo": true,
    "oferta": false
  },
  {
    "id": 13,
    "nombre": "HyperX Predator DDR4 RGB",
    "descripcion": "Estos son módulos de memoria RAM DDR4 pensados para darte alto rendimiento con un estilo agresivo. Cuentan con un robusto disipador de aluminio en color negro que mantiene las temperaturas controladas, y en su parte superior lucen una espectacular barra de iluminación RGB dinámica que puedes sincronizar perfectamente con el software de tu placa base.",
    "precio": 129.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/HyperX Predator DDR4 RGB.png",
    "categoria": {
      "id": 3,
      "nombre": "Placa Madre",
      "slug": "placa_madre"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "chipset": "Intel B360",
      "factor_forma": "ATX",
      "fases_alimentacion_vrm": 8,
      "conectividad_pcie_m2_wifi_audio": "PCIe 4.0 / Dual M.2 / WiFi 6E / Realtek HD Audio"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 14,
    "nombre": "ASUS ROG Strix Helios",
    "descripcion": "Este es un imponente gabinete de tamaño Mid a Full-Tower construido con materiales súper premium. Su chasis utiliza aluminio cepillado de alta calidad y cuenta con nada menos que tres paneles de cristal templado ahumado para que exhibas todo tu hardware. Como detalles únicos, incluye unas prácticas asas de tela para facilitar su transporte y una llamativa iluminación Aura Sync RGB integrada en su panel frontal.",
    "precio": 429.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/ASUS ROG Strix Helios.png",
    "categoria": {
      "id": 8,
      "nombre": "Gabinete",
      "slug": "gabinete_case"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "compatibilidad_factor_forma": "E-ATX / ATX / Micro-ATX / Mini-ITX",
      "longitud_max_gpu": 450,
      "flujo_aire_airflow": "Mesh frontal de alto flujo con filtros antipolvo"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 15,
    "nombre": "TEAMGROUP T-Force Delta RGB DDR5",
    "descripcion": "Se trata de memoria RAM de última generación DDR5 que combina gran velocidad con un diseño espectacular. Su disipador de aluminio tiene un corte geométrico y minimalista muy moderno, pero lo que más llama la atención es su iluminación RGB superior que ofrece un ángulo de visión ultra amplio de 120 grados, llenando tu PC de color.",
    "precio": 159.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/TEAMGROUP T-Force Delta RGB DDR5.png",
    "categoria": {
      "id": 4,
      "nombre": "Memoria RAM",
      "slug": "memoria_ram"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "capacidad_gb": 32,
      "tipo_ddr": "DDR5",
      "frecuencia_mts": 6000,
      "latencia_cl": "CL30",
      "soporte_perfil_xmp_expo": true
    },
    "nuevo": true,
    "oferta": true
  },
  {
    "id": 16,
    "nombre": "AMD Ryzen Threadripper 9000 Series",
    "descripcion": "Este es un procesador de categoría HEDT (para estaciones de trabajo) basado en la potente arquitectura Zen 5. Está diseñado específicamente para profesionales que necesitan un poder de cómputo colosal, como renderizado 3D masivo o manejo de servidores, ya que ofrece una cantidad brutal de núcleos y una enorme cantidad de líneas PCIe para conectar múltiples dispositivos a máxima velocidad.",
    "precio": 2999.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/AMD Ryzen Threadripper 9000 Series.png",
    "categoria": {
      "id": 1,
      "nombre": "Procesador / CPU",
      "slug": "procesador_cpu"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "nucleos_hilos": "24 núcleos / 32 hilos",
      "frecuencia_base_turbo_ghz": "3.8 GHz / 5.5 GHz",
      "cache_l2_l3": "32 MB L3",
      "socket_generacion": "AM5",
      "tdp_watts": 350
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 17,
    "nombre": "DeepCool Castle 240EX RGB",
    "descripcion": "Se trata de un sistema de refrigeración líquida de circuito cerrado (AIO) que utiliza un radiador de 240 mm y dos ventiladores de 120 mm. Su punto más destacado a nivel visual es el bloque de la bomba, el cual incorpora un precioso efecto de espejo infinito RGB, y además te permite personalizar el logo interior de DeepCool para darle un toque único a tu armado.",
    "precio": 129.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/DeepCool Castle 240EX RGB.png",
    "categoria": {
      "id": 7,
      "nombre": "Refrigeración",
      "slug": "refrigeracion"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "tdp_soportado_watts": 220,
      "tamano_radiador_ventilador_mm": "240 mm (2x 120mm)"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 18,
    "nombre": "ASUS ROG Maximus XII Extreme",
    "descripcion": "Esta es una placa base de formato E-ATX de la gama más alta y entusiasta de ASUS, equipada con el socket Intel LGA 1200 y el chipset Z490. Está construida sin compromisos, orientada al overclocking extremo, y utiliza componentes de altísima calidad. Un detalle increíble es que integra una pequeña pantalla OLED donde puedes monitorear temperaturas o poner animaciones personalizadas.",
    "precio": 599.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/ASUS ROG Maximus XII Extreme.png",
    "categoria": {
      "id": 3,
      "nombre": "Placa Madre",
      "slug": "placa_madre"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "chipset": "Intel B360",
      "factor_forma": "Micro-ATX",
      "fases_alimentacion_vrm": 8,
      "conectividad_pcie_m2_wifi_audio": "PCIe 4.0 / Dual M.2 / WiFi 6E / Realtek HD Audio"
    },
    "nuevo": true,
    "oferta": false
  },
  {
    "id": 19,
    "nombre": "Corsair Carbide Series SPEC-04 (Negro/Amarillo)",
    "descripcion": "Estamos ante un gabinete Mid-Tower con una estética muy llamativa y agresiva. Su diseño se caracteriza por un panel frontal asimétrico y angular que combina el color negro con vibrantes detalles en amarillo. Dependiendo de la versión exacta, cuenta con una ventana lateral que te permite observar el interior de tu equipo.",
    "precio": 89.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/Corsair Carbide Series SPEC-04 (NegroAmarillo).png",
    "categoria": {
      "id": 8,
      "nombre": "Gabinete",
      "slug": "gabinete_case"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "compatibilidad_factor_forma": "E-ATX / ATX / Micro-ATX / Mini-ITX",
      "longitud_max_gpu": 380,
      "flujo_aire_airflow": "Mesh frontal de alto flujo con filtros antipolvo"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 20,
    "nombre": "Noctua NH-D15 G2",
    "descripcion": "Esta es la esperada segunda generación del rey de los disipadores por aire. Mantiene el brutal diseño de doble torre térmica pero optimiza su base de contacto y aumenta la densidad de las aletas para enfriar aún mejor. Viene equipado con dos ventiladores Noctua de 140 mm de próxima generación, manteniendo los clásicos y emblemáticos colores marrón y beige de la marca.",
    "precio": 129.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/Noctua NH-D15 G2.png",
    "categoria": {
      "id": 7,
      "nombre": "Refrigeración",
      "slug": "refrigeracion"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "tdp_soportado_watts": 300,
      "tamano_radiador_ventilador_mm": "240 mm (2x 120mm)"
    },
    "nuevo": false,
    "oferta": true
  },
  {
    "id": 21,
    "nombre": "DeepCool Castle 240 RGB",
    "descripcion": "Este es otro excelente sistema de refrigeración líquida AIO de DeepCool con un radiador de 240 mm. Al igual que otros modelos de la familia Castle, su principal atractivo es la bomba de agua con forma cilíndrica, que cuenta con una cubierta superior que proyecta un espectacular efecto de espejo infinito y una iluminación RGB muy inmersiva.",
    "precio": 129.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/DeepCool Castle 240 RGB.png",
    "categoria": {
      "id": 7,
      "nombre": "Refrigeración",
      "slug": "refrigeracion"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "tdp_soportado_watts": 220,
      "tamano_radiador_ventilador_mm": "240 mm (2x 120mm)"
    },
    "nuevo": true,
    "oferta": false
  },
  {
    "id": 22,
    "nombre": "Corsair Carbide Series SPEC-04 (Negro/Rojo)",
    "descripcion": "Este gabinete Mid-Tower es idéntico al modelo SPEC-04 anterior en cuanto a su formato y su distintivo diseño frontal asimétrico y angular. La única gran diferencia es su esquema de colores, ya que esta versión reemplaza los detalles amarillos por unos agresivos acentos en color rojo a lo largo de la parrilla frontal.",
    "precio": 89.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/Corsair Carbide Series SPEC-04 (NegroRojo).png",
    "categoria": {
      "id": 8,
      "nombre": "Gabinete",
      "slug": "gabinete_case"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "compatibilidad_factor_forma": "E-ATX / ATX / Micro-ATX / Mini-ITX",
      "longitud_max_gpu": 380,
      "flujo_aire_airflow": "Mesh frontal de alto flujo con filtros antipolvo"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 23,
    "nombre": "ASUS ROG Ryujin III 360 ARGB Hatsune Miku Edition",
    "descripcion": "Esta es una refrigeración líquida premium de 360 mm, pero en una edición súper especial dedicada a Hatsune Miku. No solo incluye ventiladores ARGB y detalles en color turquesa inspirados en el personaje, sino que la bomba cuenta con una increíble pantalla LCD a color de 3.5 pulgadas donde puedes reproducir métricas del sistema o animaciones personalizadas de Miku.",
    "precio": 229.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/ASUS ROG Ryujin III 360 ARGB Hatsune Miku Edition.png",
    "categoria": {
      "id": 7,
      "nombre": "Refrigeración",
      "slug": "refrigeracion"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "tdp_soportado_watts": 300,
      "tamano_radiador_ventilador_mm": "360 mm (3x 120mm)"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 24,
    "nombre": "ASUS ROG Hyperion GR701 EVA-02 Edition",
    "descripcion": "Este monumental gabinete Full-Tower es una pieza de colección, siendo una edición especial de Evangelion basada en la Unidad-02 de Asuka. Su diseño exterior en colores rojo, negro y verde es impresionante. Posee una estructura de aluminio en forma de X, puertas batientes dobles y un espacio interior masivo capaz de albergar los sistemas de refrigeración más grandes del mercado.",
    "precio": 429.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/ASUS ROG Hyperion GR701 EVA-02 Edition.png",
    "categoria": {
      "id": 8,
      "nombre": "Gabinete",
      "slug": "gabinete_case"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "compatibilidad_factor_forma": "E-ATX / ATX / Micro-ATX / Mini-ITX",
      "longitud_max_gpu": 450,
      "flujo_aire_airflow": "Mesh frontal de alto flujo con filtros antipolvo"
    },
    "nuevo": true,
    "oferta": false
  },
  {
    "id": 25,
    "nombre": "Kingston FURY Beast DDR4",
    "descripcion": "Si buscas memoria RAM DDR4 confiable y sin complicaciones, estos módulos son perfectos. Ofrecen un rendimiento excelente y sumamente estable gracias a su compatibilidad \"Plug N Play\". A nivel estético, cuentan con un disipador de calor de aluminio de bajo perfil en color negro que facilita su instalación bajo disipadores grandes, prescindiendo de la iluminación RGB.",
    "precio": 79.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/Kingston FURY Beast DDR4.png",
    "categoria": {
      "id": 4,
      "nombre": "Memoria RAM",
      "slug": "memoria_ram"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "capacidad_gb": 16,
      "tipo_ddr": "DDR4",
      "frecuencia_mts": 3600,
      "latencia_cl": "CL16",
      "soporte_perfil_xmp_expo": true
    },
    "nuevo": false,
    "oferta": true
  },
  {
    "id": 26,
    "nombre": "AMD Ryzen 7 9800X3D",
    "descripcion": "Este procesador con arquitectura Zen 5 para el zócalo AM5 es, sencillamente, uno de los mejores del mundo para jugar. Utiliza la revolucionaria tecnología 3D V-Cache de AMD, que le proporciona una cantidad colosal de memoria caché para que los videojuegos se ejecuten con las mayores tasas de fotogramas posibles, brindando una fluidez sin igual en resoluciones altas.",
    "precio": 599.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/AMD Ryzen 7 9800X3D.png",
    "categoria": {
      "id": 1,
      "nombre": "Procesador / CPU",
      "slug": "procesador_cpu"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "nucleos_hilos": "16 núcleos / 24 hilos",
      "frecuencia_base_turbo_ghz": "3.8 GHz / 5.5 GHz",
      "cache_l2_l3": "36 MB L3 / 96 MB 3D V-Cache",
      "socket_generacion": "AM5",
      "tdp_watts": 120
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 27,
    "nombre": "AMD Ryzen 5 9600X",
    "descripcion": "Este chip es el rey de la gama media en la arquitectura Zen 5 (socket AM5). Generalmente equipado con 6 núcleos y 12 hilos, te ofrece un altísimo rendimiento a un precio más contenido, siendo una opción absolutamente fantástica para montar un equipo equilibrado que pueda con videojuegos modernos y tareas de productividad sin despeinarse.",
    "precio": 279.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/AMD Ryzen 5 9600X.png",
    "categoria": {
      "id": 1,
      "nombre": "Procesador / CPU",
      "slug": "procesador_cpu"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "nucleos_hilos": "24 núcleos / 32 hilos",
      "frecuencia_base_turbo_ghz": "3.8 GHz / 5.5 GHz",
      "cache_l2_l3": "32 MB L3",
      "socket_generacion": "AM5",
      "tdp_watts": 65
    },
    "nuevo": true,
    "oferta": false
  },
  {
    "id": 28,
    "nombre": "ASUS PRIME AMD Radeon RX 9060 XT OC Edition 16GB",
    "descripcion": "Esta tarjeta gráfica es una opción formidable para la gama media, ideal para jugar con fluidez en resolución 1440p. Con un generoso búfer de 16 GB de memoria, pertenece a la sobria línea PRIME de ASUS, lo que garantiza un diseño elegante y viene con overclock de fábrica para brindarte un extra de potencia al instante.",
    "precio": 399.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/ASUS PRIME AMD Radeon RX 9060 XT OC Edition 16GB.png",
    "categoria": {
      "id": 2,
      "nombre": "Tarjeta Gráfica / GPU",
      "slug": "tarjeta_grafica_gpu"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "vram_capacidad_gb": 16,
      "vram_tipo": "GDDR6",
      "nucleos_procesamiento": 6144,
      "ancho_bus_bits": 256,
      "tdp_conector_alimentacion": "190 W (16-pin PCIe Gen 5)",
      "tdp_watts": 190
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 29,
    "nombre": "G.Skill Trident Z Royal",
    "descripcion": "Posiblemente las memorias RAM más lujosas del mercado. Estos módulos destacan inmediatamente por su acabado pulido tipo espejo en color oro. Pero lo que las hace realmente únicas es su iluminación RGB superior, diseñada con una barra cristalina que simula diamantes o joyas, refractando la luz de una manera espectacular dentro de tu PC.",
    "precio": 159.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/G.Skill Trident Z Royal.png",
    "categoria": {
      "id": 4,
      "nombre": "Memoria RAM",
      "slug": "memoria_ram"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "capacidad_gb": 16,
      "tipo_ddr": "DDR4",
      "frecuencia_mts": 3600,
      "latencia_cl": "CL16",
      "soporte_perfil_xmp_expo": true
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 30,
    "nombre": "ASUS TUF Gaming LC III 360 ARGB",
    "descripcion": "Se trata de un sistema de refrigeración líquida muy resistente y confiable de la línea TUF. Cuenta con un radiador de 360 mm acompañado de tres ventiladores ARGB optimizados para alta presión estática. El bloque de agua posee un diseño industrial robusto con la bomba integrada de bajo ruido y el logotipo de TUF elegantemente iluminado.",
    "precio": 229.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/ASUS TUF Gaming LC III 360 ARGB.png",
    "categoria": {
      "id": 7,
      "nombre": "Refrigeración",
      "slug": "refrigeracion"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "tdp_soportado_watts": 300,
      "tamano_radiador_ventilador_mm": "360 mm (3x 120mm)"
    },
    "nuevo": true,
    "oferta": true
  },
  {
    "id": 31,
    "nombre": "ASUS TUF Gaming GeForce RTX 5070 OC Edition 12GB",
    "descripcion": "Esta potente tarjeta gráfica con arquitectura NVIDIA Blackwell te ofrece 12 GB de memoria GDDR7. Fiel a la filosofía TUF, está construida como un tanque: posee una carcasa metálica muy robusta, un backplate trasero reforzado y un eficiente sistema de refrigeración de triple ventilador Axial-tech, todo esto con overclocking de fábrica.",
    "precio": 599.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/ASUS TUF Gaming GeForce RTX 5070 OC Edition 12GB.png",
    "categoria": {
      "id": 2,
      "nombre": "Tarjeta Gráfica / GPU",
      "slug": "tarjeta_grafica_gpu"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "vram_capacidad_gb": 12,
      "vram_tipo": "GDDR6X",
      "nucleos_procesamiento": 6144,
      "ancho_bus_bits": 192,
      "tdp_conector_alimentacion": "250 W (16-pin PCIe Gen 5)",
      "tdp_watts": 250
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 32,
    "nombre": "Corsair Vengeance RGB RS",
    "descripcion": "Estos módulos de memoria RAM DDR4 ofrecen una combinación genial de rendimiento y estética. Están cubiertos por un atractivo disipador de aluminio anodizado en negro decorado con patrones de triángulos. En la parte superior, incorporan una iluminación RGB dinámica súper brillante dividida en 6 zonas que puedes personalizar individualmente.",
    "precio": 69.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/Corsair Vengeance RGB RS.png",
    "categoria": {
      "id": 4,
      "nombre": "Memoria RAM",
      "slug": "memoria_ram"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "capacidad_gb": 32,
      "tipo_ddr": "DDR4",
      "frecuencia_mts": 3600,
      "latencia_cl": "CL16",
      "soporte_perfil_xmp_expo": true
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 33,
    "nombre": "Corsair Vengeance RGB PRO",
    "descripcion": "Se trata de módulos de RAM DDR4 orientados a los amantes de la iluminación. Su disipador de perfil alto tiene pequeñas aberturas para ayudar a la disipación pasiva, pero la verdadera estrella es su inmensa barra de luz RGB multizona en el borde superior, la cual ofrece una de las iluminaciones más vívidas y fáciles de sincronizar del mercado.",
    "precio": 159.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/Corsair Vengeance RGB PRO.png",
    "categoria": {
      "id": 4,
      "nombre": "Memoria RAM",
      "slug": "memoria_ram"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "capacidad_gb": 32,
      "tipo_ddr": "DDR4",
      "frecuencia_mts": 3600,
      "latencia_cl": "CL16",
      "soporte_perfil_xmp_expo": true
    },
    "nuevo": true,
    "oferta": false
  },
  {
    "id": 34,
    "nombre": "ASUS TUF Gaming GT502",
    "descripcion": "Este es un innovador gabinete Mid-Tower que utiliza un diseño de doble cámara, separando los componentes que más se calientan para mejorar el flujo de aire. Lo más llamativo es que prescinde del pilar frontal, uniendo dos paneles de cristal templado para darte una vista panorámica perfecta de tu hardware. Como extra, incorpora unas robustas asas de tela tejida que soportan hasta 30 kilos.",
    "precio": 149.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/ASUS TUF Gaming GT502.png",
    "categoria": {
      "id": 8,
      "nombre": "Gabinete",
      "slug": "gabinete_case"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "compatibilidad_factor_forma": "E-ATX / ATX / Micro-ATX / Mini-ITX",
      "longitud_max_gpu": 380,
      "flujo_aire_airflow": "Mesh frontal de alto flujo con filtros antipolvo"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 35,
    "nombre": "ASUS PRIME B460M-A R2.0",
    "descripcion": "Esta placa base en formato Micro-ATX está diseñada para procesadores Intel de décima generación (socket LGA 1200 y chipset B460). Es una opción muy completa y económica que te proporciona cuatro ranuras para que instales tu memoria RAM DDR4, además de contar con puertos SATA y ranuras M.2 para conectar tus discos de almacenamiento rápido.",
    "precio": 299.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/ASUS PRIME B460M-A R2.0.png",
    "categoria": {
      "id": 1,
      "nombre": "Procesador / CPU",
      "slug": "procesador_cpu"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "nucleos_hilos": "14 núcleos / 20 hilos",
      "frecuencia_base_turbo_ghz": "3.8 GHz / 5.5 GHz",
      "cache_l2_l3": "32 MB L3",
      "socket_generacion": "LGA 1700",
      "tdp_watts": 125
    },
    "nuevo": false,
    "oferta": true
  },
  {
    "id": 36,
    "nombre": "Kingston NV2 500GB",
    "descripcion": "Este es un disco de estado sólido (SSD) en formato compacto M.2 2280 que te ofrece 500 GB de almacenamiento. Es una opción excelente para actualizar tu equipo, ya que aprovecha la interfaz PCIe 4.0 NVMe para entregarte velocidades de lectura muy rápidas de hasta 3500 MB/s, lo que hará que Windows y tus programas abran en un abrir y cerrar de ojos.",
    "precio": 49.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/Kingston NV2 500GB.png",
    "categoria": {
      "id": 5,
      "nombre": "Almacenamiento",
      "slug": "almacenamiento"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "formato_interfaz": "M.2 NVMe",
      "velocidad_lectura_escritura_mbs": "500 MB/s",
      "durabilidad_tbw": 600
    },
    "nuevo": true,
    "oferta": false
  },
  {
    "id": 37,
    "nombre": "Cooler Master MasterCase H500",
    "descripcion": "Este fantástico gabinete Mid-Tower te garantiza un flujo de aire masivo. Viene equipado desde fábrica con dos enormes ventiladores frontales RGB o ARGB de 200 mm que meten muchísimo aire frío. Además, te permite exhibir tus componentes a través de su cristal templado lateral y te da la opción de usar un panel frontal de malla para mejor ventilación.",
    "precio": 149.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/Cooler Master MasterCase H500.png",
    "categoria": {
      "id": 8,
      "nombre": "Gabinete",
      "slug": "gabinete_case"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "compatibilidad_factor_forma": "E-ATX / ATX / Micro-ATX / Mini-ITX",
      "longitud_max_gpu": 380,
      "flujo_aire_airflow": "Mesh frontal de alto flujo con filtros antipolvo"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 38,
    "nombre": "Corsair Vengeance LPX DDR4",
    "descripcion": "Estos módulos de memoria RAM DDR4 están diseñados pensando en el rendimiento y la compatibilidad. Su principal característica es que utilizan un disipador de calor de aluminio puro en color negro con un perfil extremadamente bajo (LPX). Esto las hace perfectas si tienes un gabinete pequeño o si usas un disipador de procesador muy grande que bloquearía memorias más altas.",
    "precio": 299.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/Corsair Vengeance LPX DDR4.png",
    "categoria": {
      "id": 1,
      "nombre": "Procesador / CPU",
      "slug": "procesador_cpu"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "nucleos_hilos": "14 núcleos / 20 hilos",
      "frecuencia_base_turbo_ghz": "3.8 GHz / 5.5 GHz",
      "cache_l2_l3": "32 MB L3",
      "socket_generacion": "LGA 1700",
      "tdp_watts": 125
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 39,
    "nombre": "ASUS TUF Gaming GeForce RTX 5060 Ti OC Edition 8GB",
    "descripcion": "Esta es una sólida tarjeta gráfica de gama media impulsada por la arquitectura NVIDIA Blackwell y equipada con 8 GB de memoria GDDR7. Destaca por su durabilidad de grado militar y su enorme sistema de refrigeración de triple ventilador Axial-tech. Además, al ser la versión OC, viene acelerada de fábrica y soporta tecnologías revolucionarias como DLSS 4.",
    "precio": 389.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/ASUS TUF Gaming GeForce RTX 5060 Ti OC Edition 8GB.png",
    "categoria": {
      "id": 2,
      "nombre": "Tarjeta Gráfica / GPU",
      "slug": "tarjeta_grafica_gpu"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "vram_capacidad_gb": 8,
      "vram_tipo": "GDDR6X",
      "nucleos_procesamiento": 6144,
      "ancho_bus_bits": 192,
      "tdp_conector_alimentacion": "160 W (16-pin PCIe Gen 5)",
      "tdp_watts": 160
    },
    "nuevo": true,
    "oferta": false
  },
  {
    "id": 40,
    "nombre": "ASUS ROG Maximus Z790 Hero EVA-02 Edition",
    "descripcion": "Esta placa base es una auténtica joya de coleccionista. Construida para procesadores Intel (socket LGA 1700), tiene una impresionante temática de Evangelion basada en la Unidad-02 de Asuka con colores rojos y detalles del anime. Más allá de su belleza, es una placa de gama super alta, lista para soportar memorias DDR5, tarjetas PCIe 5.0 y el overclocking más exigente.",
    "precio": 299.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/ASUS ROG Maximus Z790 Hero EVA-02 Edition.png",
    "categoria": {
      "id": 1,
      "nombre": "Procesador / CPU",
      "slug": "procesador_cpu"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "nucleos_hilos": "16 núcleos / 24 hilos",
      "frecuencia_base_turbo_ghz": "3.8 GHz / 5.5 GHz",
      "cache_l2_l3": "32 MB L3",
      "socket_generacion": "AM5",
      "tdp_watts": 125
    },
    "nuevo": false,
    "oferta": true
  },
  {
    "id": 41,
    "nombre": "ASUS ROG Strix B360-F Gaming",
    "descripcion": "Esta placa base de formato ATX está pensada para los procesadores Intel de 8.ª y 9.ª generación (socket LGA 1151). Tiene todo lo que un gamer necesita: un excelente sistema de audio, un diseño agresivo con escudo I/O premontado, disipadores térmicos integrados para tus unidades M.2 y soporte para la famosa iluminación personalizable Aura Sync RGB de ASUS.",
    "precio": 299.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/ASUS ROG Strix B360-F Gaming.jpeg",
    "categoria": {
      "id": 1,
      "nombre": "Procesador / CPU",
      "slug": "procesador_cpu"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "nucleos_hilos": "14 núcleos / 20 hilos",
      "frecuencia_base_turbo_ghz": "3.8 GHz / 5.5 GHz",
      "cache_l2_l3": "32 MB L3",
      "socket_generacion": "LGA 1700",
      "tdp_watts": 125
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 42,
    "nombre": "ASUS ROG Strix B360-H Gaming",
    "descripcion": "Muy similar a su hermana de la serie F, esta placa base ATX para el socket Intel LGA 1151 y chipset B360 te ofrece una fantástica base para tu PC gaming. Resalta visualmente por sus fuertes acentos en color rojo y negro con texto cibernético impreso en la placa. Te proporciona un audio excelente con SupremeFX y cuenta con doble ranura M.2 para almacenamiento de alta velocidad.",
    "precio": 129.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/ASUS ROG Strix B360-H Gaming.jpeg",
    "categoria": {
      "id": 3,
      "nombre": "Placa Madre",
      "slug": "placa_madre"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "chipset": "Intel B360",
      "factor_forma": "Micro-ATX",
      "fases_alimentacion_vrm": 8,
      "conectividad_pcie_m2_wifi_audio": "PCIe 4.0 / Dual M.2 / WiFi 6E / Realtek HD Audio"
    },
    "nuevo": true,
    "oferta": false
  },
  {
    "id": 43,
    "nombre": "Samsung 970 EVO Plus 1TB",
    "descripcion": "Este es un SSD en formato M.2 NVMe que se ganó la reputación de ser uno de los discos PCIe Gen 3 más confiables y rápidos del mercado. Te ofrece 1 TB de capacidad y utiliza la tecnología V-NAND de Samsung, lo que se traduce en un rendimiento altísimo y sostenido, ideal tanto para instalar juegos pesados como para trabajar con edición de video o renderizado.",
    "precio": 89.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/Samsung 970 EVO Plus 1TB.jpeg",
    "categoria": {
      "id": 5,
      "nombre": "Almacenamiento",
      "slug": "almacenamiento"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "formato_interfaz": "M.2 NVMe",
      "velocidad_lectura_escritura_mbs": "3500 / 3000 MB/s",
      "durabilidad_tbw": 600
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 44,
    "nombre": "Samsung 980 1TB",
    "descripcion": "Otro excelente SSD de formato M.2 de Samsung con 1 TB de capacidad, utilizando también la interfaz PCIe Gen 3. A diferencia del modelo EVO Plus, este disco utiliza un diseño \"DRAM-less\", pero lo compensa de forma inteligente usando la tecnología HMB (Host Memory Buffer) para usar una pequeña parte de la RAM de tu PC, manteniendo así un gran rendimiento a un costo más accesible.",
    "precio": 89.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/Samsung 980 1TB.png",
    "categoria": {
      "id": 5,
      "nombre": "Almacenamiento",
      "slug": "almacenamiento"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "formato_interfaz": "M.2 NVMe",
      "velocidad_lectura_escritura_mbs": "500 MB/s",
      "durabilidad_tbw": 600
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 45,
    "nombre": "Kingston A400 960GB",
    "descripcion": "Esta unidad de estado sólido en formato tradicional de 2.5 pulgadas es la opción ideal si necesitas revivir una laptop o PC antigua, o simplemente si buscas gran capacidad a buen precio. Te ofrece 960 GB de espacio y utiliza la interfaz SATA 3. Aunque no es tan rápido como un M.2, es hasta 10 veces más rápido que un disco duro mecánico tradicional, acelerando increíblemente tu sistema.",
    "precio": 89.0,
    "stock": 15,
    "imagenUrl": "/IMAGENES/Kingston A400 960GB.png",
    "categoria": {
      "id": 5,
      "nombre": "Almacenamiento",
      "slug": "almacenamiento"
    },
    "proveedor": {
      "id": 1,
      "nombre": "Distribuidor Oficial"
    },
    "fichaTecnica": {
      "formato_interfaz": "SATA",
      "velocidad_lectura_escritura_mbs": "500 MB/s",
      "durabilidad_tbw": 600
    },
    "nuevo": true,
    "oferta": true
  },
  {
    "id": 46,
    "nombre": "Procesador 1",
    "descripcion": "  Microarquitectura: Intel Core i7 (Familia LGA / Land Grid Array)   Tipo de Zócalo (Socket): Compatible con placas base de arquitectura LGA (ej. LGA 1156 / LGA 1366)   Configuración de Núcleos/Hil",
    "precio": 299.0,
    "stock": 10,
    "imagenUrl": "/componentes/procesador1.png",
    "categoria": {
      "id": 1,
      "nombre": "Procesador / CPU",
      "slug": "procesador_cpu"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "nucleos_hilos": "4 núcleos / 8 hilos",
      "frecuencia_base_turbo_ghz": "3.6 GHz / 4.2 GHz",
      "cache_l2_l3": "8 MB L3",
      "socket_generacion": "LGA 1156 / LGA 1366",
      "tdp_watts": 95
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 47,
    "nombre": "Procesador 2",
    "descripcion": "  Microarquitectura: Intel Core i3 (Familia LGA / Land Grid Array)   Tipo de Zócalo (Socket): Compatible con placas base de arquitectura LGA de escritorio   Configuración de Núcleos/Hilos: 2 Núcleo",
    "precio": 299.0,
    "stock": 10,
    "imagenUrl": "/componentes/procesador2.jpg",
    "categoria": {
      "id": 1,
      "nombre": "Procesador / CPU",
      "slug": "procesador_cpu"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "nucleos_hilos": "2 núcleos / 4 hilos",
      "frecuencia_base_turbo_ghz": "3.6 GHz / 4.2 GHz",
      "cache_l2_l3": "8 MB L3",
      "socket_generacion": "LGA 1155",
      "tdp_watts": 65
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 48,
    "nombre": "Procesador 3",
    "descripcion": "  Microarquitectura: AMD Ryzen 5 (Modelo 3400G con Gráficos Radeon RX Vega 11 integrados)   Tipo de Zócalo (Socket): Compatible con placas base de arquitectura AM4   Configuración de Núcleos/Hilos:",
    "precio": 299.0,
    "stock": 10,
    "imagenUrl": "/componentes/procesador3.webp",
    "categoria": {
      "id": 1,
      "nombre": "Procesador / CPU",
      "slug": "procesador_cpu"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "nucleos_hilos": "4 núcleos / 8 hilos",
      "frecuencia_base_turbo_ghz": "3.6 GHz / 4.2 GHz",
      "cache_l2_l3": "8 MB L3",
      "socket_generacion": "AM4",
      "tdp_watts": 65
    },
    "nuevo": false,
    "oferta": true
  },
  {
    "id": 49,
    "nombre": "Procesador 4",
    "descripcion": "  Microarquitectura: Intel Xeon (Familia de procesadores para servidores y estaciones de trabajo de alto rendimiento)   Tipo de Zócalo (Socket): Compatible con placas base de arquitectura LGA (Land ",
    "precio": 299.0,
    "stock": 10,
    "imagenUrl": "/componentes/procesador4.png",
    "categoria": {
      "id": 1,
      "nombre": "Procesador / CPU",
      "slug": "procesador_cpu"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "nucleos_hilos": "8 núcleos / 16 hilos",
      "frecuencia_base_turbo_ghz": "3.6 GHz / 4.2 GHz",
      "cache_l2_l3": "8 MB L3",
      "socket_generacion": "LGA 2011",
      "tdp_watts": 130
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 50,
    "nombre": "Procesador 5",
    "descripcion": "  Microarquitectura: Intel Core i7 con insignia gráfica clásica \"Intel inside CORE i7\" (Familia LGA / Land Grid Array)   Tipo de Zócalo (Socket): Compatible con placas base de arquitectura LGA de al",
    "precio": 299.0,
    "stock": 10,
    "imagenUrl": "/componentes/procesador5.png",
    "categoria": {
      "id": 1,
      "nombre": "Procesador / CPU",
      "slug": "procesador_cpu"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "nucleos_hilos": "4 núcleos / 8 hilos",
      "frecuencia_base_turbo_ghz": "3.6 GHz / 4.2 GHz",
      "cache_l2_l3": "8 MB L3",
      "socket_generacion": "LGA 1155",
      "tdp_watts": 95
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 51,
    "nombre": "Refrigeración 1",
    "descripcion": "  Marca: Gigabyte (Línea AORUS)   Tipo de Componente: Sistema de refrigeración por aire para CPU de alto rendimiento (Disipador de torre con ventilador)   Diseño Térmico: Estructura de torre de ale",
    "precio": 89.0,
    "stock": 10,
    "imagenUrl": "/componentes/refrigeracion1.png",
    "categoria": {
      "id": 7,
      "nombre": "Refrigeración",
      "slug": "refrigeracion"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "tdp_soportado_watts": 180,
      "tamano_radiador_ventilador_mm": "120 mm"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 52,
    "nombre": "Refrigeración 2",
    "descripcion": "  Marca: Cooler Master   Tipo de Componente: Sistema de refrigeración por aire para CPU de alto rendimiento (Disipador de torre con doble ventilador)   Diseño Térmico: Estructura de torre de aletas",
    "precio": 89.0,
    "stock": 10,
    "imagenUrl": "/componentes/refrigeracion2.png",
    "categoria": {
      "id": 7,
      "nombre": "Refrigeración",
      "slug": "refrigeracion"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "tdp_soportado_watts": 210,
      "tamano_radiador_ventilador_mm": "240 mm (2x 120mm)"
    },
    "nuevo": false,
    "oferta": true
  },
  {
    "id": 53,
    "nombre": "Refrigeración 3",
    "descripcion": "  Marca: EK Water Blocks (EKWB) / Componente de alta gama personalizado   Tipo de Componente: Sistema de refrigeración líquida personalizada (Custom Loop / Refrigeración líquida abierta)   Tipo de ",
    "precio": 229.0,
    "stock": 10,
    "imagenUrl": "/componentes/refrigeracion3.png",
    "categoria": {
      "id": 7,
      "nombre": "Refrigeración",
      "slug": "refrigeracion"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "tdp_soportado_watts": 240,
      "tamano_radiador_ventilador_mm": "120 mm"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 54,
    "nombre": "Refrigeración 4",
    "descripcion": "  Marca: Cooler Master (Serie MasterLiquid / Nepton)   Tipo de Componente: Sistema de refrigeración líquida Todo en Uno (AIO - All-in-One Liquid Cooler)   Tipo de Refrigeración: Refrigeración líqui",
    "precio": 89.0,
    "stock": 10,
    "imagenUrl": "/componentes/refrigeracion4.png",
    "categoria": {
      "id": 7,
      "nombre": "Refrigeración",
      "slug": "refrigeracion"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "tdp_soportado_watts": 270,
      "tamano_radiador_ventilador_mm": "240 mm (2x 120mm)"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 55,
    "nombre": "Refrigeración 5",
    "descripcion": "  Marca: Thermaltake (Serie Water 3.0)   Tipo de Componente: Sistema de refrigeración líquida Todo en Uno (AIO - All-in-One Liquid Cooler)   Tipo de Refrigeración: Refrigeración líquida de circuito",
    "precio": 89.0,
    "stock": 10,
    "imagenUrl": "/componentes/refrigeracion5.png",
    "categoria": {
      "id": 7,
      "nombre": "Refrigeración",
      "slug": "refrigeracion"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "tdp_soportado_watts": 300,
      "tamano_radiador_ventilador_mm": "120 mm"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 56,
    "nombre": "Fuente 1",
    "descripcion": "  Marca: Thermaltake (Serie Smart DPS G)   Tipo de Componente: Fuente de alimentación para PC (PSU - Power Supply Unit)   Tipo de Fuente: Fuente de poder con certificación de eficiencia energética ",
    "precio": 69.0,
    "stock": 10,
    "imagenUrl": "/componentes/fuente1.png",
    "categoria": {
      "id": 6,
      "nombre": "Fuente de Alimentación",
      "slug": "fuente_alimentacion_psu"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "potencia_watts": 500,
      "certificacion_80plus": "Bronze",
      "diseno_cableado": "No modular"
    },
    "nuevo": false,
    "oferta": true
  },
  {
    "id": 57,
    "nombre": "Fuente 2",
    "descripcion": "  Marca: Sentey (Serie Metal Blade Power Modular - Modelo MBP750-HM)   Tipo de Componente: Fuente de alimentación para PC (PSU - Power Supply Unit) con certificación de eficiencia energética 80 Plus",
    "precio": 99.0,
    "stock": 10,
    "imagenUrl": "/componentes/fuente2.png",
    "categoria": {
      "id": 6,
      "nombre": "Fuente de Alimentación",
      "slug": "fuente_alimentacion_psu"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "potencia_watts": 650,
      "certificacion_80plus": "Gold",
      "diseno_cableado": "Semi-modular"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 58,
    "nombre": "Fuente 3",
    "descripcion": "  Marca: Corsair (Serie VS - Modelo VS550)   Tipo de Componente: Fuente de alimentación para PC (PSU - Power Supply Unit)   Tipo de Fuente: Fuente de poder de diseño estándar con chasis metálico de",
    "precio": 119.0,
    "stock": 10,
    "imagenUrl": "/componentes/fuente3.png",
    "categoria": {
      "id": 6,
      "nombre": "Fuente de Alimentación",
      "slug": "fuente_alimentacion_psu"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "potencia_watts": 750,
      "certificacion_80plus": "Gold",
      "diseno_cableado": "Semi-modular"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 59,
    "nombre": "Fuente 4",
    "descripcion": "  Marca: Thermaltake (Serie Smart RGB)   Tipo de Componente: Fuente de alimentación para PC (PSU - Power Supply Unit) con certificación de eficiencia energética 80 Plus   Capacidad de Potencia: Mod",
    "precio": 149.0,
    "stock": 10,
    "imagenUrl": "/componentes/fuente4.png",
    "categoria": {
      "id": 6,
      "nombre": "Fuente de Alimentación",
      "slug": "fuente_alimentacion_psu"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "potencia_watts": 850,
      "certificacion_80plus": "Gold",
      "diseno_cableado": "Modular"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 60,
    "nombre": "Fuente 5",
    "descripcion": "  Marca: Thermaltake (Serie Toughpower DPS G RGB)   Tipo de Componente: Fuente de alimentación para PC (PSU - Power Supply Unit) de gama alta con certificación de eficiencia energética y capacidades",
    "precio": 219.0,
    "stock": 10,
    "imagenUrl": "/componentes/fuente5.png",
    "categoria": {
      "id": 6,
      "nombre": "Fuente de Alimentación",
      "slug": "fuente_alimentacion_psu"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "potencia_watts": 1000,
      "certificacion_80plus": "Platinum",
      "diseno_cableado": "Modular"
    },
    "nuevo": false,
    "oferta": true
  },
  {
    "id": 61,
    "nombre": "Gabinetes 1",
    "descripcion": "  Marca: Sentey (Gabinete de tipo torre media / Mid-Tower con estética gamer)   Tipo de Componente: Gabinete o chasis para PC de escritorio   Diseño y Estética: Chasis de color negro con detalles a",
    "precio": 89.0,
    "stock": 10,
    "imagenUrl": "/componentes/gabinete1.png",
    "categoria": {
      "id": 8,
      "nombre": "Gabinete",
      "slug": "gabinete_case"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "compatibilidad_factor_forma": "ATX / Micro-ATX / Mini-ITX",
      "longitud_max_gpu": 360,
      "flujo_aire_airflow": "Mesh frontal optimizado ARGB"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 62,
    "nombre": "Hasta 4 unidades SSD de 2.5\".",
    "descripcion": "Las especificaciones técnicas del gabinete mostrado en la imagen (modelo AZZA Hive 450, referencia CSAZ-450) son las siguientes: Tipo de gabinete: ATX Mid-Tower. Color: Negro (tanto en el exterior com",
    "precio": 89.0,
    "stock": 10,
    "imagenUrl": "/componentes/gabinete2.png",
    "categoria": {
      "id": 8,
      "nombre": "Gabinete",
      "slug": "gabinete_case"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "compatibilidad_factor_forma": "ATX / Micro-ATX / Mini-ITX",
      "longitud_max_gpu": 360,
      "flujo_aire_airflow": "Mesh frontal optimizado ARGB"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 63,
    "nombre": "2 puertos USB.",
    "descripcion": "  Tipo de gabinete: Mini-Tower o ATX compacto.   Color: Negro con detalles en rojo en el botón de encendido superior y en la parte inferior del panel frontal.   Compatibilidad con placas madre: Pla",
    "precio": 89.0,
    "stock": 10,
    "imagenUrl": "/componentes/gabinete3.png",
    "categoria": {
      "id": 8,
      "nombre": "Gabinete",
      "slug": "gabinete_case"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "compatibilidad_factor_forma": "ATX / Micro-ATX / Mini-ITX",
      "longitud_max_gpu": 360,
      "flujo_aire_airflow": "Mesh frontal optimizado ARGB"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 64,
    "nombre": "Thermaltake Armor Revo Gene",
    "descripcion": "Thermaltake Armor Revo Gene Marca: Thermaltake Tipo de gabinete: Mid-Tower (Torre media gamer)",
    "precio": 89.0,
    "stock": 10,
    "imagenUrl": "/componentes/gabinete4.png",
    "categoria": {
      "id": 8,
      "nombre": "Gabinete",
      "slug": "gabinete_case"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "compatibilidad_factor_forma": "ATX / Micro-ATX / Mini-ITX",
      "longitud_max_gpu": 360,
      "flujo_aire_airflow": "Mesh frontal optimizado ARGB"
    },
    "nuevo": false,
    "oferta": true
  },
  {
    "id": 65,
    "nombre": "Corsair",
    "descripcion": "Corsair Obsidian Series 500D (o variante de la serie Obsidian con panel lateral acrílico/vidrio y bahías frontales de 5.25\", como el Corsair Obsidian 550D o 650D) Marca: Corsair Tipo de gabinete: Mid-",
    "precio": 89.0,
    "stock": 10,
    "imagenUrl": "/componentes/gabinete5.png",
    "categoria": {
      "id": 8,
      "nombre": "Gabinete",
      "slug": "gabinete_case"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "compatibilidad_factor_forma": "ATX / Micro-ATX / Mini-ITX",
      "longitud_max_gpu": 360,
      "flujo_aire_airflow": "Mesh frontal optimizado ARGB"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 66,
    "nombre": "Mars Gaming MM1",
    "descripcion": "Mars Gaming MM1 Marca: Mars Gaming Tipo de periférico: Mouse óptico para videojuegos (Gaming Mouse)",
    "precio": 49.0,
    "stock": 10,
    "imagenUrl": "/componentes/periferico1.png",
    "categoria": {
      "id": 9,
      "nombre": "Periféricos",
      "slug": "perifericos"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "sensor_dpi_max": 12000,
      "polling_rate_hz": 1000,
      "peso_gramos_ergonomia": "90g ergonómico"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 67,
    "nombre": "E-Blue",
    "descripcion": "E-Blue Cobra Junior (o E-Blue Elated / teclado gamer multimedia similar con retroiluminación LED) Marca: E-Blue Tipo de periférico: Teclado gamer de membrana con diseño multimedia",
    "precio": 49.0,
    "stock": 10,
    "imagenUrl": "/componentes/periferico2.png",
    "categoria": {
      "id": 9,
      "nombre": "Periféricos",
      "slug": "perifericos"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "sensor_dpi_max": 12000,
      "polling_rate_hz": 1000,
      "peso_gramos_ergonomia": "90g ergonómico"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 68,
    "nombre": "Epson",
    "descripcion": "Epson EcoTank L3150 (o modelo multifuncional de la serie EcoTank L3210 / L3110) Marca: Epson Tipo de periférico / dispositivo: Impresora multifuncional de inyección de tinta con sistema de tanque de t",
    "precio": 49.0,
    "stock": 10,
    "imagenUrl": "/componentes/periferico3.png",
    "categoria": {
      "id": 9,
      "nombre": "Periféricos",
      "slug": "perifericos"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "sensor_dpi_max": 12000,
      "polling_rate_hz": 1000,
      "peso_gramos_ergonomia": "90g ergonómico"
    },
    "nuevo": false,
    "oferta": true
  },
  {
    "id": 69,
    "nombre": "Thermaltake (Tt eSPORTS)",
    "descripcion": "Thermaltake Tt eSPORTS Cronos Riing RGB (o Cronos RGB Gaming Headset) Marca: Thermaltake (Tt eSPORTS) Tipo de periférico: Auriculares gamer de diadema con micrófono integrado (Gaming Headset)",
    "precio": 49.0,
    "stock": 10,
    "imagenUrl": "/componentes/periferico4.png",
    "categoria": {
      "id": 9,
      "nombre": "Periféricos",
      "slug": "perifericos"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "sensor_dpi_max": 12000,
      "polling_rate_hz": 1000,
      "peso_gramos_ergonomia": "90g ergonómico"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 70,
    "nombre": "Acer (línea Predator)",
    "descripcion": "Acer Predator X34 (o Acer Predator Z35 / monitor curvo de la serie Predator) Marca: Acer (línea Predator) Tipo de periférico: Monitor curvo para videojuegos (Gaming Monitor) de alto rendimiento",
    "precio": 49.0,
    "stock": 10,
    "imagenUrl": "/componentes/periferico5.png",
    "categoria": {
      "id": 9,
      "nombre": "Periféricos",
      "slug": "perifericos"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "sensor_dpi_max": 12000,
      "polling_rate_hz": 1000,
      "peso_gramos_ergonomia": "90g ergonómico"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 71,
    "nombre": "MSI",
    "descripcion": "MSI GeForce GTX 960 / 970 / 1060 Gaming 2G/4G/6G (Diseño de la serie Twin Frozr V) Marca: MSI Tipo de componente: Tarjeta gráfica dedicada para videojuegos (GPU)",
    "precio": 499.0,
    "stock": 10,
    "imagenUrl": "/componentes/tarjetagrafica1.png",
    "categoria": {
      "id": 2,
      "nombre": "Tarjeta Gráfica / GPU",
      "slug": "tarjeta_grafica_gpu"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "vram_capacidad_gb": 2,
      "vram_tipo": "GDDR5",
      "nucleos_procesamiento": 1536,
      "ancho_bus_bits": 256,
      "tdp_conector_alimentacion": "120 W (Conector 8-pin)",
      "tdp_watts": 120
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 72,
    "nombre": "MSI",
    "descripcion": "MSI GeForce GTX 980 Ti Lightning (o MSI GeForce GTX 780 Ti / 980 Lightning) Marca: MSI Tipo de componente: Tarjeta gráfica dedicada de gama alta orientada a entusiastas y overclocking extremo (serie L",
    "precio": 499.0,
    "stock": 10,
    "imagenUrl": "/componentes/tarjetagrafica2.png",
    "categoria": {
      "id": 2,
      "nombre": "Tarjeta Gráfica / GPU",
      "slug": "tarjeta_grafica_gpu"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "vram_capacidad_gb": 4,
      "vram_tipo": "GDDR5",
      "nucleos_procesamiento": 1536,
      "ancho_bus_bits": 256,
      "tdp_conector_alimentacion": "250 W (Conector 8-pin)",
      "tdp_watts": 250
    },
    "nuevo": false,
    "oferta": true
  },
  {
    "id": 73,
    "nombre": "Gigabyte GeForce GTX 1050 OC 2GB (GV-N1050OC-2GD)",
    "descripcion": "Gigabyte GeForce GTX 1050 OC 2GB (GV-N1050OC-2GD) Marca: Gigabyte Tipo de componente: Tarjeta gráfica dedicada para videojuegos (GPU)",
    "precio": 499.0,
    "stock": 10,
    "imagenUrl": "/componentes/tarjetagrafica3.png",
    "categoria": {
      "id": 2,
      "nombre": "Tarjeta Gráfica / GPU",
      "slug": "tarjeta_grafica_gpu"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "vram_capacidad_gb": 4,
      "vram_tipo": "GDDR5",
      "nucleos_procesamiento": 1536,
      "ancho_bus_bits": 256,
      "tdp_conector_alimentacion": "190 W (Conector 8-pin)",
      "tdp_watts": 190
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 74,
    "nombre": "MSI Radeon R9 285 Gaming 2G OC Edition",
    "descripcion": "MSI Radeon R9 285 Gaming 2G OC Edition Marca: MSI Tipo de componente: Tarjeta gráfica dedicada para videojuegos (GPU)",
    "precio": 179.0,
    "stock": 10,
    "imagenUrl": "/componentes/tarjetagrafica4.png",
    "categoria": {
      "id": 2,
      "nombre": "Tarjeta Gráfica / GPU",
      "slug": "tarjeta_grafica_gpu"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "vram_capacidad_gb": 2,
      "vram_tipo": "GDDR5",
      "nucleos_procesamiento": 1536,
      "ancho_bus_bits": 256,
      "tdp_conector_alimentacion": "145 W (Conector 8-pin)",
      "tdp_watts": 145
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 75,
    "nombre": "ASUS ROG Strix GeForce RTX 3060 OC 12GB",
    "descripcion": "ASUS ROG Strix GeForce RTX 3060 OC 12GB Marca: ASUS (línea ROG Strix) Tipo de componente: Tarjeta gráfica dedicada de gama media-alta para videojuegos y creación de contenido (GPU)",
    "precio": 299.0,
    "stock": 10,
    "imagenUrl": "/componentes/tarjetagrafica5.png",
    "categoria": {
      "id": 2,
      "nombre": "Tarjeta Gráfica / GPU",
      "slug": "tarjeta_grafica_gpu"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "vram_capacidad_gb": 12,
      "vram_tipo": "GDDR6",
      "nucleos_procesamiento": 3584,
      "ancho_bus_bits": 192,
      "tdp_conector_alimentacion": "170 W (Conector 8-pin)",
      "tdp_watts": 170
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 76,
    "nombre": "G.SKILL Trident Z RGB",
    "descripcion": "G.SKILL Trident Z RGB Marca: G.SKILL Tipo de componente: Memoria RAM de alto rendimiento para equipos de escritorio (Gaming / Enthusiast)",
    "precio": 69.0,
    "stock": 10,
    "imagenUrl": "/componentes/ram1.png",
    "categoria": {
      "id": 4,
      "nombre": "Memoria RAM",
      "slug": "memoria_ram"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "capacidad_gb": 16,
      "tipo_ddr": "DDR4",
      "frecuencia_mts": 3200,
      "latencia_cl": "CL16",
      "soporte_perfil_xmp_expo": true
    },
    "nuevo": false,
    "oferta": true
  },
  {
    "id": 77,
    "nombre": "Kingston HyperX Fury DDR4",
    "descripcion": "Kingston HyperX Fury DDR4 Marca: Kingston (línea HyperX) Tipo de componente: Memoria RAM DDR4 de alto rendimiento para equipos de escritorio (Gaming / Enthusiast)",
    "precio": 79.0,
    "stock": 10,
    "imagenUrl": "/componentes/ram2.png",
    "categoria": {
      "id": 4,
      "nombre": "Memoria RAM",
      "slug": "memoria_ram"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "capacidad_gb": 16,
      "tipo_ddr": "DDR4",
      "frecuencia_mts": 3200,
      "latencia_cl": "CL16",
      "soporte_perfil_xmp_expo": true
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 78,
    "nombre": "Corsair Vengeance LED",
    "descripcion": "Corsair Vengeance LED Marca: Corsair Tipo de componente: Memoria RAM DDR4 de alto rendimiento para equipos de escritorio (Gaming / Enthusiast)",
    "precio": 69.0,
    "stock": 10,
    "imagenUrl": "/componentes/ram3.png",
    "categoria": {
      "id": 4,
      "nombre": "Memoria RAM",
      "slug": "memoria_ram"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "capacidad_gb": 16,
      "tipo_ddr": "DDR4",
      "frecuencia_mts": 3200,
      "latencia_cl": "CL16",
      "soporte_perfil_xmp_expo": true
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 79,
    "nombre": "Corsair Vengeance RGB Pro",
    "descripcion": "Corsair Vengeance RGB Pro Marca: Corsair Tipo de componente: Memoria RAM DDR4 de alto rendimiento para equipos de escritorio (Gaming / Enthusiast)",
    "precio": 159.0,
    "stock": 10,
    "imagenUrl": "/componentes/ram4.png",
    "categoria": {
      "id": 4,
      "nombre": "Memoria RAM",
      "slug": "memoria_ram"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "capacidad_gb": 16,
      "tipo_ddr": "DDR4",
      "frecuencia_mts": 3200,
      "latencia_cl": "CL16",
      "soporte_perfil_xmp_expo": true
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 80,
    "nombre": "Corsair Vengeance RGB",
    "descripcion": "Corsair Vengeance RGB Marca: Corsair Tipo de componente: Memoria RAM DDR4 de alto rendimiento para equipos de escritorio (Gaming / Enthusiast)",
    "precio": 69.0,
    "stock": 10,
    "imagenUrl": "/componentes/ram5.png",
    "categoria": {
      "id": 4,
      "nombre": "Memoria RAM",
      "slug": "memoria_ram"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "capacidad_gb": 16,
      "tipo_ddr": "DDR4",
      "frecuencia_mts": 3200,
      "latencia_cl": "CL16",
      "soporte_perfil_xmp_expo": true
    },
    "nuevo": false,
    "oferta": true
  },
  {
    "id": 81,
    "nombre": "MSI Z77A-GD65 Gaming",
    "descripcion": "MSI Z77A-GD65 Gaming Marca: MSI Tipo de componente: Placa madre (Motherboard) de alto rendimiento para equipos de escritorio de la serie Gaming",
    "precio": 189.0,
    "stock": 10,
    "imagenUrl": "/componentes/placamadre1.png",
    "categoria": {
      "id": 3,
      "nombre": "Placa Madre",
      "slug": "placa_madre"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "chipset": "Intel Z77",
      "factor_forma": "ATX",
      "fases_alimentacion_vrm": 12,
      "conectividad_pcie_m2_wifi_audio": "PCIe 3.0 / M.2 NVMe / SupremeFX Audio"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 82,
    "nombre": "ASUS M5A78L-M PLUS/USB3",
    "descripcion": "ASUS M5A78L-M PLUS/USB3 Marca: ASUS Tipo de componente: Placa madre (Motherboard) formato micro-ATX orientada a equipos de escritorio de gama de entrada y media",
    "precio": 129.0,
    "stock": 10,
    "imagenUrl": "/componentes/placamadre2.png",
    "categoria": {
      "id": 3,
      "nombre": "Placa Madre",
      "slug": "placa_madre"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "chipset": "AMD 760G",
      "factor_forma": "Micro-ATX",
      "fases_alimentacion_vrm": 12,
      "conectividad_pcie_m2_wifi_audio": "PCIe 3.0 / M.2 NVMe / SupremeFX Audio"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 83,
    "nombre": "ASUS Z170-K",
    "descripcion": "ASUS Z170-K Marca: ASUS Tipo de componente: Placa madre (Motherboard) de alto rendimiento para equipos de escritorio orientada a juegos y productividad",
    "precio": 189.0,
    "stock": 10,
    "imagenUrl": "/componentes/placamadre3.png",
    "categoria": {
      "id": 3,
      "nombre": "Placa Madre",
      "slug": "placa_madre"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "chipset": "Intel Z170",
      "factor_forma": "ATX",
      "fases_alimentacion_vrm": 12,
      "conectividad_pcie_m2_wifi_audio": "PCIe 3.0 / M.2 NVMe / SupremeFX Audio"
    },
    "nuevo": false,
    "oferta": false
  },
  {
    "id": 84,
    "nombre": "ASUS Z170-Deluxe",
    "descripcion": "ASUS Z170-Deluxe Marca: ASUS Tipo de componente: Placa madre (Motherboard) de gama alta para equipos de escritorio y entusiastas (serie Signature)",
    "precio": 599.0,
    "stock": 10,
    "imagenUrl": "/componentes/placamadre4.png",
    "categoria": {
      "id": 3,
      "nombre": "Placa Madre",
      "slug": "placa_madre"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "chipset": "Intel Z170",
      "factor_forma": "ATX",
      "fases_alimentacion_vrm": 12,
      "conectividad_pcie_m2_wifi_audio": "PCIe 3.0 / M.2 NVMe / SupremeFX Audio"
    },
    "nuevo": false,
    "oferta": true
  },
  {
    "id": 85,
    "nombre": "ASUS ROG Maximus VIII Hero Alpha",
    "descripcion": "ASUS ROG Maximus VIII Hero Alpha Marca: ASUS (línea ROG - Republic of Gamers) Tipo de componente: Placa madre (Motherboard) de gama alta para entusiastas y jugadores orientada a overclocking extremo",
    "precio": 599.0,
    "stock": 10,
    "imagenUrl": "/componentes/placamdre5.png",
    "categoria": {
      "id": 3,
      "nombre": "Placa Madre",
      "slug": "placa_madre"
    },
    "proveedor": {
      "id": 2,
      "nombre": "Proveedor Componentes S.A."
    },
    "fichaTecnica": {
      "chipset": "Intel Z170 ROG",
      "factor_forma": "ATX",
      "fases_alimentacion_vrm": 12,
      "conectividad_pcie_m2_wifi_audio": "PCIe 3.0 / M.2 NVMe / SupremeFX Audio"
    },
    "nuevo": false,
    "oferta": false
  }
].map(p => ({ ...p, imagenUrl: p.imagenUrl ?? undefined }));

export const IMAGENES_SIN_ASIGNAR: string[] = [
  "IMAGENES/d96e9e9aafea7fb5fa61e79f19c2eaac.png",
  "IMAGENES/mch500_g3.png",
  "Pasted image.png"
];

export const PRODUCTOS_PENDIENTES: { nombre: string; categoria: string; motivo: string }[] = [
  {
    "nombre": "Noctua NH-D15 chromax.black",
    "categoria": "Refrigeración",
    "motivo": "Falta imagen individual específica asignada con certeza en el directorio (solo existe Noctua NH-D15 G2.png)."
  }
];
