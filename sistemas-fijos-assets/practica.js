const temario = "sistemas-fijos-assets/15.SISTEMAS-FIJOS-DE-EXTINCION-Y-DETECCION.pdf#page=";
const ripciSistemas = "https://www.boe.es/buscar/act.php?id=BOE-A-2017-6606#s1-2";
const ripciMantenimiento = "https://www.boe.es/buscar/act.php?id=BOE-A-2017-6606#s1-3";
const cteDotacion = "https://www.codigotecnico.org/pdf/Documentos/SI/DBSI.pdf#page=";
const rscieiDotacion = "https://www.boe.es/buscar/act.php?id=BOE-A-2025-7190#ai-3";

const practica = {
  alarma: {
    source: temario + 9,
    cards: [
      [1, "¿Cómo se activa una señal de incendio automática o manualmente?", "El detector vigila un fenómeno del incendio y activa la señal automáticamente. El pulsador permite a una persona activar la alarma."],
      [2, "¿Qué hace la central de detección y alarma?", "Recibe e indica señales, supervisa la instalación y activa avisos o maniobras previstas. Distingue incendio y avería."],
      [3, "¿Qué recorrido y altura establece el RIPCI para los pulsadores?", "Como máximo 25 m de recorrido desde un origen de evacuación. El borde superior se sitúa entre 80 y 120 cm.", ripciSistemas]
    ],
    quiz: [
      ["¿Qué componente supervisa la instalación y distingue alarma y avería?", ["El pulsador", "La central de control e indicación", "El avisador acústico"], 1, "El pulsador activa una señal manual. La central interpreta las entradas, indica su estado y gobierna las salidas."],
      ["Según el RIPCI, ¿se cumple el límite de recorrido si desde el origen de evacuación hay exactamente 25 m hasta el pulsador?", ["Sí, es el máximo permitido", "Sí, porque el máximo es 30 m", "No, debe ser inferior a 25 m"], 0, "El recorrido no debe superar 25 m. El valor de 25 m está incluido.", ripciSistemas],
      ["¿Qué diferencia hay entre transmitir una alarma y accionar un sistema automático de protección?", ["Ambas órdenes significan siempre descarga inmediata", "La transmisión alimenta el detector y el accionamiento avisa de avería", "La transmisión envía el aviso a un receptor y el accionamiento ordena una maniobra al sistema de protección"], 2, "El aviso remoto y el control de una maniobra son salidas con funciones distintas."]
    ]
  },
  humo: {
    source: temario + 7,
    cards: [
      [1, "¿Qué magnitud cambia en la cámara de un detector iónico al entrar humo?", "La corriente entre los electrodos de la cámara ionizada.", temario + 5],
      [2, "¿Cómo se distinguen dispersión y atenuación ópticas?", "En el ejemplo por dispersión, el humo desvía luz hacia el receptor. Por atenuación, llega menos intensidad del haz al receptor."],
      [3, "¿Cómo llega el aire al sensor en detección por aspiración?", "Una red de tuberías toma muestras de aire y las conduce hasta una unidad detectora.", ripciSistemas]
    ],
    quiz: [
      ["En una cámara con el receptor fuera del haz directo aparece luz en el receptor al entrar humo. ¿Qué principio describe?", ["Atenuación", "Ionización", "Dispersión"], 2, "Las partículas dispersan parte de la luz hacia el receptor, que no estaba en la trayectoria directa del haz."],
      ["¿Qué señal cambia directamente en el detector iónico del temario?", ["La corriente eléctrica de la cámara", "La intensidad de un haz en un reflector", "La velocidad de subida de la temperatura"], 0, "La presencia de partículas modifica la corriente entre los electrodos.", temario + 5],
      ["¿Qué detector está asociado a UNE-EN 54-20 en el RIPCI?", ["Detector puntual de llama", "Detector de humo por aspiración", "Detector lineal de humo por haz"], 1, "UNE-EN 54-20 se asocia a aspiración. UNE-EN 54-12 se asocia al humo lineal y UNE-EN 54-10 a llama puntual.", ripciSistemas]
    ]
  },
  "calor-llama": {
    source: temario + 8,
    cards: [
      [1, "¿Qué mide un detector termovelocimétrico?", "La rapidez con la que sube la temperatura."],
      [2, "¿Qué vigila un detector ultravioleta o infrarrojo de llama?", "La radiación electromagnética característica de la llama.", temario + 7],
      [3, "¿Qué aporta un detector multisensor?", "Combina información de más de un sensor, por ejemplo humo y calor."]
    ],
    quiz: [
      ["Un recinto se calienta lentamente hasta el umbral de un detector térmico combinado. ¿Qué función puede actuar?", ["La de temperatura fija", "La termovelocimétrica por subida rápida", "La de detección ultravioleta"], 0, "El criterio de temperatura fija responde al valor alcanzado, aunque la subida haya sido lenta."],
      ["¿Cómo se distingue un detector de llama infrarrojo de un detector emisor-receptor para humo?", ["Ambos miden exclusivamente la dispersión del humo", "El primero detecta radiación emitida por la llama y el segundo mide cambios en un haz propio", "El primero mide corriente iónica y el segundo, radiación ultravioleta"], 1, "Infrarrojo describe un tipo de radiación. La fuente y el fenómeno medido permiten distinguir ambos equipos.", temario + 7],
      ["¿Qué criterio de clasificación aplica al distinguir detectores puntuales y lineales?", ["Posibilidad de rearme", "Fenómeno detectado", "Configuración del detector"], 2, "Puntual y lineal describen cómo se dispone la detección. Humo, calor y llama describen el fenómeno."]
    ]
  },
  clasificacion: {
    source: temario + 11,
    cards: [
      [1, "¿Cuáles son los tres criterios para clasificar una instalación fija?", "Agente extintor, modo de accionamiento y alcance de la protección."],
      [2, "¿Qué diferencia aplicación local e inundación total?", "La aplicación local dirige el agente al riesgo concreto. La inundación total lo distribuye por el recinto protegido."],
      [3, "¿Qué tres prestaciones debe proporcionar el abastecimiento de agua?", "Caudal y presión durante el tiempo de autonomía requerido.", ripciSistemas]
    ],
    quiz: [
      ["¿Qué describe que una instalación pueda dispararse manual o automáticamente?", ["Su alcance", "Su modo de accionamiento", "Su agente extintor"], 1, "Manual, automático y mixto describen la forma de poner en marcha el sistema."],
      ["Un sistema protege un equipo concreto descargando directamente sobre él. ¿Cómo se clasifica por alcance?", ["Inundación total", "Accionamiento mixto", "Aplicación local"], 2, "La aplicación local protege un objeto o riesgo delimitado."],
      ["¿Qué debe comprobarse al compartir abastecimiento entre varios sistemas?", ["Los caudales y presiones requeridos en la simultaneidad prevista y durante la autonomía aplicable", "Únicamente la presión estática con todas las válvulas cerradas", "Solo la demanda del sistema de menor caudal"], 0, "El abastecimiento ha de sostener las prestaciones hidráulicas requeridas cuando tengan que funcionar los sistemas previstos a la vez.", temario + 17]
    ]
  },
  rociadores: {
    source: temario + 12,
    cards: [
      [1, "¿Qué abre un rociador automático cerrado?", "El calor actúa sobre su elemento termosensible y libera el cierre.", temario + 41],
      [2, "¿Qué hay aguas abajo de la válvula en tubería seca y mojada?", "En seca, aire o gas inerte a presión. En mojada, agua a presión."],
      [3, "¿Cómo distingue el temario la acción previa A de la B?", "En A, la detección independiente activa el puesto de control. En B puede activarlo la detección o el funcionamiento de los rociadores."]
    ],
    quiz: [
      ["Se abre por calor un rociador de una instalación mojada. ¿Por dónde sale agua en ese momento?", ["Por todos los rociadores del edificio", "Por todos los de esa planta", "Por el rociador que ha abierto"], 2, "Cada rociador cerrado tiene su elemento termosensible. Los demás descargan si también se abren.", temario + 41],
      ["En acción previa A, se activa la detección independiente y los rociadores siguen cerrados. ¿Qué ocurre?", ["Se admite agua en la red y la descarga espera a que se abra un rociador", "Descargan todos los rociadores", "La detección nunca puede abrir el puesto de control"], 0, "La detección abre el puesto de control. Los elementos termosensibles gobiernan la apertura de las cabezas."],
      ["¿A qué norma remite el RIPCI para diseño e instalación de rociadores automáticos?", ["UNE-EN 13565-2", "UNE-EN 12845", "UNE-EN 14972-1"], 1, "UNE-EN 12845 corresponde a rociadores. Las otras referencias corresponden a espuma y agua nebulizada.", ripciSistemas]
    ]
  },
  pulverizada: {
    source: temario + 21,
    cards: [
      [1, "¿Qué abre el paso de agua a boquillas ya abiertas en un sistema de diluvio?", "La válvula de control de la zona, al recibir la señal de accionamiento.", temario + 12],
      [2, "¿Qué objetivos puede cumplir el agua pulverizada?", "Extinguir, controlar un incendio, proteger frente a la radiación y prevenir la ignición."],
      [3, "¿Qué serie UNE recoge el RIPCI para el diluvio con boquillas abiertas?", "UNE 23501 a UNE 23507, que abarcan desde generalidades hasta detección automática.", ripciSistemas]
    ],
    quiz: [
      ["Al abrir la válvula de un diluvio, ¿qué boquillas descargan?", ["Las boquillas abiertas de la zona alimentada", "Solo aquellas cuya ampolla se haya roto", "Todas las del edificio, aunque tengan otra válvula"], 0, "El diluvio alimenta simultáneamente las boquillas abiertas conectadas a la válvula de esa zona.", temario + 12],
      ["Se aplica agua pulverizada a un equipo expuesto junto al incendio para limitar cuánto calor absorbe. ¿Qué objetivo describe?", ["Aumentar la carga térmica", "Inundar todo el edificio", "Proteger frente a la radiación"], 2, "La protección de una exposición limita el calentamiento procedente del incendio, además de los posibles usos de control o extinción.", temario + 23],
      ["¿Cuál de las referencias del temario trata los ensayos de recepción de agua pulverizada?", ["UNE 23501", "UNE 23504", "UNE 23507"], 1, "La 23501 trata generalidades, la 23504 ensayos de recepción y la 23507 detección automática.", temario + 30]
    ]
  },
  nebulizada: {
    source: temario + 13,
    cards: [
      [1, "¿Qué caracteriza al agua nebulizada?", "El uso de gotas de agua finas, con una rápida transferencia de calor y evaporación."],
      [2, "¿Qué tres efectos de la nebulización destaca el temario?", "Enfriamiento, reducción local de oxígeno disponible por el vapor y atenuación de la radiación."],
      [3, "¿Qué referencia actual recoge el apéndice del RIPCI para agua nebulizada?", "UNE-EN 14972-1:2021, que sustituye a UNE-CEN/TS 14972 en el apéndice.", ripciSistemas]
    ],
    quiz: [
      ["¿Qué consecuencia térmica tiene la evaporación rápida de las gotas?", ["Eleva la temperatura de ignición de todos los combustibles", "Extrae calor del entorno", "Evita que el agua absorba energía"], 1, "El paso de agua líquida a vapor requiere energía y contribuye al enfriamiento."],
      ["¿Cómo puede contribuir la nube de gotas a proteger una exposición?", ["Convirtiendo el agua en espuma física", "Cerrando mecánicamente todas las válvulas", "Atenuando parte del calor radiante"], 2, "Las gotas y el vapor pueden reducir la radiación que llega a superficies expuestas."],
      ["¿Qué relación hay entre nebulización y diluvio?", ["Nebulización describe las gotas y diluvio describe cómo se alimenta una zona de boquillas abiertas", "Ambos términos describen exclusivamente la presión de la red", "Ambos términos indican que las cabezas deben ser cerradas"], 0, "La nebulización se caracteriza por su distribución de gotas y el diluvio por el accionamiento y la descarga de la zona.", ripciSistemas]
    ]
  },
  espuma: {
    source: temario + 13,
    cards: [
      [1, "¿Cómo se pasa del espumógeno a la espuma?", "Se dosifica el espumógeno en agua para obtener la solución espumante, que se expande con aire para formar espuma."],
      [2, "¿Qué hace la capa de espuma sobre un líquido inflamable?", "Cubre la superficie, limita la emisión de vapores y contribuye al enfriamiento."],
      [3, "¿Qué parte de UNE-EN 13565 trata componentes y cuál trata diseño e instalación?", "La parte 1 trata componentes y la parte 2 trata diseño e instalación.", ripciSistemas]
    ],
    quiz: [
      ["¿Qué componente determina la proporción de espumógeno incorporada al agua?", ["El recipiente de gas propelente", "El detector térmico", "El proporcionador"], 2, "El proporcionador dosifica el concentrado en el agua. El equipo de descarga o generación forma la espuma que llega al riesgo."],
      ["¿Qué representa el coeficiente de expansión?", ["Volumen de espuma dividido por volumen de solución espumante", "Volumen de concentrado dividido por volumen del tanque", "Caudal de agua dividido por presión de red"], 0, "La expansión compara el volumen final de espuma con el de la solución que la generó.", temario + 36],
      ["¿Qué dato del combustible importa al seleccionar un espumógeno para un líquido inflamable?", ["Solo el color del líquido", "Si es miscible con agua", "Solo la altura del recipiente"], 1, "El RIPCI remite a referencias diferentes para concentrados destinados a líquidos miscibles y no miscibles con agua.", ripciSistemas]
    ]
  },
  polvo: {
    source: ripciSistemas,
    cards: [
      [1, "¿Cómo se transporta el polvo de una instalación fija?", "El gas propelente lo impulsa a presión por la red hasta las boquillas."],
      [2, "¿Qué relación distingue la inundación total por polvo de su aplicación local?", "La inundación total alcanza el volumen protegido. La aplicación local dirige el polvo al objeto o superficie de riesgo.", temario + 39],
      [3, "¿Qué medidas preceden a la descarga para permitir evacuar?", "El RIPCI exige prealarma y retardo, con la seguridad o evacuación del personal garantizada."]
    ],
    quiz: [
      ["¿Cuál es el cometido del recipiente de gas propelente en un sistema de polvo?", ["Mover el polvo por las tuberías", "Formar espuma con aire", "Sustituir el polvo como agente principal"], 0, "La presión del gas transporta el polvo. El agente se descarga a través de las boquillas."],
      ["Una abertura deja escapar parte del agente en un sistema de inundación total por polvo. ¿Qué se compromete?", ["El tipo de detector de llama instalado", "La concentración extintora en el recinto", "El coeficiente de expansión de espuma"], 1, "Las pérdidas de agente dificultan alcanzar o conservar la concentración requerida en el volumen protegido.", temario + 39],
      ["¿Qué parte de UNE-EN 12416 cita el RIPCI para componentes?", ["Parte 2", "Parte 3", "Parte 1"], 2, "La parte 1 corresponde a componentes y la parte 2 a diseño e instalación."]
    ]
  },
  gases: {
    source: ripciSistemas,
    cards: [
      [1, "¿Qué gas distingue IG-541 de la mezcla IG-55?", "El CO₂. IG-541 contiene nitrógeno, argón y CO₂. IG-55 mezcla nitrógeno y argón.", temario + 14],
      [2, "¿Qué dos modos de aplicación del CO₂ recoge el PDF?", "Aplicación local e inundación total.", temario + 13],
      [3, "¿Qué permiten la prealarma y el retardo en extinción gaseosa?", "Alertar y dar tiempo a las personas para evacuar antes de que se descargue el agente."]
    ],
    quiz: [
      ["¿Cuál de estos agentes es nitrógeno según el temario?", ["IG-01", "IG-100", "IG-541"], 1, "IG-100 identifica nitrógeno. IG-01 es argón e IG-541 es una mezcla de nitrógeno, argón y CO₂.", temario + 14],
      ["¿Qué referencia del RIPCI se asocia al diseño e instalación con dióxido de carbono?", ["UNE-EN 1568", "UNE-EN 54-20", "UNE-ISO 6183"], 2, "El RIPCI utiliza UNE-ISO 6183 para CO₂ y la serie UNE-EN 15004 para los agentes que cubre esa familia."],
      ["Tras una obra se abre un paso de cables en un recinto protegido por inundación total. ¿Qué aspecto procede verificar?", ["La estanqueidad del recinto", "La expansión de la espuma", "El color de la ampolla del rociador"], 0, "Las nuevas penetraciones pueden provocar fugas que afecten a la concentración del gas y a sus prestaciones.", ripciMantenimiento]
    ]
  },
  aerosoles: {
    source: ripciSistemas,
    cards: [
      [1, "¿Dónde se forma el aerosol condensado?", "En las unidades generadoras, que liberan el aerosol al activarse.", temario + 14],
      [2, "¿Qué componentes principales enumera el RIPCI?", "Dispositivos de accionamiento, equipos de control y unidades generadoras."],
      [3, "¿Qué partes de UNE-EN 15276 tratan componentes y diseño?", "La parte 1 corresponde a componentes y la 2 a diseño."]
    ],
    quiz: [
      ["¿Qué familia utiliza un generador que forma el agente al recibir una orden?", ["Aerosoles condensados", "Polvo transportado desde un recipiente por gas", "Rociadores de tubería mojada"], 0, "El aerosol se genera en la propia unidad. En el sistema de polvo, el agente está previamente almacenado.", temario + 14],
      ["¿Qué conjunto corresponde a un sistema de aerosol condensado según el RIPCI?", ["Depósito de agua, proporcionador y generador de espuma", "Accionamiento, equipo de control y generadores", "Recipiente de gas, tuberías de distribución y difusores de CO₂"], 1, "Los tres grupos son los dispositivos de accionamiento, los equipos de control y las unidades generadoras."],
      ["¿Qué referencia aplica al diseño de estos sistemas según el RIPCI?", ["UNE-EN 15276-1", "UNE-EN 12416-1", "UNE-EN 15276-2"], 2, "La parte 2 trata el diseño y la parte 1 se refiere a los componentes de aerosol condensado."]
    ]
  },
  mantenimiento: {
    source: ripciMantenimiento,
    cards: [
      [1, "¿Qué frecuencias recogen las tablas I y II del anexo II del RIPCI?", "La tabla I recoge revisiones trimestrales y semestrales. La tabla II recoge operaciones de mayor periodicidad, entre ellas las anuales."],
      [2, "¿Qué vida útil se toma si el fabricante del detector no la establece?", "Diez años desde la puesta en servicio. Superados, se sustituye salvo verificación favorable, que se repite cada cinco años."],
      [3, "¿Qué verifica la comprobación anual de respuesta de un sistema fijo de extinción?", "Que responde a las señales de activación manual y automática. Se añaden comprobaciones particulares según el agente y el equipo."]
    ],
    quiz: [
      ["¿Cada cuánto recoge el RIPCI la comprobación de ubicación, visibilidad y accesibilidad de los pulsadores?", ["Cada año", "Cada tres meses", "Cada seis meses"], 2, "Son operaciones semestrales. La señalización se comprueba trimestralmente y el funcionamiento se prueba anualmente."],
      ["¿Cuál es el espacio libre mínimo que recoge el RIPCI para la revisión anual de los detectores puntuales?", ["50 mm", "500 mm", "1.200 mm"], 1, "Se verifica un mínimo de 500 mm debajo del detector puntual y en todas las direcciones."],
      ["¿Qué comprobación corresponde a un sistema fijo de espuma en la revisión anual?", ["Comprobar que el espumógeno no se ha degradado", "Verificar la estanqueidad como inundación total por gas", "Pesar la reserva de polvo"], 0, "La tabla II pide comprobar el estado del espumógeno. También se verifica el suministro de agua previsto para el sistema."]
    ]
  },
  cte: {
    source: cteDotacion + 33,
    cards: [
      [1, "¿Qué altura de evacuación activa la regla general de extinción automática en el CTE?", "Una altura superior a 80 m, salvo otra indicación en relación con el uso."],
      [2, "¿Qué umbrales se aplican a las cocinas según el uso?", "Potencia superior a 20 kW en Hospitalario o Residencial Público y superior a 50 kW en los demás usos. Freidoras y sartenes basculantes cuentan a 1 kW por litro."],
      [3, "¿Qué condiciones se combinan para la extinción automática en el área pública de ventas?", "Superficie superior a 1.500 m² y densidad de carga de fuego de los productos superior a 500 MJ/m².", cteDotacion + 34]
    ],
    quiz: [
      ["Un establecimiento de Residencial Público supera 28 m de altura de evacuación y tiene 4.500 m². ¿Le resulta exigible extinción automática por su uso?", ["Solo si se superan también 5.000 m²", "Sí, basta con superar cualquiera de los dos umbrales", "Solo si supera 80 m"], 1, "En Residencial Público basta con superar los 28 m o los 5.000 m² de superficie construida del establecimiento."],
      ["Un área pública de ventas tiene 1.700 m² y una densidad de carga de fuego de 500 MJ/m² exactos. ¿Cumple ambas condiciones de esa fila?", ["Sí, basta con superar el umbral de superficie", "Sí, porque 500 MJ/m² activa el umbral de carga", "No, la carga tiene que superar 500 MJ/m²"], 2, "La fila de Comercial exige los dos criterios a la vez y ambos límites se expresan como valores que se deben superar.", cteDotacion + 34],
      ["¿Qué exige SI 4 en todo aparcamiento robotizado?", ["Pulsadores de alarma y extinción automática", "Únicamente detección si supera 500 m²", "Extinción automática solo si supera 1.500 m²"], 0, "La tabla exige ambos sistemas en los robotizados. El umbral de 500 m² para detección corresponde a aparcamientos convencionales.", cteDotacion + 35]
    ]
  },
  rsciei: {
    source: rscieiDotacion,
    cards: [
      [1, "¿Qué apartados del anexo III del RSCIEI de 2025 regulan detección y extinción fija?", "El apartado 1 trata detección y alarma y el apartado 7 trata extinción fija automática."],
      [2, "¿Desde qué superficie se exigen al menos pulsadores en un sector al que no le aplica el apartado 1.2?", "Desde 400 m² de superficie construida del sector, con sus dispositivos de alarma."],
      [3, "En almacenamiento de configuración B y riesgo alto, ¿desde qué superficies se exigen detección automática y extinción fija?", "Desde 500 m² para detectores y pulsadores y desde 800 m² para extinción fija automática."]
    ],
    quiz: [
      ["Un sector de almacenamiento B, de riesgo intrínseco alto, tiene 600 m². ¿Qué resulta de los umbrales de los apartados 1.2 y 7.1.1?", ["Detectores y pulsadores. El umbral de extinción fija es 800 m²", "Ambos sistemas se exigen desde 500 m²", "Solo se exigen pulsadores por el umbral de 400 m²"], 0, "En ese supuesto, el umbral de detección y alarma es 500 m² y el de extinción fija del apartado 7.1.1 es 800 m²."],
      ["En un sector de 400 m² exactos donde no se exige el sistema del apartado 1.2, ¿qué mínimo fija el 1.3?", ["Detectores automáticos sin pulsadores", "Pulsadores con dispositivos de alarma", "Ningún equipo hasta superar 400 m²"], 1, "El umbral es de 400 m² o más. El apartado 1.4 exige los dispositivos de alarma correspondientes."],
      ["¿Qué aporta el RIPCI cuando el RSCIEI exige instalar un sistema fijo?", ["El nivel de riesgo intrínseco del sector", "La fecha de construcción del establecimiento", "Los requisitos de diseño, instalación, puesta en servicio y mantenimiento del sistema"], 2, "El RSCIEI determina la dotación en industria y remite al RIPCI para las condiciones de las instalaciones."]
    ]
  }
};
