"use strict";

const practica = {
  "proteccion-equipo": {
    source: "excarcelacion-assets/paginas/4.webp",
    cards: [
      [1, "¿Qué protección ocular usa el equipo además de la pantalla facial?", "Gafas de seguridad o monogafas."],
      [2, "¿Qué riesgo respiratorio considera el impreso al cortar vidrio?", "La inhalación de partículas finas. La protección respiratoria se elige con el procedimiento del servicio."],
      [3, "¿Qué haces con una manguera hidráulica que presenta cortes o abrasión grave?", "Se retira del servicio para revisión. El equipo se transporta por sus agarres.", "excarcelacion-assets/paginas/5.webp"]
    ],
    quiz: [
      ["¿Qué combinación protege los ojos y toda la cara en el esquema de EPI?", ["Gafas y pantalla", "Pantalla y protector auditivo", "Casco y protección respiratoria"], 0, "La pantalla cubre la cara y las gafas protegen los ojos frente a partículas que podrían entrar bajo ella."],
      ["¿Por dónde debe transportarse una herramienta hidráulica?", ["Por el latiguillo de retorno", "Por sus agarres previstos", "Por el acople de alimentación"], 1, "Los agarres están diseñados para soportar el transporte. Manguera y acoples pertenecen al circuito.", "excarcelacion-assets/paginas/5.webp"],
      ["¿Dónde se deja una herramienta en espera durante el rescate?", ["En el hueco de acceso a la víctima", "En el punto de paso de la camilla", "En el área asignada al material"], 2, "El lugar previsto para el material mantiene despejado el espacio de trabajo.", "excarcelacion-assets/paginas/5.webp"]
    ]
  },
  "herramientas-hidraulicas": {
    source: "excarcelacion-assets/paginas/apuntes-herramientas.webp",
    cards: [
      [1, "¿Qué operaciones permite la herramienta combinada?", "Cortar, como una cizalla, y separar, como un separador."],
      [2, "¿Qué función cumple un cilindro telescópico de rescate?", "Empujar para crear espacio o desplazar partes deformadas."],
      [3, "¿Qué máximos de trabajo publica Holmatro para los conductos CORE?", "720 bar en el interior de ida y 25 bar en el exterior de retorno.", "https://www.holmatro.com/rescue/innovations/core-technology/"]
    ],
    quiz: [
      ["¿Qué herramienta se identifica por su función de corte?", ["Cilindro telescópico", "Cizalla", "Puntal"], 1, "La cizalla corta. El cilindro empuja y el puntal estabiliza."],
      ["¿Qué combina la multiherramienta descrita en los apuntes?", ["Estabilizar e inflar", "Cortar y regular presión", "Separar y cortar"], 2, "La combinada reúne las funciones de cizalla y separador."],
      ["En CORE, ¿qué conducto lleva el aceite de vuelta a la bomba?", ["El exterior, de baja presión", "El interior, de alta presión", "Ambos a la misma presión"], 0, "El retorno de baja presión rodea al conducto interior de ida.", "https://www.holmatro.com/rescue/innovations/core-technology/"]
    ]
  },
  bombas: {
    source: "excarcelacion-assets/paginas/12.webp",
    cards: [
      [1, "¿Para qué se presenta la bomba manual o de pedal?", "Como reserva y para casos en los que resulte inadecuada una motorizada.", "excarcelacion-assets/paginas/11.webp"],
      [2, "¿Qué característica define las bombas múltiples descritas?", "Pueden alimentar varias herramientas al mismo tiempo según la configuración del grupo."],
      [3, "¿Cómo se identifican la ida y el retorno en doble línea?", "Por su función y el identificador de su fabricante. La ida presurizada va de bomba a herramienta. El retorno va en sentido inverso."]
    ],
    quiz: [
      ["¿Dónde destaca el temario la utilidad de la bomba ligera?", ["En un suministro fijo para varias herramientas", "En un acceso difícil que exige transportar la bomba", "En el almacenamiento de aceite de reserva"], 1, "El temario destaca su portabilidad para alcanzar lugares alejados.", "excarcelacion-assets/paginas/11.webp"],
      ["¿Cuál es el sentido de la línea de baja presión?", ["Bomba a herramienta", "Depósito a consola neumática", "Herramienta a bomba"], 2, "La línea de baja presión devuelve el aceite desde la herramienta."],
      ["¿Qué característica distingue a una herramienta autónoma de batería?", ["Lleva su fuente de energía y puede trabajar sin una manguera al grupo externo", "En todo caso debe conectarse a una bomba instalada en el camión", "Su principal función consiste en alimentar otras herramientas"], 0, "La batería a bordo da movilidad en espacios remotos o confinados.", "excarcelacion-assets/paginas/13.webp"]
    ]
  },
  apuntalamiento: {
    source: "excarcelacion-assets/paginas/14.webp",
    cards: [
      [1, "¿Qué función cumplen los bloques y las cuñas?", "Transmiten cargas a un apoyo firme y llenan huecos entre vehículo y terreno."],
      [2, "¿Qué tipos de puntal presenta el impreso?", "Mecánicos, neumáticos e hidráulicos.", "excarcelacion-assets/paginas/16.webp"],
      [3, "¿Cómo se sostiene la carga mientras un cojín va ganando altura?", "Con apoyo mecánico progresivo, mediante material adecuado para la carga y el terreno."]
    ],
    quiz: [
      ["¿Qué papel cumplen las cuñas bajo la carrocería?", ["Regular la presión de aire", "Sustituir el apoyo firme del terreno", "Ajustar el contacto entre apoyo y vehículo"], 2, "La forma de la cuña permite ajustar la altura y reducir holguras."],
      ["¿Qué recurso acompaña al cojín en la elevación descrita por el impreso?", ["Bloques y cuñas de apuntalamiento", "La presión auxiliar de la batería", "Las cuchillas de la cizalla"], 0, "Un apoyo mecánico sostiene la carga durante la elevación."],
      ["¿Qué dato se comprueba al escoger un puntal de estabilización?", ["El ángulo de extracción del conductor", "Su capacidad para sostener la carga en la configuración prevista", "La presión máxima de la cizalla"], 1, "La capacidad depende del equipo y de su configuración de trabajo.", "excarcelacion-assets/paginas/16.webp"]
    ]
  },
  cojines: {
    source: "excarcelacion-assets/paginas/apuntes-herramientas.webp",
    cards: [
      [1, "¿Por qué baja la fuerza de un cojín convencional a medida que se abomba?", "Al abombarse disminuye la superficie efectiva de contacto. Si la presión es la misma, esa reducción disminuye la fuerza."],
      [2, "¿Qué pieza regula la presión del aire en el esquema manuscrito?", "El manorreductor, entre la botella y la consola de mando."],
      [3, "¿Qué admite la serie Stack Bags citada como ejemplo?", "Trabaja a 12 bar y admite hasta tres cojines apilados de esa serie según el fabricante.", "https://www.holmatro.com/rescue/innovations/stack-bags-12-bar/"]
    ],
    quiz: [
      ["¿Qué busca principalmente la configuración en serie descrita en la hoja?", ["Ganar altura de elevación", "Igualar la presión del cojín con la de la botella", "Mantener fija la superficie de contacto"], 0, "En serie, los cojines se sitúan uno sobre otro. La altura y la carga admitidas se comprueban por separado."],
      ["¿Qué sucede con la fuerza si la presión permanece constante y disminuye el área efectiva?", ["Aumenta", "Disminuye", "Permanece igual"], 1, "La fuerza que desarrolla la presión es proporcional al área efectiva de contacto."],
      ["¿Qué serie documenta Holmatro como ejemplo de hasta tres unidades apilables?", ["Cojines convencionales de 8 bar", "Cojines de baja presión de 1 bar", "Stack Bags de 12 bar"], 2, "Es una característica de esa serie de cojines planos y de su sistema de apilamiento.", "https://www.holmatro.com/rescue/innovations/stack-bags-12-bar/"]
    ]
  },
  mantenimiento: {
    source: "excarcelacion-assets/paginas/16.webp",
    cards: [
      [1, "¿Qué niveles cita el temario para revisar la bomba tras el uso?", "Combustible, fluido hidráulico y aceite del motor, según el tipo de grupo."],
      [2, "¿Qué se revisa en los acoples?", "Su estado, limpieza y funcionamiento. Se colocan limpios los tapones guardapolvo."],
      [3, "¿Qué elementos se revisan en una cizalla o un separador?", "Cuchillas o puntas, mando de operación, tramos de manguera y acoples.", "excarcelacion-assets/paginas/17.webp"]
    ],
    quiz: [
      ["¿Qué se comprueba en un grupo motorizado tras el uso?", ["Niveles de fluidos y posibles daños", "El ángulo de las cuchillas y la posición del pilar B", "Solo que el motor se apague"], 0, "La revisión de la bomba incluye inspección y niveles, además del estado de las conexiones."],
      ["¿Qué se coloca después de limpiar las conexiones?", ["Una cuña de bloqueo", "Un reductor de presión", "Los tapones guardapolvo"], 2, "Los tapones protegen las conexiones limpias mientras están fuera de servicio."],
      ["¿Dónde consultas la posición de almacenamiento de una cizalla concreta?", ["En el esquema de extracción del turismo", "En el manual de la herramienta", "En el manorreductor de los cojines"], 1, "La posición segura sin presión se define para el equipo concreto.", "excarcelacion-assets/paginas/17.webp"]
    ]
  },
  seguridad: {
    source: "excarcelacion-assets/paginas/61.webp",
    cards: [
      [1, "¿Qué pretende la seguridad primaria y qué ejemplos da el impreso?", "Prevenir el accidente. Frenos, ABS y ESP son ejemplos."],
      [2, "¿Qué pretende la seguridad secundaria?", "Limitar las lesiones durante el impacto con elementos como cinturones, airbags y pretensores."],
      [3, "¿En qué momento actúa la seguridad terciaria?", "Después del impacto, para reducir sus consecuencias. Incluye la intervención de los servicios de emergencia."]
    ],
    quiz: [
      ["¿En qué nivel se clasifica el control electrónico de estabilidad (ESP)?", ["Terciaria", "Secundaria", "Primaria"], 2, "El ESP ayuda a mantener la trayectoria y a evitar el siniestro. Es seguridad activa."],
      ["¿Qué pareja pertenece íntegramente a la seguridad pasiva?", ["Airbag y pretensor", "ABS y airbag", "ESP y cinturón"], 0, "Airbag y pretensor limitan daños durante el impacto. ABS y ESP son sistemas activos."],
      ["¿Qué nivel representa la actuación conjunta de bomberos y personal sanitario tras el impacto?", ["Secundaria", "Terciaria", "Primaria"], 1, "La seguridad terciaria actúa sobre las consecuencias del siniestro."]
    ]
  },
  carroceria: {
    source: "excarcelacion-assets/paginas/22.webp",
    cards: [
      [1, "¿Dónde están los pilares A, B y C en el turismo del esquema?", "A junto al parabrisas, B en el centro lateral y C hacia la parte trasera."],
      [2, "¿Cómo afectan los refuerzos estructurales a una maniobra?", "Condicionan los puntos de trabajo y la capacidad de herramienta necesaria. El temario cita aceros de alta resistencia y barras laterales.", "excarcelacion-assets/paginas/18.webp"],
      [3, "¿Qué particularidad tiene el vidrio laminado tras romperse?", "La capa intermedia retiene los fragmentos. Su retirada requiere un método acorde al vidrio.", "excarcelacion-assets/paginas/18.webp"]
    ],
    quiz: [
      ["¿Qué pilar enmarca el parabrisas en el esquema?", ["B", "A", "C"], 1, "El A es el pilar delantero. El B es central y el C queda hacia la zaga."],
      ["¿Qué propiedad modifica la retirada del vidrio laminado?", ["Una lámina que retiene fragmentos", "Una capa que convierte el vidrio en templado", "La ausencia de uniones entre capas"], 0, "La lámina intermedia mantiene unidos muchos fragmentos tras la rotura.", "excarcelacion-assets/paginas/18.webp"],
      ["¿Qué formulación identifica un lateral con menor ambigüedad ante el equipo?", ["El lateral derecho de quien habla", "El lateral más próximo", "El lado del conductor"], 2, "Se fija el lado con una referencia del vehículo compartida por el equipo."]
    ]
  },
  retencion: {
    source: "excarcelacion-assets/paginas/20.webp",
    cards: [
      [1, "¿Qué puede quedar pendiente en un airbag de dos etapas desplegado solo en parte?", "Una etapa de inflado sin activar."],
      [2, "¿Dónde se pueden encontrar airbags laterales o sus infladores?", "En asientos, puertas y zona del techo, según el diseño."],
      [3, "¿Qué son los ROPS descritos para descapotables?", "Dispositivos de protección frente al vuelco con una zona de despliegue. El ejemplo los coloca detrás de los asientos.", "excarcelacion-assets/paginas/22.webp"]
    ],
    quiz: [
      ["¿Qué riesgo persiste si ha funcionado solo una etapa del airbag?", ["Que el depósito cambie de presión", "Que se desactive la batería de tracción", "Que quede disponible otra etapa de inflado"], 2, "En los sistemas multietapa puede permanecer un actuador sin disparar."],
      ["¿Qué elemento oculto en un pilar requiere localizarse antes de intervenir?", ["El mando del separador", "Un generador de gas de airbag", "La boca exterior de recarga"], 1, "Los infladores y otros componentes de retención pueden quedar ocultos tras el revestimiento.", "excarcelacion-assets/paginas/21.webp"],
      ["¿Qué función tiene un ROPS en el ejemplo del impreso?", ["Proteger frente al vuelco", "Ajustar la presión del neumático", "Regular la tracción eléctrica"], 0, "El sistema desplegable crea protección en caso de vuelco de un descapotable.", "excarcelacion-assets/paginas/22.webp"]
    ]
  },
  propulsion: {
    source: "excarcelacion-assets/paginas/23.webp",
    cards: [
      [1, "¿Qué dos tecnologías combina el híbrido del impreso?", "Un motor térmico y uno eléctrico."],
      [2, "¿Qué añade el híbrido enchufable?", "La posibilidad de recargar la batería de tracción desde una toma externa.", "excarcelacion-assets/paginas/26.webp"],
      [3, "¿Qué función cumple el inversor en el ejemplo?", "Convierte la corriente continua de la batería en alterna para alimentar el motor eléctrico.", "excarcelacion-assets/paginas/24.webp"]
    ],
    quiz: [
      ["¿Qué tipo de vehículo combina motor térmico y eléctrico?", ["Híbrido", "Eléctrico de batería", "Convencional de combustión"], 0, "El híbrido reúne propulsión térmica y eléctrica."],
      ["¿Qué identifica al híbrido enchufable en el esquema?", ["Una batería auxiliar de 12 V", "Una toma de carga externa de tracción", "Un motor térmico"], 1, "La recarga externa es el rasgo añadido frente al híbrido convencional.", "excarcelacion-assets/paginas/26.webp"],
      ["Un híbrido está en silencio. ¿Qué debe tener presente el equipo?", ["Que su único motor es térmico", "Que el cuadro confirma siempre que está inmovilizado", "Que la tracción eléctrica puede seguir habilitada"], 2, "El motor térmico parado no permite deducir el estado de la tracción.", "excarcelacion-assets/paginas/19.webp"]
    ]
  },
  "alta-tension": {
    source: "excarcelacion-assets/paginas/26.webp",
    cards: [
      [1, "¿Qué tres elementos eléctricos destaca el resumen del temario?", "Batería de alta tensión, cableado naranja y batería auxiliar.", "excarcelacion-assets/paginas/27.webp"],
      [2, "¿Qué conserva un paquete tras aislarlo del resto del vehículo?", "Energía almacenada en sus celdas.", "https://www.tesla.com/sites/default/files/downloads/Model_3_Emergency_Response_Guide_en.pdf#page=11"],
      [3, "¿Dónde consultas la ubicación de la batería de tracción y los puntos de apoyo seguros?", "En la ficha y la guía de rescate del modelo y variante concretos.", "excarcelacion-assets/paginas/25.webp"]
    ],
    quiz: [
      ["¿Qué color identifica el cableado de alta tensión descrito?", ["Azul", "Naranja", "Negro"], 1, "El aislamiento naranja permite reconocer el circuito de alta tensión."],
      ["¿Qué ocurre con la energía dentro de las celdas tras aislar el circuito?", ["Permanece almacenada", "Desaparece al abrir los contactores", "Pasa a almacenarse en la batería auxiliar"], 0, "Interrumpir la alimentación del resto del vehículo no descarga instantáneamente la batería.", "https://www.tesla.com/sites/default/files/downloads/Model_3_Emergency_Response_Guide_en.pdf#page=11"],
      ["¿Qué criterio permite elegir los puntos de apoyo en un eléctrico accidentado?", ["Usar siempre el centro del piso", "Usar los mismos puntos en todos los eléctricos", "Identificar el modelo y consultar su hoja de rescate"], 2, "La posición de la batería y los puntos de trabajo autorizados dependen del diseño.", "excarcelacion-assets/paginas/25.webp"]
    ]
  },
  "combustibles-gas": {
    source: "excarcelacion-assets/paginas/28.webp",
    cards: [
      [1, "¿Qué significan GLP, GNC y GNL?", "Gas licuado del petróleo, gas natural comprimido y gas natural licuado.", "excarcelacion-assets/paginas/27.webp"],
      [2, "¿Qué referencia de presión da el impreso para los depósitos de GNC que describe?", "Unos 200 bar. La presión de servicio depende del sistema.", "excarcelacion-assets/paginas/29.webp"],
      [3, "¿Cómo se conserva el GNL en el depósito vehicular?", "Como líquido criogénico en un depósito aislado térmicamente. El impreso cita unos −161 °C.", "excarcelacion-assets/paginas/30.webp"]
    ],
    quiz: [
      ["¿Qué combustible suele ser mezcla de propano y butano?", ["GNC", "GNL", "GLP"], 2, "El gas licuado del petróleo se distingue del gas natural, cuyo componente principal es metano.", "excarcelacion-assets/paginas/27.webp"],
      ["¿Qué combustible de la tabla se almacena como gas comprimido?", ["GNC", "GLP", "GNL"], 0, "Los cilindros de GNC almacenan gas a alta presión."],
      ["¿Qué depósito necesita aislamiento térmico criogénico en el esquema?", ["El toroidal de GLP", "El de GNL", "El cilindro de GNC"], 1, "El aislamiento ayuda a conservar el gas natural como líquido a muy baja temperatura.", "excarcelacion-assets/paginas/30.webp"]
    ]
  },
  "sistemas-gas": {
    source: "excarcelacion-assets/paginas/28.webp",
    cards: [
      [1, "¿Qué diferencia al bi-fuel del dual fuel en el temario?", "El bi-fuel alterna gasolina y gas. El dual fuel puede combinar gas y diésel a la vez."],
      [2, "¿Qué hace el reductor-vaporizador del GLP?", "Reduce la presión y convierte el combustible líquido en gas antes de la inyección.", "excarcelacion-assets/paginas/30.webp"],
      [3, "¿Qué riesgo comparten los dispositivos de alivio durante un incendio?", "El gas que liberan puede generar una llama dirigida. Un depósito expuesto al calor sigue requiriendo valorar el riesgo de rotura.", "excarcelacion-assets/paginas/31.webp"]
    ],
    quiz: [
      ["¿Qué sistema permite seleccionar gasolina o gas en el ejemplo del turismo?", ["Bi-fuel", "Dual fuel", "Exclusivo a gas"], 0, "El conmutador del bi-fuel permite alternar dos combustibles."],
      ["¿Qué elemento lleva el gas desde el depósito hacia el motor?", ["La boca de llenado", "La canalización de combustible", "El conmutador"], 1, "La canalización une el almacenamiento con el circuito de alimentación.", "excarcelacion-assets/paginas/30.webp"],
      ["¿Qué puede ocurrir al actuar un dispositivo de alivio cuando hay fuego?", ["El combustible se convierte en aire", "La presión del depósito pasa a ser la misma en todos los modelos", "La descarga puede formar una llama dirigida"], 2, "El gas liberado puede inflamarse y formar una antorcha. La ficha identifica los dispositivos concretos.", "excarcelacion-assets/paginas/31.webp"]
    ]
  },
  "hojas-rescate": {
    source: "excarcelacion-assets/paginas/63.webp",
    cards: [
      [1, "¿Para qué sirve la hoja de rescate?", "Para localizar componentes y riesgos del modelo y variante, como refuerzos, airbags, depósitos y fuentes de energía."],
      [2, "¿Qué cuatro símbolos de alto voltaje reúne la tabla?", "Componente, cable, punto de desconexión y batería de alto voltaje."],
      [3, "¿Qué otros elementos de los airbags y del cinturón identifica la lámina?", "Generadores de gas, unidades de control y tensores del cinturón, entre otros."]
    ],
    quiz: [
      ["Para estudiar la ubicación de un cable de alta tensión en un vehículo, ¿qué ficha corresponde?", ["La de cualquier coche eléctrico", "La del modelo y variante concretos", "La de cualquier vehículo con el mismo número de puertas"], 1, "La ubicación depende del diseño y del tipo de propulsión del vehículo."],
      ["¿Qué elemento pertenece al grupo de alto voltaje en la leyenda?", ["Punto de desconexión de alta tensión", "Válvula de seguridad del depósito de gas", "Generador de gas del airbag"], 0, "El punto de desconexión figura con el cable, el componente y la batería de alto voltaje."],
      ["¿Cuál de estos elementos ayuda a identificar las zonas reforzadas de la carrocería?", ["El símbolo del tensor del cinturón", "El símbolo de la unidad de control", "El símbolo de refuerzo estructural"], 2, "La hoja representa los refuerzos con un pictograma propio."]
    ]
  },
  escena: {
    source: "excarcelacion-assets/paginas/32.webp",
    cards: [
      [1, "¿Qué radios aproximados da el impreso para los dos círculos?", "3–5 m para el interior y 5–10 m para el exterior. Son referencias del esquema."],
      [2, "¿Dónde sitúa el impreso las herramientas y las piezas retiradas?", "Las herramientas en el borde del área de acción. Las piezas cortadas, fuera del círculo exterior."],
      [3, "¿Qué se busca en el reconocimiento alrededor del vehículo?", "Riesgos como derrames, cables, incendio, terreno inestable y víctimas adicionales. Los hallazgos se comunican al mando."]
    ],
    quiz: [
      ["¿Qué radio aproximado tiene el círculo interior del esquema de la p. 32?", ["10–15 m", "3–5 m", "5–10 m"], 1, "El interior o área de acción se describe con 3–5 m. El círculo exterior con 5–10 m."],
      ["¿Dónde se depositan las piezas desmontadas en el esquema?", ["Junto a la abertura usada por la víctima", "En el centro del área de trabajo", "Fuera del círculo exterior"], 2, "El depósito fuera de la zona mantiene limpios el acceso y la ruta de evacuación."],
      ["¿Qué se prepara antes del trabajo sobre cristales próximos a la víctima?", ["Protección de los ocupantes y operadores", "Retirada de todos los bloques de estabilización", "Reubicación de la bomba en el interior"], 0, "La protección limita el impacto de fragmentos y polvo durante el trabajo con vidrio.", "excarcelacion-assets/paginas/33.webp"]
    ]
  },
  "estabilizacion-vehiculo": {
    source: "excarcelacion-assets/paginas/34.webp",
    cards: [
      [1, "¿Qué referencias de puntos de apoyo da el ejemplo sobre ruedas?", "Tres como mínimo y cuatro si es posible, además del calzado de las ruedas."],
      [2, "¿Qué movimiento se controla con el apuntalamiento en el ejemplo de vuelco lateral?", "El balanceo o giro del vehículo. También se limita su desplazamiento.", "excarcelacion-assets/paginas/36.webp"],
      [3, "¿Dónde aparecen bloques en el ejemplo del vehículo invertido?", "En el hueco entre el techo y el terreno, con apoyos adicionales según la geometría.", "excarcelacion-assets/paginas/36.webp"]
    ],
    quiz: [
      ["¿Cuál es el mínimo citado para el turismo sobre sus ruedas en la p. 34?", ["Dos puntos", "Cuatro puntos", "Tres puntos"], 2, "El impreso dibuja tres como mínimo y propone cuatro cuando sea posible."],
      ["¿Qué finalidad tienen las retenidas en el apuntalamiento lateral ilustrado?", ["Mantener los puntales en posición", "Sustituir la estabilización para abrir puertas", "Regular la presión de los cojines"], 0, "Las retenidas forman parte del conjunto que mantiene asegurados los puntales.", "excarcelacion-assets/paginas/36.webp"],
      ["Al desplazar una parte de la carrocería cambia la carga de un apoyo. ¿Qué debe comprobarse?", ["La longitud de las mangueras retiradas", "La estabilidad y los puntos de contacto", "El color del siguiente apoyo"], 1, "La geometría y los esfuerzos varían al mover material. Conviene reevaluar los apoyos.", "excarcelacion-assets/paginas/46.webp"]
    ]
  },
  puertas: {
    source: "excarcelacion-assets/paginas/39.webp",
    cards: [
      [1, "¿Qué elementos se retiran para abrir un lateral continuo en el ejemplo?", "Las puertas delantera y trasera y el pilar B."],
      [2, "¿Cuándo se estudia la llamada «tercera puerta»?", "Cuando se busca una abertura posterior lateral en un vehículo sin puerta trasera lateral.", "excarcelacion-assets/paginas/40.webp"],
      [3, "¿Por qué hay que prever una maniobra posterior de tablero antes de abrir un lateral completo?", "La maniobra de tablero puede utilizar un apoyo cerca del pilar B. La apertura lateral puede eliminarlo."]
    ],
    quiz: [
      ["¿Qué pilar retira el impreso para dejar abierto un lateral continuo?", ["B", "A", "C"], 0, "El pilar B divide las aberturas de las puertas delantera y trasera."],
      ["¿Qué objetivo tiene crear una tercera puerta?", ["Retirar completamente el techo", "Alargar el tablero hacia atrás", "Crear una abertura lateral posterior donde no hay puerta"], 2, "La lámina propone ganar espacio posterior en un vehículo con dos puertas laterales.", "excarcelacion-assets/paginas/40.webp"],
      ["¿Qué debe hacerse con las aristas nuevas en el recorrido?", ["Usarlas como asidero para la camilla", "Cubrirlas con protección adecuada", "Reservarlas para los acoples hidráulicos"], 1, "La protección de aristas reduce lesiones y enganches durante el paso."]
    ]
  },
  techo: {
    source: "excarcelacion-assets/paginas/41.webp",
    cards: [
      [1, "¿Qué alternativas cita el temario a la retirada total del techo?", "Doblez hacia delante, hacia atrás, parcial, lateral o invertido."],
      [2, "¿Qué nombre recibe el doblez invertido?", "Ostra. El ejemplo se plantea con el vehículo sobre el techo.", "excarcelacion-assets/paginas/44.webp"],
      [3, "¿Qué se controla al separar una pieza del techo?", "La sujeción y el movimiento de la pieza, la estabilidad y la protección de las aristas que quedan.", "excarcelacion-assets/paginas/42.webp"]
    ],
    quiz: [
      ["¿Qué opción cuenta como doblez en la clasificación del impreso?", ["Retirada total", "Doblez lateral", "Apertura de la cerradura"], 1, "El lateral es una de las variantes junto con delante, atrás, parcial e invertido."],
      ["¿En qué posición se ilustra la técnica de la ostra?", ["Vehículo sobre el techo", "Vehículo sobre sus ruedas", "Vehículo suspendido del eje trasero"], 0, "La ostra es el doblez invertido del techo en el ejemplo del vuelco total.", "excarcelacion-assets/paginas/44.webp"],
      ["¿Qué protección describe el impreso al finalizar la retirada del techo?", ["Dejar los perfiles descubiertos para localizarlos mejor", "Usar el techo retirado como apoyo de la camilla", "Cubrir los bordes cortantes"], 2, "Se protegen las aristas en la zona de paso de víctima y rescatadores.", "excarcelacion-assets/paginas/42.webp"]
    ]
  },
  tablero: {
    source: "excarcelacion-assets/paginas/46.webp",
    cards: [
      [1, "¿Qué objetivo tiene desplazar el tablero hacia delante?", "Ganar espacio para liberar o extraer al ocupante y mejorar el acceso a la parte inferior del habitáculo."],
      [2, "¿Cuándo resulta ilustrativo el levantamiento del tablero?", "Cuando la deformación lo ha empujado hacia abajo sobre la víctima.", "excarcelacion-assets/paginas/48.webp"],
      [3, "¿Qué riesgo cita el impreso al traccionar de la columna de dirección de un turismo?", "La posible rotura de las uniones y la proyección o el movimiento brusco de piezas."]
    ],
    quiz: [
      ["El tablero ha bajado sobre las piernas. ¿Qué opción estudia el impreso para separarlo hacia arriba?", ["Retirada total del lateral", "Tercera puerta", "Levantamiento del tablero"], 2, "La maniobra responde al descenso del tablero sobre la víctima.", "excarcelacion-assets/paginas/48.webp"],
      ["¿Qué se debe vigilar mientras trabaja un cilindro de separación?", ["La dirección de los segmentos del cinturón", "Los puntos de apoyo y la estabilidad", "El nivel del depósito de combustible como criterio único"], 1, "El cilindro transmite fuerzas a ambos apoyos. El vehículo y el útil pueden moverse."],
      ["¿Qué objetivo tiene abrir un hueco localizado junto a los pies?", ["Evaluar y liberar un atrapamiento en esa zona", "Aumentar el tamaño del hueco del techo", "Bloquear la suspensión de la cabina"], 0, "La abertura facilita el acceso a los pies y a las piezas que los puedan retener.", "excarcelacion-assets/paginas/47.webp"]
    ]
  },
  pesados: {
    source: "excarcelacion-assets/paginas/54.webp",
    cards: [
      [1, "¿Qué añade la altura de una cabina de camión al rescate?", "Puede exigir una plataforma o escalera adecuada y coordinación para mover material y víctima.", "excarcelacion-assets/paginas/50.webp"],
      [2, "¿Por qué se comprueba la unión entre cabina y chasis?", "La cabina puede moverse si se han dañado sus anclajes, aun con las ruedas bloqueadas.", "excarcelacion-assets/paginas/51.webp"],
      [3, "¿Qué zonas adicionales se revisan en el autobús?", "Compartimentos de equipaje, literas y aseos si existen, además de las zonas de pasajeros."]
    ],
    quiz: [
      ["En un camión accidentado, ¿qué elemento merece una comprobación separada del calzado de ruedas?", ["El bloqueo de la cabina respecto del chasis", "La abertura de la tercera puerta de un turismo", "La existencia de una ventanilla trasera"], 0, "El calzado controla el rodamiento. La cabina puede tener movimiento propio.", "excarcelacion-assets/paginas/51.webp"],
      ["¿Qué huecos pueden servir de acceso inicial a un autobús según el temario?", ["Exclusivamente el parabrisas", "Solo los huecos de los pasos de rueda", "Puertas, ventanas laterales y salidas de emergencia del techo"], 2, "Se valoran las aberturas existentes para entrar y reconocer el interior."],
      ["¿Qué recorrido conviene conservar libre con varias víctimas en un autobús?", ["El utilizado para guardar asientos rotos", "La ruta de entrada y salida de camillas", "El recorrido de las piezas hacia el interior"], 1, "Una vía despejada facilita la evacuación y el relevo de equipos."]
    ]
  },
  atrapamientos: {
    source: "excarcelacion-assets/paginas/60.webp",
    cards: [
      [1, "¿Qué diferencia el atrapamiento mecánico del físico I?", "En el mecánico la deformación bloquea las salidas. En el físico I son las lesiones de la víctima las que impiden que salga."],
      [2, "¿Qué define un atrapamiento físico II?", "Un elemento estructural del vehículo u otro objeto retiene físicamente a la persona."],
      [3, "¿Dónde encaja una víctima atrapada bajo el vehículo?", "En el físico II. El temario incluye el atrapamiento exterior en esa categoría."]
    ],
    quiz: [
      ["Una persona puede moverse, pero las puertas están bloqueadas por la deformación. ¿Qué atrapamiento describe el temario?", ["Físico II", "Mecánico", "Físico I"], 1, "El impedimento es el bloqueo de la salida por la deformación."],
      ["La puerta está libre y ninguna pieza aprisiona al ocupante. Sus lesiones le impiden salir. ¿Qué tipo es?", ["Físico I", "Físico II", "Mecánico"], 0, "La causa de la limitación es la propia lesión."],
      ["Tras un atropello, la víctima queda aprisionada debajo del vehículo. ¿Cómo clasifica el impreso esta situación?", ["Mecánico", "Físico I", "Físico II"], 2, "La retención física exterior también se clasifica como físico II."]
    ]
  },
  "planes-impresos": {
    source: "excarcelacion-assets/paginas/61.webp",
    cards: [
      [1, "¿Qué tiempos indica el impreso para A, B y emergencia?", "20 min para A (seguro), 10 min para B (salida rápida) y 3 min para emergencia."],
      [2, "¿Qué diferencia al plan A del B en cuanto a los huecos?", "El A busca el máximo espacio interior y exterior. El B conserva el máximo espacio interior y abre el mínimo hueco exterior necesario."],
      [3, "¿Desde cuándo y hasta cuándo se cuentan los tiempos de la p. 61?", "Desde la llegada de los servicios de primera intervención hasta la extracción de la víctima."]
    ],
    quiz: [
      ["¿Qué plan impreso busca máximo hueco interior y mínimo hueco exterior?", ["Plan B", "Plan A", "Plan de emergencia"], 0, "El plan B es la salida rápida y el impreso le asigna 10 minutos."],
      ["¿Qué plazo asocia el impreso con el plan seguro?", ["3 minutos", "10 minutos", "20 minutos"], 2, "El plan A o seguro tiene 20 minutos en la tabla de la p. 61."],
      ["¿Con qué hecho empieza el cómputo en los tres planes impresos?", ["Con el accidente", "Con la llegada de los primeros intervinientes", "Con la primera apertura de espacio"], 1, "El intervalo del impreso se inicia con la llegada y termina con la extracción."]
    ]
  },
  "planes-apuntes": {
    source: "excarcelacion-assets/paginas/64.webp",
    cards: [
      [1, "¿Qué cuatro opciones aparecen en la anotación manuscrita?", "Autoextracción, estable (15–20 min), inestable (5–10 min) y emergencia (1–3 min). Para la autoextracción no anota un tiempo."],
      [2, "¿Cómo describe la nota a la persona candidata a autoextracción?", "Consciente, orientada, con movilidad autónoma y sin dolor, con valoración X–A–B–C–D normal."],
      [3, "¿Qué condiciones asocia el apunte a emergencia?", "Entorno inseguro o situación clínica de emergencia con riesgo inminente."]
    ],
    quiz: [
      ["En la clasificación manuscrita, ¿qué plan corresponde a un entorno seguro y una clínica inestable?", ["Estable", "Inestable", "Autoextracción"], 1, "En los apuntes, la clínica distingue estable de inestable cuando el entorno es seguro."],
      ["¿Qué intervalo asignan los apuntes al plan estable?", ["15–20 min", "5–10 min", "1–3 min"], 0, "15–20 min corresponde al estable. 5–10 min al inestable y 1–3 min a emergencia."],
      ["En ese esquema, ¿qué condición basta para considerar el plan de emergencia?", ["Que el vehículo tenga tres puertas", "Que se contemple una vía de 90°", "Que exista riesgo inminente en el entorno"], 2, "Los apuntes contemplan emergencia por inseguridad del entorno o por una emergencia clínica."]
    ]
  },
  "material-extraccion": {
    source: "excarcelacion-assets/paginas/55.webp",
    cards: [
      [1, "¿Qué dispositivo aparece como un corsé semirrígido de extracción para personas sentadas?", "El dispositivo de Kendrick o inmovilizador de espalda."],
      [2, "¿Cómo se endurece una férula de vacío?", "Al extraer el aire, el relleno se compacta y conserva la forma. Vidrio y aristas pueden perforarla."],
      [3, "¿Qué llama «Dama de Elche» el temario?", "Al inmovilizador lateral de cabeza para usar con un dispositivo compatible.", "excarcelacion-assets/paginas/56.webp"]
    ],
    quiz: [
      ["¿Qué material figura como corsé semirrígido de extracción?", ["Colchón de vacío", "Dispositivo de Kendrick", "Férula rígida de extremidad"], 1, "El Kendrick se diseñó para asistir la extracción de una persona sentada."],
      ["¿Qué deterioro limita especialmente una férula de vacío?", ["Un corte o pinchazo", "Una diferencia de color", "Una cinta demasiado visible"], 0, "La pérdida de estanqueidad impide mantener rígido el relleno."],
      ["Según NICE, ¿para qué se reserva el tablero largo en caso de sospecha de lesión espinal?", ["Para el transporte hasta el hospital", "Para sustituir cualquier férula", "Para la extracción"], 2, "NICE distingue el uso puntual del tablero como dispositivo de extracción del traslado posterior.", "https://www.nice.org.uk/guidance/NG41/chapter/recommendations#extrication"]
    ]
  },
  "vias-extraccion": {
    source: "excarcelacion-assets/paginas/57.webp",
    cards: [
      [1, "¿Qué vías numeran 1 y 2 las páginas del ejemplo del conductor?", "1, luna trasera. 2, lateral trasero del lado del conductor.", "excarcelacion-assets/paginas/56.webp"],
      [2, "¿A qué hueco corresponde la posición 3?", "A una abertura trasera del lado contrario a la plaza ocupada."],
      [3, "¿Qué dos puertas corresponden a las posiciones 4 y 5?", "4, puerta delantera contraria. 5, puerta de la plaza de la víctima."]
    ],
    quiz: [
      ["¿Cuál es la posición 1 en el ejemplo del conductor?", ["Puerta delantera contraria", "Ventanilla trasera contraria", "Luna trasera"], 2, "La primera vía numerada va por la luna trasera.", "excarcelacion-assets/paginas/56.webp"],
      ["En el mismo ejemplo, ¿qué número corresponde a la puerta del propio conductor?", ["5", "2", "4"], 0, "La vía 5 usa la puerta de la propia plaza. La 4 usa la delantera contraria."],
      ["¿Qué variables orientan la selección de una vía en intervención?", ["El orden alfabético de los pilares", "Atrapamiento, situación clínica y riesgos de la escena", "Únicamente la cifra de puertas del modelo"], 1, "La vía y el plan se adaptan al paciente y a la situación concreta.", "https://link.springer.com/article/10.1186/s13049-024-01312-z"]
    ]
  },
  "angulos-delanteros": {
    source: "excarcelacion-assets/paginas/58.webp",
    cards: [
      [1, "¿Hacia dónde apunta el 0° en las dos láminas?", "Hacia la parte trasera del vehículo, a lo largo de su eje longitudinal."],
      [2, "¿Qué diagonales se dibujan para conductor y acompañante delantero de un cinco puertas?", "25° hacia el lado de la plaza ocupada y 60° hacia el lado opuesto."],
      [3, "¿Qué tres flechas conserva la lámina de tres puertas en las plazas delanteras?", "Una de 0° hacia atrás y dos de 90°, una a cada lado.", "excarcelacion-assets/paginas/59.webp"]
    ],
    quiz: [
      ["¿Qué ángulo representa la vía trasera en el eje longitudinal?", ["0°", "60°", "90°"], 0, "El 0° apunta hacia la parte trasera de los vehículos de ambas láminas."],
      ["¿Qué par de diagonales presenta el cinco puertas para las plazas delanteras?", ["20° y 60°", "25° y 60°", "25° y 50°"], 1, "25° y 60° son las diagonales delanteras. 20° aparece en la plaza trasera lateral y 50° en la central."],
      ["¿Cuántas flechas de 90° dibuja la lámina de tres puertas para el conductor?", ["Ninguna", "Una", "Dos"], 2, "Dibuja una lateral a cada lado, además del 0° hacia atrás.", "excarcelacion-assets/paginas/59.webp"]
    ]
  },
  "angulos-traseros": {
    source: "excarcelacion-assets/paginas/59.webp",
    cards: [
      [1, "¿Qué diagonales corresponden a una plaza trasera lateral en las dos láminas?", "20° y 60°."],
      [2, "¿Qué diagonales aparecen en la plaza trasera central?", "Dos de 50°, una a cada lado."],
      [3, "¿Qué flechas añade el cinco puertas respecto del tres puertas en las plazas traseras?", "Dos de 90°, una a cada lado, tanto en el esquema de la plaza lateral como en el de la central.", "excarcelacion-assets/paginas/58.webp"]
    ],
    quiz: [
      ["¿Qué conjunto corresponde a la plaza trasera lateral de un tres puertas?", ["0°, 25° y 60°", "0°, 50° a ambos lados", "0°, 20° y 60°"], 2, "La plaza trasera lateral usa 20° y 60° como diagonales, además de la flecha de 0°."],
      ["¿Qué ángulo identifica las dos diagonales de la plaza trasera central?", ["50°", "20°", "60°"], 0, "El esquema de la plaza central es simétrico y señala 50° a cada lado."],
      ["¿En qué lámina aparecen flechas de 90° en las plazas traseras?", ["En ambas", "En la de cinco puertas", "En la de tres puertas"], 1, "La lámina de cinco puertas las añade a ambos lados. En la de tres puertas se conservan el 0° y las diagonales.", "excarcelacion-assets/paginas/58.webp"]
    ]
  },
  vuelcos: {
    source: "excarcelacion-assets/paginas/60.webp",
    cards: [
      [1, "¿En qué dos situaciones puede encontrarse una víctima tras un vuelco, según el impreso?", "Puede estar libre dentro del habitáculo o suspendida por el cinturón."],
      [2, "¿Qué hueco destaca el impreso para acceder a una víctima libre en el habitáculo?", "El de la luna trasera, por su amplitud y la distancia respecto de la víctima."],
      [3, "¿Qué movimientos controla la estabilización anotada en la p. 61?", "Los desplazamientos horizontales, los verticales y el balanceo.", "excarcelacion-assets/paginas/61.webp"]
    ],
    quiz: [
      ["¿Qué diferencia a la víctima suspendida por el cinturón en el ejemplo del vuelco?", ["La luna trasera deja de formar parte del habitáculo.", "La estabilización del vehículo pasa a ser innecesaria.", "El equipo debe prever el soporte del cuerpo antes de liberar la sujeción."], 2, "El cinturón soporta la carga. La liberación se coordina una vez previsto el apoyo de la víctima."],
      ["En el ejemplo de vuelco total de la p. 60, ¿qué transición de posición describe el impreso?", ["De supino a prono", "De prono a supino cuando hay espacio", "De sentado a prono"], 1, "Prono significa boca abajo. Supino, boca arriba."],
      ["¿En qué posición se estabiliza el vehículo, según el apunte de la p. 61?", ["En la posición en que se encuentra", "En horizontal sobre las ruedas", "Sobre uno de los laterales"], 0, "La nota recuerda asegurar el vehículo en la posición encontrada frente a movimientos y balanceo.", "excarcelacion-assets/paginas/61.webp"]
    ]
  },
  fases: {
    source: "excarcelacion-assets/paginas/62.webp",
    cards: [
      [1, "¿Qué momento y porcentaje corresponden a la fase I en el impreso?", "Fallecimientos inmediatos. El impreso les asigna el 10 %."],
      [2, "¿Qué fase corresponde a la «hora de oro» y qué porcentaje da la p. 62?", "La fase II, con el 75 % en el reparto didáctico de esa página."],
      [3, "¿Cuándo sitúa el impreso la fase III?", "Días o semanas después por complicaciones tardías. Le asigna el 15 %."]
    ],
    quiz: [
      ["¿Qué fase asocia el impreso a las complicaciones que aparecen días o semanas después?", ["Fase II", "Fase I", "Fase III"], 2, "La fase III es tardía. El impreso sitúa la fase I al inicio y la fase II en el periodo precoz."],
      ["¿Qué reparto presenta la p. 62 para las fases I, II y III, en ese orden?", ["10 %, 75 %, 15 %", "15 %, 75 %, 10 %", "75 %, 10 %, 15 %"], 0, "Ese es el reparto didáctico de la página. Los porcentajes observados varían entre sistemas y poblaciones."],
      ["¿Qué idea busca fijar el concepto de «hora de oro»?", ["Que el tiempo se empieza a contar con la llegada de bomberos", "Que la valoración y la asistencia precoces importan en el trauma grave", "Que las complicaciones tardías aparecen durante la primera hora"], 1, "El concepto destaca el valor de la asistencia temprana en el periodo posterior a la lesión."]
    ]
  },
  cinematica: {
    source: "excarcelacion-assets/paginas/63.webp",
    cards: [
      [1, "¿Hacia dónde se mueve la cabeza en la hiperflexión del esquema?", "Hacia delante respecto al tronco."],
      [2, "¿Cómo se distingue hiperextensión de hiperflexión?", "La hiperextensión acentúa el movimiento hacia atrás. La hiperflexión acentúa el movimiento hacia delante."],
      [3, "¿Qué ilustra la columna «peso en choque» del impreso?", "Una estimación de la carga aparente durante una desaceleración. La masa del órgano permanece constante.", "excarcelacion-assets/paginas/62.webp"]
    ],
    quiz: [
      ["¿Qué movimiento de la cabeza representa la hiperextensión de la lámina?", ["Hacia atrás", "Hacia delante", "Un giro lateral"], 0, "La hiperextensión es una extensión excesiva, hacia atrás."],
      ["¿Qué término corresponde al movimiento excesivo hacia delante del cuello?", ["Hiperextensión", "Rotación", "Hiperflexión"], 2, "La hiperflexión aumenta el movimiento de flexión respecto del tronco."],
      ["¿Qué aumenta al someter el cuerpo a una desaceleración más brusca?", ["La masa de los órganos", "La carga inercial asociada a la desaceleración", "La velocidad inicial de forma automática"], 1, "Para la misma masa, una desaceleración mayor implica una fuerza inercial mayor.", "excarcelacion-assets/paginas/62.webp"]
    ]
  }
};
