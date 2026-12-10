"use strict";

const practica = {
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
  }
};
