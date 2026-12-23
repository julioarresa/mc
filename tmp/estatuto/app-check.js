
const blocks = [
{id:'identidad',group:'preliminar',title:'La identidad del Principado',articles:['1','2','3'],pages:[37],lead:'El Estatuto es la <strong>norma institucional básica</strong> de Asturias. La comunidad histórica se denomina <strong>Principado de Asturias</strong>.',points:[
'<b>Art. 1.</b> Asturias se constituye en Comunidad Autónoma de acuerdo con la Constitución y el Estatuto, en ejercicio del derecho al autogobierno.',
'<b>Art. 2.</b> Su territorio comprende los concejos dentro de los límites de la provincia de Asturias. Su modificación remite al <b>artículo 56</b>.',
'<b>Art. 3.</b> Bandera: <b>Cruz de la Victoria amarilla sobre fondo azul</b>. Tiene escudo propio y establece su himno por ley del Principado.'
],trap:'No confundas el Estatuto (norma institucional básica de Asturias) con la Constitución, que lo ampara.',prompt:'¿Qué colores tiene la bandera y qué norma establece el himno?',answer:'Cruz de la Victoria amarilla sobre fondo azul; el himno se establece por ley del Principado.',cards:[
['¿Cuál es la norma institucional básica de Asturias?','El Estatuto de Autonomía. Asturias se constituye en Comunidad Autónoma de acuerdo con él y con la Constitución.','1'],
['¿Cómo se denomina la Comunidad Autónoma?','Principado de Asturias; el artículo 1 la identifica como comunidad histórica.','1'],
['¿Qué territorio comprende el Principado?','Los concejos dentro de los límites de la provincia de Asturias. La modificación del territorio remite al artículo 56.','2'],
['Bandera, escudo e himno: ¿qué dice el Estatuto?','Cruz de la Victoria amarilla sobre fondo azul; escudo propio; himno establecido por ley del Principado.','3']
]},
{id:'lengua-territorio',group:'preliminar',title:'Bable, sede y organización territorial',articles:['4','5','6'],pages:[37],lead:'<strong>Protección del bable</strong>, instituciones en <strong>Oviedo</strong> y organización en <strong>concejos y comarcas</strong>.',points:[
'<b>Art. 4.</b> Se promueven uso, difusión en medios y enseñanza del bable. Se respetan las variantes locales y la <b>voluntariedad del aprendizaje</b>. Una ley regula su protección, uso y promoción.',
'<b>Art. 5.</b> La sede institucional es <b>Oviedo</b>. Por ley pueden situarse algunos organismos, servicios o dependencias en otro lugar del territorio.',
'<b>Art. 6.</b> Los municipios reciben la denominación tradicional de <b>concejos</b>. Se reconoce personalidad jurídica a la <b>parroquia rural</b> y pueden crearse <b>áreas metropolitanas</b>.'
],trap:'El artículo 4 regula protección y promoción del bable; no declara su cooficialidad ni impone su aprendizaje.',prompt:'¿A qué entidad tradicional se reconoce personalidad jurídica?',answer:'A la parroquia rural.',cards:[
['¿Qué garantías acompañan a la enseñanza del bable?','Respeto a las variantes locales y voluntariedad en su aprendizaje.','4'],
['¿Dónde se sitúa la sede de las instituciones?','En Oviedo. Una ley del Principado puede situar algunos organismos, servicios o dependencias en otro lugar del territorio.','5'],
['¿Cómo se organiza territorialmente Asturias?','En municipios, denominados concejos, y comarcas. Se reconoce personalidad jurídica a la parroquia rural y pueden crearse áreas metropolitanas.','6'],
['¿El artículo 4 declara el bable cooficial?','No. Establece su protección y la promoción de su uso, difusión y enseñanza.','4']
]},
{id:'ciudadania',group:'preliminar',title:'Condición política y asturianía',articles:['7','8','9'],pages:[37,38],lead:'La <strong>condición política de asturiano</strong> y el reconocimiento de la <strong>asturianía</strong> tienen efectos distintos.',points:[
'<b>Art. 7.1.</b> Condición política: <b>ciudadanía española + vecindad administrativa</b> en un concejo de Asturias, conforme a las leyes generales del Estado.',
'<b>Art. 7.2.</b> Los españoles en el extranjero que tuvieron su <b>última vecindad administrativa en Asturias</b> y lo acreditan en el Consulado español gozan de los derechos políticos estatutarios. También sus descendientes <b>inscritos como españoles, si lo solicitan</b>, según la ley estatal.',
'<b>Art. 8.</b> Las comunidades asturianas fuera de Asturias pueden solicitar el reconocimiento de su asturianía: colaboración y participación en la vida <b>social y cultural</b>. Una ley del Principado regula su alcance. <b>No concede derechos políticos</b>. El Principado puede pedir al Estado los tratados o convenios internacionales que lo faciliten.',
'<b>Art. 9.</b> Derechos y deberes fundamentales: los de la Constitución. Las instituciones velan por <b>derechos; vida y trabajo; empleo y estabilidad; libertad e igualdad reales; participación</b>. La garantía de derechos del apartado 2.a se refiere a cuantos residen en el territorio. El apartado 2.e dice <b>todos los ciudadanos</b> al hablar de participación (detalle preguntado en el IAAP).'
],trap:'Ni nacer en Asturias es el criterio del artículo 7, ni el reconocimiento de asturianía del artículo 8 concede derechos políticos.',prompt:'Una comunidad asturiana en el extranjero obtiene el reconocimiento de asturianía. ¿Con ello obtiene derechos políticos?',answer:'No. El artículo 8 excluye expresamente ese efecto. Las condiciones del artículo 7 son distintas.',cards:[
['¿Qué dos requisitos definen la condición política de asturiano?','Ser ciudadano español y tener vecindad administrativa en un concejo de Asturias.','7'],
['¿Qué necesita un español residente en el extranjero para conservar los derechos políticos del artículo 7?','Haber tenido su última vecindad administrativa en Asturias y acreditarlo en el Consulado de España correspondiente.','7'],
['¿Qué se exige a los descendientes del artículo 7.2?','Estar inscritos como españoles y solicitar esos derechos, en la forma que determine la ley del Estado.','7'],
['¿La asturianía concede derechos políticos?','No. Reconoce el derecho a colaborar y compartir la vida social y cultural de Asturias.','8'],
['¿Cuáles son los cinco objetivos institucionales del artículo 9.2?','Derechos y deberes; mejora de vida y trabajo; empleo y estabilidad económica; libertad e igualdad efectivas; participación política, económica, cultural y social.','9']
]},
{id:'organos',group:'junta',title:'Tres órganos y una Junta que legisla y controla',articles:['22','23','24'],pages:[42,43],lead:'Los órganos institucionales son la <strong>Junta General</strong>, el <strong>Consejo de Gobierno</strong> y el <strong>Presidente</strong>.',points:[
'<b>Art. 23.</b> La Junta representa al pueblo asturiano, ejerce la potestad legislativa, aprueba los presupuestos y orienta y controla al Consejo de Gobierno. <b>La Junta es inviolable</b>.',
'<b>Elección y representación (24.1–3).</b> Elige al Presidente entre sus miembros; designa senadores del art. 69.5 CE garantizando la representación proporcional; ejerce iniciativa legislativa constitucional.',
'<b>Planificación y territorio (24.4–6).</b> Fija previsiones políticas, sociales y económicas para la planificación estatal; ejerce las facultades estatutarias sobre términos y denominaciones de concejos y organizaciones territoriales; regula la delegación de competencias administrativas a entidades territoriales.',
'<b>Acuerdos y finanzas (24.7–8).</b> Autoriza al Consejo a obligarse en convenios y acuerdos con otras comunidades y supervisa su ejecución; recibe cuenta de los restantes acuerdos. Establece tributos y autoriza el recurso al crédito.',
'<b>Control (24.9–12).</b> Aprueba el programa del Consejo y exige responsabilidad política; examina y aprueba la Cuenta General; interpone recursos de inconstitucionalidad y se persona ante el TC en los casos previstos; recibe información y emite parecer sobre tratados y convenios internacionales de particular interés.'
],trap:'La Junta elige al Presidente; el Rey lo nombra. El Presidente del Principado y el Presidente de la Junta son cargos distintos.',prompt:'¿Quién aprueba presupuestos, establece tributos y autoriza crédito?',answer:'La Junta General (arts. 23 y 24).',cards:[
['¿Cuáles son los tres órganos institucionales del artículo 22?','Junta General, Consejo de Gobierno y Presidente.','22'],
['¿Cuáles son las funciones centrales de la Junta?','Representar al pueblo, legislar, aprobar presupuestos, orientar y controlar al Consejo de Gobierno. Es inviolable.','23'],
['¿Quién elige al Presidente y designa los senadores autonómicos?','La Junta General. Elige al Presidente entre sus miembros y designa senadores asegurando representación proporcional.','24'],
['¿Quién establece tributos y autoriza el recurso al crédito?','La Junta General.','24'],
['¿Quién examina y aprueba la Cuenta General?','La Junta General, sin perjuicio de los controles de los artículos 35 ter y 55.','24']
]},
{id:'delegacion',group:'junta',title:'Delegación legislativa: las reglas del encargo',articles:['24 bis'],pages:[43],lead:'La Junta puede delegar en el Consejo de Gobierno la elaboración de <strong>decretos legislativos</strong>.',points:[
'<b>Forma.</b> Delegación <b>expresa</b>, sobre <b>materia concreta</b> y con <b>plazo</b>. Se agota al publicarse la norma. No cabe delegación implícita, indefinida ni subdelegación.',
'<b>Límites.</b> No se delegan la <b>Ley de Presupuestos</b> ni las normas que requieran <b>mayorías cualificadas</b>.',
'<b>Ley de bases → texto articulado.</b> Delimita objeto, alcance, principios y criterios. No puede permitir su propia modificación ni normas retroactivas.',
'<b>Ley ordinaria → texto refundido.</b> Determina el ámbito y si se limita a un texto único o permite regularizar, aclarar y armonizar los textos.',
'<b>Protección y control.</b> El Consejo puede oponerse a tramitar proposiciones o enmiendas contrarias a una delegación vigente; cabe proponer la derogación total o parcial de la ley de delegación. Además del control jurisdiccional, Reglamento y leyes de delegación pueden prever controles adicionales.'
],trap:'Decreto legislativo es la norma resultante de una delegación. No lo confundas con un decreto-ley.',prompt:'¿Qué ley se utiliza para refundir varios textos legales?',answer:'Una ley ordinaria. La ley de bases se utiliza para formar textos articulados.',cards:[
['¿Cómo se llaman las normas con legislación delegada del Consejo?','Decretos legislativos.','24 bis'],
['¿Qué dos materias no pueden delegarse?','La Ley de Presupuestos y las normas con rango de ley que requieran mayorías cualificadas.','24 bis'],
['¿Qué tres condiciones exige la delegación?','Expresa, para materia concreta y con plazo. Se agota con la publicación; no permite subdelegación.','24 bis'],
['Ley de bases y ley ordinaria: ¿para qué sirve cada una?','Bases → textos articulados. Ordinaria → refundir varios textos legales en uno.','24 bis'],
['¿Puede una ley de bases permitir retroactividad o su propia modificación?','No puede autorizar ninguna de las dos.','24 bis']
]},
{id:'elecciones',group:'junta',title:'Elecciones y disolución de la Junta',articles:['25'],pages:[43,44],lead:'<strong>4 años</strong> de legislatura, <strong>35–45 miembros</strong> como intervalo estatutario y elecciones el <strong>cuarto domingo de mayo</strong>.',points:[
'<b>Elección.</b> Sufragio universal, libre, igual, directo y secreto; representación proporcional. La ley electoral que fija número de miembros, inelegibilidad, incompatibilidad y procedimiento requiere <b>mayoría absoluta</b> para su aprobación y reforma.',
'<b>Calendario.</b> El Presidente convoca elecciones cada cuatro años, el cuarto domingo de mayo, con la salvedad de la coordinación del calendario por las Cortes Generales. El <b>Presidente cesante</b> convoca la Junta electa dentro de los <b>15 días siguientes a las elecciones</b>.',
'<b>Disolución anticipada.</b> La acuerda el Presidente, previa deliberación del Consejo y bajo su exclusiva responsabilidad, por <b>decreto que también convoca elecciones</b>.',
'<b>Cinco impedimentos.</b> Primer período de sesiones de la legislatura; menos de un año hasta su término; moción de censura en trámite; menos de un año desde la última disolución por este procedimiento; proceso electoral estatal convocado.',
'<b>Duración tras la disolución.</b> La nueva Cámara completa el tiempo restante de la legislatura originaria: <b>no empieza un mandato completo de cuatro años</b>.'
],trap:'El Estatuto fija un intervalo de 35 a 45 miembros. Si una pregunta pide el dato estatutario, responde ese intervalo.',prompt:'¿La nueva Cámara elegida tras una disolución anticipada inicia cuatro años completos?',answer:'No. Su mandato queda limitado por el término natural de la legislatura originaria.',cards:[
['¿Cuál es la duración ordinaria de la Junta y el intervalo estatutario de miembros?','Cuatro años y entre 35 y 45 miembros.','25'],
['¿Qué mayoría exige aprobar o reformar la ley electoral del artículo 25.2?','Mayoría absoluta de la Junta General.','25'],
['¿Cuándo se celebran ordinariamente las elecciones y quién las convoca?','El cuarto domingo de mayo cada cuatro años; las convoca el Presidente del Principado, con la salvedad de coordinación del calendario por las Cortes.','25'],
['¿Quién convoca a la Junta electa y en qué plazo?','El Presidente del Principado cesante, dentro de los 15 días siguientes a las elecciones.','25'],
['¿Qué cinco situaciones impiden la disolución discrecional?','Primer período de sesiones; menos de un año para terminar; censura en trámite; menos de un año desde la anterior disolución por este procedimiento; elecciones estatales convocadas.','25'],
['¿Cuánto dura el mandato tras la disolución anticipada?','Hasta el término natural de la legislatura originaria.','25']
]},
{id:'diputados',group:'junta',title:'Garantías y derechos de los diputados',articles:['26'],pages:[44],lead:'Distingue <strong>inviolabilidad por opiniones y votos</strong>, protección frente a la detención y tribunal competente.',points:[
'<b>Libertad del mandato.</b> No están vinculados por mandato imperativo.',
'<b>Inviolabilidad.</b> Por opiniones en actos parlamentarios y votos en el ejercicio del cargo, <b>incluso después de cesar</b>.',
'<b>Durante el mandato.</b> Por actos delictivos cometidos en Asturias no pueden ser detenidos ni retenidos, salvo <b>flagrante delito</b>. Inculpación, prisión, procesamiento y juicio corresponden al <b>TSJ de la Comunidad Autónoma</b>. Fuera de Asturias, responsabilidad penal ante la <b>Sala de lo Penal del Tribunal Supremo</b>, en los mismos términos.',
'<b>Herramientas de control.</b> Preguntas, interpelaciones, mociones e información de las autoridades autonómicas. Perciben retribuciones conforme a las modalidades del Reglamento.'
],trap:'La inviolabilidad no es una exención general de responsabilidad por cualquier conducta: protege las opiniones y votos descritos en el artículo.',prompt:'¿Qué protección sigue existiendo después de dejar el escaño?',answer:'La inviolabilidad por las opiniones en actos parlamentarios y los votos emitidos en el ejercicio del cargo.',cards:[
['¿Están los diputados vinculados por mandato imperativo?','No.','26'],
['¿Qué inviolabilidad permanece tras el cese?','La relativa a opiniones manifestadas en actos parlamentarios y votos emitidos en el ejercicio del cargo.','26'],
['¿Cuál es la excepción a la protección frente a la detención en el artículo 26?','El flagrante delito, en los términos territoriales y temporales del precepto.','26'],
['¿Qué tribunales conoce el artículo 26 para la responsabilidad penal?','Actos en Asturias: TSJ autonómico. Fuera: Sala de lo Penal del Tribunal Supremo.','26']
]},
{id:'funcionamiento',group:'junta',title:'Cómo funciona la Junta',articles:['27','28','29','30'],pages:[44,45],lead:'Dos períodos ordinarios: <strong>septiembre–diciembre</strong> y <strong>febrero–junio</strong>. El voto es <strong>personal y no delegable</strong>.',points:[
'<b>Sesión extraordinaria (27).</b> A petición del Consejo de Gobierno, la Diputación Permanente o <b>una cuarta parte</b> de los miembros. Termina al agotar el orden del día fijado. Los plenos son públicos, salvo excepciones reglamentarias.',
'<b>Asistencia y acuerdo (27).</b> Reunión reglamentaria y asistencia de la <b>mayoría de los miembros</b>. Regla de acuerdos: <b>mayoría de los presentes</b>, salvo mayorías más cualificadas.',
'<b>Autonomía y Mesa (28).</b> Aprueba su presupuesto y el estatuto de su personal. Su Reglamento y su reforma exigen <b>mayoría absoluta</b>. En la primera sesión elige Presidente de la Junta y Mesa: ninguno puede ser miembro ni Presidente del Consejo de Gobierno.',
'<b>Órganos internos (29).</b> Funciona en <b>Pleno y Comisiones</b> (permanentes; en su caso, especiales o de investigación). La <b>Diputación Permanente</b> actúa cuando la Junta no está reunida o ha expirado su mandato, conforme al Reglamento.',
'<b>Grupos (30).</b> Todos los diputados deben estar adscritos a un grupo. Presencia en Comisiones y Diputación Permanente <b>proporcional a su importancia numérica</b>.'
],trap:'No confundas la mayoría de miembros necesaria para asistir con la mayoría de presentes para acordar. Conserva la formulación del artículo 27.4.',prompt:'¿Quiénes pueden pedir una sesión extraordinaria?',answer:'Consejo de Gobierno, Diputación Permanente o una cuarta parte de los miembros de la Junta.',visual:'calendar',cards:[
['¿Cuáles son los dos períodos ordinarios de sesiones?','Septiembre–diciembre y febrero–junio.','27'],
['¿Quién puede solicitar sesión extraordinaria?','Consejo de Gobierno, Diputación Permanente o una cuarta parte de los miembros.','27'],
['¿Qué asistencia y mayoría exige como regla el artículo 27.4?','Asistencia de la mayoría de los miembros; acuerdos por mayoría de los presentes, salvo mayoría más cualificada.','27'],
['¿Puede delegarse el voto parlamentario?','No. Es personal y no delegable.','27'],
['¿Qué mayoría exige aprobar o reformar el Reglamento de la Junta?','Mayoría absoluta.','28'],
['¿Pueden los integrantes de la Mesa ser miembros del Consejo de Gobierno?','No; tampoco su Presidente. La Mesa y el Presidente de la Junta se eligen en la primera sesión.','28'],
['¿Cuándo existe Diputación Permanente?','Cuando la Junta no está reunida o ha expirado su mandato.','29'],
['¿Es opcional adscribirse a un grupo parlamentario?','No. Todo miembro debe adscribirse a uno. Los grupos tienen presencia proporcional en Comisiones y Diputación Permanente.','30']
]},
{id:'leyes',group:'junta',title:'De la iniciativa a la publicación',articles:['31'],pages:[45],lead:'La Junta aprueba; el <strong>Presidente promulga en nombre del Rey</strong> y dispone la publicación.',points:[
'<b>Iniciativa legislativa.</b> Miembros de la Junta y Consejo de Gobierno. Una ley regula la iniciativa de los <b>Ayuntamientos</b> y la <b>popular</b> para materias de competencia exclusiva autonómica.',
'<b>Leyes.</b> Publicación en el <b>BOPA dentro de los 15 días desde su aprobación</b> y en el <b>BOE</b>. La promulgación corresponde al Presidente en nombre del Rey.',
'<b>Reglamentos.</b> Se publican por orden del Presidente en el <b>BOPA dentro del mismo plazo</b>.'
],trap:'Los 15 días se cuentan desde la aprobación. El artículo vincula ese plazo a la publicación en el BOPA.',prompt:'¿Quién promulga las leyes asturianas y en nombre de quién?',answer:'El Presidente del Principado, en nombre del Rey.',cards:[
['¿Quién tiene iniciativa legislativa según el artículo 31?','Miembros de la Junta y Consejo de Gobierno. Una ley regula la iniciativa municipal y popular para competencias exclusivas.','31'],
['¿Quién promulga y publica las leyes del Principado?','El Presidente las promulga en nombre del Rey y dispone su publicación en BOPA y BOE.','31'],
['¿Qué plazo da el artículo 31 para publicar las leyes en el BOPA?','15 días desde su aprobación. Los reglamentos se publican en el BOPA dentro del mismo plazo.','31']
]},
{id:'presidente',group:'presidente',title:'Investidura y funciones del Presidente',articles:['32'],pages:[45],lead:'La Junta lo <strong>elige entre sus miembros</strong>; el Rey lo <strong>nombra</strong>. Primero mayoría absoluta; después, simple.',points:[
'<b>Elección.</b> Primera convocatoria: <b>mayoría absoluta de los miembros</b>. Posteriores: <b>mayoría simple</b>. Entre cada convocatoria deben mediar <b>al menos 48 horas</b>.',
'<b>Bloqueo.</b> Si nadie resulta elegido en <b>2 meses desde la constitución de la Junta</b>, esta se disuelve y se convocan nuevas elecciones. La nueva Junta termina su mandato cuando debía terminar la primera.',
'<b>Dirección.</b> Preside el Consejo de Gobierno, dirige su actividad, coordina la Administración y <b>designa y separa a los consejeros</b>.',
'<b>Representación y control.</b> Ostenta la <b>suprema representación del Principado</b> y la <b>ordinaria del Estado en Asturias</b>. Responde políticamente ante la Junta.',
'<b>Regulación.</b> Su estatuto personal, elección, cese y atribuciones se determinan por ley del Principado aprobada por <b>mayoría absoluta</b>.'
],trap:'El plazo de dos meses arranca en la constitución de la Junta, no en la primera votación de investidura.',prompt:'¿Desde qué momento se cuentan los dos meses del bloqueo de investidura?',answer:'Desde la constitución de la Junta General.',visual:'investiture',cards:[
['¿Quién elige al Presidente y quién lo nombra?','La Junta lo elige de entre sus miembros; el Rey lo nombra.','32'],
['¿Qué mayorías y separación temporal exige la investidura?','Absoluta en primera convocatoria; simple en las posteriores; al menos 48 horas entre convocatorias.','32'],
['¿Cuándo se disuelve la Junta por bloqueo de investidura?','Si transcurren dos meses desde su constitución sin candidato elegido.','32'],
['¿Qué dos representaciones ostenta el Presidente?','La suprema del Principado y la ordinaria del Estado en Asturias.','32'],
['¿Quién designa y separa a los consejeros?','El Presidente del Principado. Responde políticamente ante la Junta.','32']
]},
{id:'gobierno',group:'gobierno',title:'Consejo de Gobierno y responsabilidad solidaria',articles:['33','34'],pages:[46],lead:'El Consejo es el <strong>órgano colegiado</strong> que dirige la política autonómica y ejerce funciones ejecutivas, administrativas y reglamentarias.',points:[
'<b>Art. 33.</b> Ley aprobada por <b>mayoría absoluta</b> para atribuciones del Consejo y estatuto, nombramiento y cese de sus miembros. Otra ley regula publicación y publicidad de sus normas, disposiciones y actos. Será informado de tratados y convenios internacionales que puedan afectar a sus materias de específico interés.',
'<b>Art. 34.1.</b> Responde políticamente ante la Junta de forma <b>solidaria</b>, sin perjuicio de la responsabilidad directa de cada miembro por su gestión.',
'<b>Art. 34.2.</b> Una ley aprobada por el voto favorable de la <b>mayoría de los miembros de la Junta</b> regula esa responsabilidad y las relaciones entre Junta y Consejo.'
],trap:'La potestad reglamentaria corresponde al Consejo; la potestad legislativa a la Junta, con la delegación del artículo 24 bis.',prompt:'¿La responsabilidad solidaria elimina la directa de cada consejero?',answer:'No. Ambas se mantienen en los términos del artículo 34.',cards:[
['¿Qué funciones corresponden al Consejo de Gobierno?','Dirige la política autonómica; funciones ejecutiva y administrativa y potestad reglamentaria.','33'],
['¿Cómo responde políticamente el Consejo ante la Junta?','Solidariamente, sin perjuicio de la responsabilidad directa de cada miembro por su gestión.','34'],
['¿Qué mayoría exige la ley reguladora del Consejo del artículo 33.2?','Mayoría absoluta. La ley del artículo 34.2 exige el voto favorable de la mayoría de los miembros de la Junta.','33']
]},
{id:'control',group:'gobierno',title:'Confianza y censura: dos caminos distintos',articles:['35'],pages:[46],lead:'La <strong>confianza</strong> la plantea el Presidente. La <strong>censura</strong> la promueven diputados e incluye un candidato alternativo.',points:[
'<b>Cuestión de confianza.</b> Presidente, previa deliberación del Consejo; sobre programa o declaración de política general dentro de sus competencias. Se otorga por <b>mayoría simple</b>. No puede plantearse con una censura en trámite.',
'<b>Si se niega.</b> El Presidente dimite. El Presidente de la Junta convoca, en <b>máximo 15 días</b>, el pleno para elegir nuevo Presidente por el art. 32.1. <b>No se disuelve la Junta</b>.',
'<b>Moción de censura.</b> Propuesta por <b>al menos el 15 %</b> de los miembros; debe incluir candidato a Presidente; aprobación por <b>mayoría absoluta</b>.',
'<b>Tiempos de la censura.</b> No se vota hasta transcurrir <b>5 días desde la presentación</b>. Alternativas en los <b>2 primeros días</b>. Si fracasa, sus firmantes no pueden presentar otra hasta transcurrir <b>1 año</b>, dentro de la misma legislatura.',
'<b>Si se aprueba.</b> El Presidente dimite; el candidato de la moción se entiende investido y lo nombra el Rey. El Consejo cesante continúa en funciones hasta la toma de posesión del nuevo.'
],trap:'15 % son proponentes de censura; 15 días es el máximo para convocar el pleno tras negar la confianza. Son reglas diferentes.',prompt:'¿La pérdida de confianza provoca elecciones automáticamente?',answer:'No. Se convoca la elección de un nuevo Presidente sin disolver la Junta.',visual:'confidence',cards:[
['¿Quién plantea la confianza y qué mayoría la otorga?','El Presidente, previa deliberación del Consejo; mayoría simple.','35'],
['¿Qué pasa si la Junta niega la confianza?','Dimisión del Presidente y convocatoria del pleno por el Presidente de la Junta en máximo 15 días para elegir sucesor, sin disolución.','35'],
['¿Quién puede proponer censura, qué debe incluir y cómo se aprueba?','Al menos el 15 % de los miembros; candidato a Presidente; mayoría absoluta.','35'],
['¿Cuándo se puede votar la censura y presentar alternativas?','Votación tras transcurrir 5 días desde la presentación; alternativas en los 2 primeros días.','35'],
['Si fracasa una censura, ¿cuándo pueden sus firmantes presentar otra?','Cuando transcurra un año desde aquella, dentro de la misma legislatura.','35'],
['¿Qué ocurre si prospera la censura?','Dimite el Presidente; el candidato de la moción se entiende investido y el Rey lo nombra.','35'],
['¿Puede plantearse confianza con censura en trámite?','No. El Consejo cesante continúa en funciones hasta la toma de posesión del nuevo Consejo.','35']
]},
{id:'responsabilidad',group:'gobierno',title:'Responsabilidad penal y civil del Gobierno',articles:['35 bis'],pages:[46,47],lead:'Para el Presidente y los miembros del Consejo: <strong>dentro de Asturias → TSJ</strong>; <strong>fuera → Tribunal Supremo</strong>.',points:[
'<b>Responsabilidad penal.</b> Por actos en el Principado, ante su Tribunal Superior de Justicia; fuera, ante la Sala de lo Penal del Tribunal Supremo.',
'<b>Responsabilidad civil.</b> Por hechos ocasionados en el ejercicio del cargo, ante los mismos tribunales, respectivamente, según la formulación del artículo 35 bis.2.',
'<b>Tres planos.</b> Política: Junta General. Penal: tribunales. Civil por el ejercicio del cargo: tribunales. No mezcles el control parlamentario con el judicial.'
],trap:'El artículo 26 trata de diputados; el 35 bis, del Presidente y los miembros del Consejo de Gobierno.',prompt:'¿Ante quién responde políticamente el Gobierno y ante quién penalmente por actos en Asturias?',answer:'Políticamente, ante la Junta. Penalmente, ante el Tribunal Superior de Justicia del Principado.',cards:[
['¿Qué tribunal conoce la responsabilidad penal del Gobierno por actos en Asturias?','El Tribunal Superior de Justicia del Principado. Fuera del territorio, la Sala de lo Penal del Tribunal Supremo.','35 bis'],
['¿El artículo 35 bis se limita a responsabilidad penal?','No. También contempla la civil ocasionada en el ejercicio del cargo ante los mismos tribunales, respectivamente.','35 bis']
]},
{id:'auxiliares',group:'auxiliares',title:'Los órganos auxiliares del Principado',articles:['35 ter','35 quater'],pages:[47],lead:'El <strong>Título II bis</strong> regula la Sindicatura de Cuentas (35 ter) y el Consejo Consultivo (35 quater).',points:[
'<b>35 ter.1 · Sindicatura de Cuentas.</b> Una ley del Principado regula su composición y funciones.',
'<b>35 ter.2 · Dependencia y funciones.</b> Depende directamente de la <b>Junta General</b>. Ejerce por delegación de ella el examen y la comprobación de la Cuenta General del Principado.',
'<b>35 quater · Consejo Consultivo.</b> Es el superior órgano de consulta de la Comunidad Autónoma. Una ley del Principado regula su composición y competencias.'
],trap:'La Sindicatura examina y comprueba la Cuenta General por delegación de la Junta. La aprobación de la Cuenta General corresponde a la Junta (art. 24.10).',prompt:'¿Qué órgano auxiliar depende directamente de la Junta y cuál es el superior órgano de consulta?',answer:'La Sindicatura de Cuentas y el Consejo Consultivo, respectivamente.',cards:[
['¿Qué órgano crea el artículo 35 ter?','La Sindicatura de Cuentas del Principado de Asturias.','35 ter'],
['¿De quién depende directamente la Sindicatura de Cuentas?','De la Junta General del Principado.','35 ter'],
['¿Qué funciones ejerce la Sindicatura por delegación de la Junta?','El examen y la comprobación de la Cuenta General del Principado.','35 ter'],
['¿Qué norma regula la composición y las funciones de la Sindicatura?','Una ley del Principado.','35 ter'],
['¿Cuál es el superior órgano de consulta de la Comunidad Autónoma?','El Consejo Consultivo del Principado de Asturias, creado por el artículo 35 quater.','35 quater'],
['¿Qué norma regula la composición y las competencias del Consejo Consultivo?','Una ley del Principado.','35 quater']
]}
];

const questions = [
['preliminar','¿Qué norma es la institucional básica de Asturias?',['La Constitución','El Estatuto de Autonomía','El Reglamento de la Junta','La ley electoral'],1,'El artículo 1 atribuye esa condición al Estatuto, de acuerdo con la Constitución.','1'],
['preliminar','El territorio del Principado es…',['El de los concejos comprendidos en los límites de la provincia de Asturias','El de todos los municipios del norte de España','El que fije anualmente la Junta','Solo los concejos costeros'],0,'El artículo 2 lo vincula a los concejos dentro de los límites de la provincia; la modificación remite al artículo 56.','2'],
['preliminar','La bandera estatutaria lleva…',['Cruz azul sobre fondo amarillo','Cruz blanca sobre fondo rojo','Cruz de la Victoria amarilla sobre fondo azul','Escudo amarillo sobre fondo blanco'],2,'Esa es la descripción del artículo 3.1. El himno se establece por ley.','3'],
['preliminar','Respecto al aprendizaje del bable, el artículo 4 exige…',['Obligatoriedad en todos los casos','Supresión de variantes locales','Autorización estatal individual','Respeto a la voluntariedad'],3,'Se respetan las variantes locales y la voluntariedad del aprendizaje. El artículo no declara cooficialidad.','4'],
['preliminar','¿Cómo puede situarse un organismo del Principado fuera de Oviedo?',['Por cualquier orden municipal','Por ley del Principado','Solo reformando la Constitución','No puede hacerse'],1,'La sede institucional es Oviedo, con la posibilidad de situar organismos, servicios o dependencias en otro lugar por ley.','5'],
['preliminar','¿A qué entidad reconoce personalidad jurídica el artículo 6?',['A la parroquia rural','A cada barrio','A cada distrito electoral','A toda asociación vecinal'],0,'La parroquia rural es una forma tradicional de convivencia y asentamiento de la población asturiana.','6'],
['preliminar','La condición política de asturiano exige…',['Nacer en Asturias','Tener padres asturianos','Ciudadanía española y vecindad administrativa en un concejo asturiano','Residir cinco años en Oviedo'],2,'El artículo 7 usa ciudadanía española y vecindad administrativa, no lugar de nacimiento.','7'],
['preliminar','Para los descendientes del artículo 7.2, los derechos políticos…',['Son automáticos por ascendencia','Requieren inscripción como españoles y solicitud, según la ley estatal','Nacen del reconocimiento de asturianía','Se obtienen solo viviendo en Oviedo'],1,'El Estatuto exige solicitud e inscripción como españoles en la forma que determine la ley del Estado.','7'],
['preliminar','El reconocimiento de asturianía del artículo 8…',['Concede voto autonómico automáticamente','Concede nacionalidad española','Sustituye la acreditación consular','No implica concesión de derechos políticos'],3,'Su ámbito es la colaboración y participación en la vida social y cultural.','8'],
['preliminar','¿Cuál de estos objetivos figura en el artículo 9.2?',['Fomentar empleo y estabilidad económica','Prohibir toda iniciativa popular','Uniformar las variantes del bable','Atribuir derechos políticos a comunidades extranjeras'],0,'El empleo y la estabilidad económica forman parte de los cinco objetivos institucionales enumerados.','9'],
['junta','¿Qué conjunto contiene los tres órganos del artículo 22?',['Junta, TSJ y Presidente','Junta, Consejo de Gobierno y Presidente','Presidente, Consejo Consultivo y Sindicatura','Junta, Diputación Permanente y Mesa'],1,'La enumeración institucional es Junta General, Consejo de Gobierno y Presidente.','22'],
['junta','¿A quién corresponde establecer tributos y autorizar crédito?',['Al Rey','Al Consejo Consultivo','A la Junta General','Al Presidente de la Junta por sí solo'],2,'Lo atribuye a la Junta el artículo 24.8.','24'],
['junta','Las normas que contienen legislación delegada se denominan…',['Órdenes legislativas','Decretos-leyes','Leyes de bases','Decretos legislativos'],3,'Es la denominación expresa del artículo 24 bis.2.','24 bis'],
['junta','¿Qué materia no puede delegarse?',['La aprobación de la Ley de Presupuestos','Cualquier texto articulado','Toda refundición legal','Cualquier norma sin excepción'],0,'Tampoco pueden delegarse normas que requieran mayorías cualificadas.','24 bis'],
['junta','Para formar textos articulados, la delegación se otorga mediante…',['Decreto del Presidente','Ley de bases','Ley de presupuestos','Reglamento parlamentario'],1,'Ley de bases para textos articulados; ley ordinaria para textos refundidos.','24 bis'],
['junta','¿Cuál es el intervalo de miembros que fija el Estatuto?',['25–35','30–40','35–45','45–55'],2,'El artículo 25.2 deja a una ley fijar el número dentro del intervalo de 35 a 45.','25'],
['junta','Las elecciones ordinarias se celebran…',['El primer domingo de mayo cada cuatro años','El cuarto domingo de junio cada tres años','El último domingo de abril cada cuatro años','El cuarto domingo de mayo cada cuatro años'],3,'Esa es la regla del artículo 25.4, con la salvedad estatutaria de coordinación del calendario.','25'],
['junta','¿Quién convoca a la Junta electa dentro de los 15 días siguientes a las elecciones?',['El Presidente del Principado cesante','El Rey','El Presidente del Tribunal Supremo','La Diputación Permanente'],0,'No se debe confundir esta convocatoria con la elección del nuevo Presidente.','25'],
['junta','El Presidente puede disolver discrecionalmente la Cámara…',['Con una censura en trámite','En el primer período de sesiones','Cuando no concurra ninguno de los impedimentos del artículo 25.3','Siempre que lo autorice la Mesa'],2,'Se requiere deliberación del Consejo y no puede concurrir ninguna de las cinco prohibiciones estatutarias.','25'],
['junta','Tras una disolución anticipada del artículo 25, el mandato nuevo…',['Dura cuatro años completos','Termina cuando debía terminar la legislatura originaria','Dura dos años','Lo fija libremente el Rey'],1,'No se reinicia el reloj de la legislatura originaria.','25'],
['junta','La inviolabilidad por opiniones parlamentarias y votos…',['Termina al cesar','Solo opera durante el pleno','Cubre cualquier conducta privada','Permanece después de cesar'],3,'El artículo 26 la mantiene aún después del mandato, para los actos que especifica.','26'],
['junta','Los períodos ordinarios son…',['Septiembre–diciembre y febrero–junio','Septiembre–enero y marzo–julio','Octubre–diciembre y enero–junio','Todo el año sin interrupción'],0,'El artículo 27.1 fija dos períodos; los demás meses no forman parte de ellos.','27'],
['junta','¿Qué fracción de diputados puede pedir sesión extraordinaria?',['Un tercio','Una cuarta parte','Una décima parte','Dos tercios'],1,'También pueden pedirla el Consejo de Gobierno y la Diputación Permanente.','27'],
['junta','Según la regla del artículo 27.4, los acuerdos se adoptan por…',['Unanimidad de la Cámara','Mayoría absoluta siempre','Mayoría de los presentes, salvo mayorías más cualificadas','Mayoría de los grupos'],2,'Para deliberar y acordar se exige, además, asistencia de la mayoría de los miembros.','27'],
['junta','El Reglamento de la Junta y su reforma requieren…',['Mayoría simple','Tres quintos','Dos tercios','Mayoría absoluta'],3,'Así lo dispone el artículo 28.1.','28'],
['junta','¿Quién no puede integrar la Mesa de la Junta?',['Un miembro del Consejo de Gobierno','Un diputado de la oposición','Un diputado sin cargo ejecutivo','Un miembro de un grupo minoritario'],0,'La incompatibilidad alcanza a los miembros y al Presidente del Consejo de Gobierno.','28'],
['junta','Cuando expira el mandato de la Junta, existe…',['Una nueva Mesa elegida por el Rey','La Diputación Permanente','Un Consejo Consultivo provisional','Una comisión sin reglamento'],1,'Su elección, composición y funciones las regula el Reglamento.','29'],
['junta','La adscripción de los diputados a un grupo es…',['Voluntaria','Exclusiva de la Mesa','Obligatoria','Solo necesaria en sesiones extraordinarias'],2,'Todo miembro de la Cámara debe estar adscrito a un grupo.','30'],
['junta','¿Desde cuándo se cuentan los 15 días para publicar una ley en el BOPA?',['Desde su primera propuesta','Desde el nombramiento del Presidente','Desde la publicación en el BOE','Desde su aprobación'],3,'El Presidente la promulga en nombre del Rey y dispone su publicación.','31'],
['presidente','La primera votación para elegir Presidente exige…',['Mayoría absoluta de los miembros','Mayoría simple','Dos tercios','Tres quintos'],0,'En las posteriores basta mayoría simple.','32'],
['presidente','Entre convocatorias de investidura deben mediar…',['Exactamente 24 horas','Al menos 48 horas','Como máximo 48 horas','Cinco días siempre'],1,'48 horas es un mínimo, no un máximo.','32'],
['presidente','El plazo de dos meses sin Presidente elegido se cuenta desde…',['Las elecciones','La primera votación','La constitución de la Junta','La propuesta del Rey'],2,'Transcurrido ese plazo, se disuelve la Junta electa y se convocan nuevas elecciones.','32'],
['presidente','El Presidente ostenta…',['La representación ordinaria del Principado y suprema del Estado','Solo la representación de la Junta','Solo la jefatura de la Administración','La suprema del Principado y ordinaria del Estado en Asturias'],3,'Son dos representaciones distintas, expresamente establecidas por el artículo 32.2.','32'],
['gobierno','El Consejo responde políticamente ante la Junta…',['Solidariamente, sin excluir la responsabilidad directa de cada miembro','Solo individualmente','Solo ante el Rey','Sin responsabilidad de sus integrantes'],0,'La solidaridad del Consejo no elimina la responsabilidad directa por la gestión propia.','34'],
['gobierno','La cuestión de confianza se entiende otorgada por…',['Mayoría absoluta','Mayoría simple','Tres quintos','Dos tercios'],1,'La plantea el Presidente previa deliberación del Consejo.','35'],
['gobierno','La moción de censura exige para su propuesta…',['Una cuarta parte y ningún candidato','La mitad de los diputados','Al menos el 15 % de los miembros y un candidato','El acuerdo del Consejo de Gobierno'],2,'Para aprobarla se requiere mayoría absoluta. Es una censura con candidato alternativo.','35'],
['gobierno','¿Qué combinación de plazos de censura es correcta?',['Voto tras 2 días; alternativas en los 5 primeros','Voto tras 15 días; alternativas en los 2 primeros','Voto tras 48 horas; alternativas en 15 días','Voto tras 5 días; alternativas en los 2 primeros'],3,'Los dos plazos se cuentan desde la presentación de la moción.','35'],
['gobierno','Si se niega la confianza…',['Dimite el Presidente y se convoca el pleno para elegir sucesor en máximo 15 días, sin disolver la Junta','Se disuelve siempre la Junta','El Rey nombra libremente a un sucesor','Se mantienen cuatro años sin cambios'],0,'La convocatoria la realiza el Presidente de la Junta, según el artículo 35.3.','35'],
['gobierno','Si fracasa la censura, sus firmantes…',['Pueden repetirla al día siguiente','Deben esperar un año para presentar otra dentro de la misma legislatura','Deben esperar cinco días','Pierden el escaño'],1,'La limitación se aplica a los signatarios de la moción fallida.','35'],
['gobierno','Por actos del Gobierno cometidos en Asturias, la responsabilidad penal se exige ante…',['La Junta General','El Consejo Consultivo','El TSJ del Principado de Asturias','El Tribunal Constitucional'],2,'Fuera del territorio, ante la Sala de lo Penal del Tribunal Supremo.','35 bis'],
['junta','Según el artículo 23, ¿qué institución es inviolable?',['El Consejo de Gobierno','La Junta General del Principado','La Sindicatura de Cuentas','El Consejo Consultivo'],1,'El artículo 23 declara la inviolabilidad de la Junta General, que representa al pueblo asturiano y ejerce la potestad legislativa.','23'],
['gobierno','¿A qué órgano atribuye el artículo 33 las funciones ejecutiva y administrativa y el ejercicio de la potestad reglamentaria?',['Al Consejo de Gobierno','A la Junta General','A la Sindicatura de Cuentas','Al Consejo Consultivo'],0,'Esas funciones corresponden al Consejo de Gobierno, órgano colegiado que dirige la política autonómica.','33'],
['auxiliares','¿Cuáles son los órganos auxiliares que regula el Título II bis?',['Junta General y Consejo de Gobierno','Presidente y Tribunal Superior de Justicia','Sindicatura de Cuentas y Consejo Consultivo','Mesa de la Junta y Diputación Permanente'],2,'El artículo 35 ter crea la Sindicatura de Cuentas y el 35 quater crea el Consejo Consultivo.','35 ter'],
['auxiliares','¿De qué institución depende directamente la Sindicatura de Cuentas?',['Del Consejo de Gobierno','Del Consejo Consultivo','Del Tribunal Superior de Justicia','De la Junta General del Principado'],3,'El artículo 35 ter.2 establece esa dependencia directa.','35 ter'],
['auxiliares','¿Qué función ejerce la Sindicatura de Cuentas por delegación de la Junta General?',['El examen y comprobación de la Cuenta General del Principado','La aprobación de los presupuestos','La elección del Presidente del Principado','La promulgación de las leyes'],0,'La Sindicatura examina y comprueba la Cuenta General por delegación de la Junta. La aprobación corresponde a la Junta General conforme al artículo 24.10.','35 ter'],
['auxiliares','¿Qué norma regula la composición y las funciones de la Sindicatura de Cuentas?',['Un decreto estatal','Una ley del Principado','Un reglamento del Consejo Consultivo','Una orden de la Junta General'],1,'El artículo 35 ter.1 remite a una ley del Principado para regular composición y funciones.','35 ter'],
['auxiliares','¿Qué órgano se crea como superior órgano de consulta de la Comunidad Autónoma?',['La Sindicatura de Cuentas','La Diputación Permanente','El Consejo Consultivo','El Tribunal Superior de Justicia'],2,'El artículo 35 quater atribuye expresamente esa condición al Consejo Consultivo del Principado.','35 quater'],
['auxiliares','Según el artículo 35 quater, ¿qué norma regula la composición y las competencias del Consejo Consultivo?',['Una orden del Presidente','Un decreto de las Cortes Generales','El Reglamento del Congreso','Una ley del Principado'],3,'La regulación de la composición y las competencias del Consejo Consultivo corresponde a una ley del Principado.','35 quater']
];

const stories = [
{title:'La ley aterriza en Asturias',ref:'LO 7/1981 · 30 de diciembre',pegs:['7 · Ufo','30 · Meru','12 · Tina','19 · Tubo','81 · Chita'],scene:'🛸 → 🐕 → 🛁 → 🦧',text:'Un UFO aterriza sobre Asturias. MERU, tu perra blanca y negra, salta dentro de una TINA. De la tina sale un TUBO gigantesco y por él se desliza CHITA con el Estatuto bajo el brazo.',key:'Ufo = ley orgánica 7. Meru + tina = 30/12. Tubo + Chita = 19–81, el año 1981.',ask:'¿Número, año y fecha de la ley?',answer:'Ley Orgánica 7/1981, de 30 de diciembre.'},
{title:'Una ruta por el Título Preliminar',ref:'Arts. 1–9',pegs:['1 · Tea','2 · Noé','3 · Humo','4 · Oca','5 · Ola','6 · Oso','7 · Ufo','8 · Hacha','9 · Ave'],scene:'🔥 · ⛵ · 🌫 · 🪿 · 🌊 · 🐻 · 🛸 · 🪓 · 🐦',text:'Una TEA ilumina el Estatuto; NOÉ dibuja su territorio. El HUMO pinta una bandera azul y amarilla. Una OCA habla bable por voluntad propia. Una OLA lleva las instituciones a Oviedo. Un OSO ordena concejos, comarcas y parroquias. Un UFO pide DNI español y padrón. Un HACHA talla «asturianía cultural» en una urna cerrada. Un AVE reparte derechos, trabajo, empleo, igualdad y participación.',key:'1 identidad · 2 territorio · 3 símbolos · 4 bable · 5 sede · 6 organización · 7 condición política · 8 asturianía · 9 derechos y objetivos.',ask:'¿Qué artículos separan condición política y asturianía?',answer:'7 y 8. La asturianía del 8 no concede derechos políticos.'},
{title:'El niño de las tres sillas',ref:'Art. 22 · Órganos institucionales',pegs:['22 · Niño'],scene:'🧒 → 🏛 · 👤 · ⚙',text:'Un NIÑO se sienta a la vez en tres sillas gigantes. En la de la JUNTA escribe leyes y presupuestos; en la del PRESIDENTE lleva una corona prestada; en la del CONSEJO DE GOBIERNO mueve las palancas de la Administración.',key:'22 = Niño. Tres sillas = Junta General, Presidente y Consejo de Gobierno. La corona recuerda que el Rey nombra al Presidente; no convierte al Rey en órgano autonómico.',ask:'¿Qué tres órganos enumera el artículo 22?',answer:'Junta General, Consejo de Gobierno y Presidente.'},
{title:'La nuca con un encargo de un solo uso',ref:'Art. 24 bis · Delegación',pegs:['24 · Nuca'],scene:'📜 → ⏳ → 🏗',text:'En una NUCA con un espejo gemelo —«bis»— la Junta escribe un encargo enorme: «EXPRESO, MATERIA CONCRETA, PLAZO». El Consejo construye un texto sobre una BASE; al publicarlo, el encargo se desintegra. Una caja de presupuestos permanece cerrada con candado.',key:'La delegación se agota con la publicación. Ley de bases = articulado; ley ordinaria = refundido. Sin presupuestos, mayorías cualificadas ni subdelegación.',ask:'¿El Consejo puede volver a delegar ese encargo?',answer:'No. El artículo 24 bis prohíbe la subdelegación.'},
{title:'La Junta navega por el Nilo',ref:'Art. 25 · Composición y mandato',pegs:['25 · Nilo','35 · Mula','45 · Celo','4 · Oca'],scene:'🏜 → 🫏 → 🧻 → 🪿',text:'Entre las pirámides del NILO flota una Cámara. Una MULA marca su orilla mínima y una cinta de CELO gigante marca la máxima. Una OCA navega durante cuatro años y coloca una urna en el cuarto domingo de mayo.',key:'Nilo = art. 25. Mula–celo = intervalo 35–45 miembros. Oca = 4 años y cuarto domingo de mayo.',ask:'¿Qué intervalo y duración fija el Estatuto?',answer:'35–45 miembros; cuatro años de mandato ordinario.'},
{title:'Dos temporadas en el centro de la Tierra',ref:'Art. 27 · Sesiones',pegs:['27 · Nife','9 · Ave','12 · Tina','2 · Noé','6 · Oso','4 · Oca'],scene:'🌋 → 🐦🛁 / ⛵🐻',text:'En el NIFE, entre lava, se abre un parlamento con dos puentes. El primero va de un AVE a una TINA; el segundo, de NOÉ a un OSO. Una OCA divide la puerta extraordinaria en cuatro partes y abre una sola.',key:'9→12 = septiembre–diciembre. 2→6 = febrero–junio. Una de cuatro partes = 1/4 de los miembros puede pedir sesión extraordinaria; también Consejo o Diputación Permanente.',ask:'¿Cuáles son los dos períodos ordinarios?',answer:'Septiembre–diciembre y febrero–junio.'},
{title:'La moto imprime en una tela',ref:'Art. 31 · Publicación',pegs:['31 · Moto','15 · Tela'],scene:'🏍 → 🧵 → 📰',text:'Una MOTO lleva al Presidente con un sello del Rey. Al aprobarse la ley, despliega una TELA larguísima que se convierte en un BOPA y empieza una cuenta atrás de quince días. Al lado espera otro periódico con el rótulo BOE.',key:'Moto = 31. Tela = 15 días desde la aprobación para publicar en el BOPA. Promulgación por el Presidente en nombre del Rey; publicación también en BOE.',ask:'¿Desde qué hecho empieza a correr el plazo?',answer:'Desde la aprobación de la ley.'},
{title:'La mina de la investidura',ref:'Art. 32 · 48 horas y 2 meses',pegs:['32 · Mina','48 · Coche','2 · Noé'],scene:'⛏ → 🚗 → ⛵',text:'En una MINA hay una puerta que exige «ABSOLUTA». Si no se abre, un COCHE se queda bloqueado 48 horas antes de llegar a otra puerta que dice «SIMPLE». NOÉ pone dos lunas de calendario sobre el acta de constitución de la Junta; si al cumplirse dos meses nadie sale elegido, desmonta la Cámara.',key:'Mina = 32. Coche = mínimo 48 horas entre convocatorias. Noé = 2 meses desde la constitución. Absoluta primero; simple después.',ask:'¿Desde la primera votación o desde la constitución?',answer:'Desde la constitución de la Junta. El plazo es de dos meses.'},
{title:'La mula de la censura',ref:'Art. 35 · 15 % · 5 días · 2 días · 1 año',pegs:['35 · Mula','15 · Tela','5 · Ola','2 · Noé','1 · Tea'],scene:'🫏 → 🧵 → 🌊 → ⛵ → 🔥',text:'Una MULA trae un candidato sobre una TELA que pone «15 % de firmas». Una OLA bloquea la urna durante cinco días. En los dos primeros, NOÉ trae candidatos alternativos. Si la censura fracasa, una TEA cierra durante un año la puerta de sus firmantes.',key:'15 % propone + candidato; mayoría absoluta aprueba. Espera 5 días; alternativas los 2 primeros; si falla, firmantes esperan 1 año dentro de la misma legislatura.',ask:'¿Qué mayoría aprueba la censura y qué mayoría otorga confianza?',answer:'Censura: absoluta. Confianza: simple.'},
{title:'La tela del relevo sin elecciones',ref:'Art. 35.3 · Confianza denegada',pegs:['15 · Tela'],scene:'👤 → 🧵 → 🏛',text:'El Presidente pierde un puente que se llama CONFIANZA y baja del cargo. El Presidente de la Junta tiende una TELA de quince días para convocar el pleno que elegirá al sucesor. La Cámara permanece atornillada al suelo y una urna electoral sigue guardada.',key:'Dimisión + convocatoria del pleno en máximo 15 días. Convoca el Presidente de la Junta. La pérdida de confianza no disuelve la Junta.',ask:'¿Quién convoca y cuál es el máximo?',answer:'El Presidente de la Junta, en un plazo máximo de quince días.'},
{title:'La mula de las cuentas y la consulta',ref:'Arts. 35 ter y 35 quater · Órganos auxiliares',pegs:['35 · Mula','ter · tercera puerta','quater · cuarta puerta'],scene:'🫏 → 📒🏛 → 💬',text:'Una MULA llega al edificio de la Junta. En la tercera puerta (TER), entrega un libro de cuentas a la Sindicatura para que lo examine y compruebe por encargo de la Junta. En la cuarta puerta (QUATER), un gran bocadillo de consulta identifica al Consejo Consultivo.',key:'35 ter = Sindicatura de Cuentas, dependencia directa y delegación de la Junta para examinar y comprobar la Cuenta General. 35 quater = Consejo Consultivo, superior órgano de consulta.',ask:'¿Cuál examina las cuentas y cuál ejerce la función consultiva?',answer:'La Sindicatura de Cuentas examina y comprueba la Cuenta General. El Consejo Consultivo es el superior órgano de consulta.'}
];

const officialExams = [
  {
    "id": "16",
    "name": "Bombero/a conductor/a · SEPA",
    "date": "Conv. BOPA 12/02/2020 · 3.er ejercicio teórico · plantilla 18/01/2022",
    "year": 2022,
    "kind": "bomberos",
    "url": "https://iaap.asturias.es/documents/150386/2707117/Bombero+Conductor%2C+tercer+ejercicio+.pdf/b20c0bed-cc2d-eddf-8a68-3076abd2c40a?t=1708503317752",
    "keyUrl": "https://iaap.asturias.es/documents/150386/2707117/Bombero+Conductor%2C+tercer+ejercicio+.pdf/b20c0bed-cc2d-eddf-8a68-3076abd2c40a?t=1708503317752",
    "keyPage": 19,
    "questions": [
      {
        "number": 1,
        "page": 3,
        "article": "35",
        "letter": "D",
        "prompt": "¿Qué espera mínima separa la presentación de una moción de censura de su votación?",
        "answer": "Cinco días, contados desde que se presenta la moción (art. 35.2).",
        "options": [
          "Un día",
          "Dos días",
          "Tres días",
          "Cinco días"
        ]
      },
      {
        "number": 19,
        "page": 6,
        "article": "25",
        "letter": "D",
        "prompt": "¿En qué domingo y mes se celebran las elecciones ordinarias de la Junta, cada cuatro años?",
        "answer": "El cuarto domingo de mayo, con la salvedad de coordinación del calendario electoral (art. 25.4).",
        "options": [
          "Primer domingo de mayo, cada cuatro años",
          "Segundo domingo de mayo, cada cuatro años",
          "Tercer domingo de mayo, cada cuatro años",
          "Cuarto domingo de mayo, cada cuatro años"
        ]
      }
    ]
  },
  {
    "id": "18",
    "name": "Bomberos/as conductores/as · Asturias",
    "date": "22/04/2014 · 3.ª prueba · turno libre",
    "year": 2014,
    "kind": "bomberos",
    "url": "https://iaap.asturias.es/documents/150386/1374495/Tercer+ejercicio+%28Test%29.pdf/4693fb6e-641c-c51d-8eca-54c77bd89914?t=1641215704032",
    "keyUrl": "https://iaap.asturias.es/documents/150386/1374495/Tercer+ejercicio+%28Test%29.pdf/4693fb6e-641c-c51d-8eca-54c77bd89914?t=1641215704032",
    "keyPage": 22,
    "questions": [
      {
        "number": 30,
        "page": 7,
        "article": "25",
        "letter": "B",
        "prompt": "Identifica cuánto dura el mandato de la Junta y cómo es el sufragio.",
        "answer": "Cuatro años; sufragio universal, libre, igual, directo y secreto, con representación proporcional (art. 25.1).",
        "options": [
          "Cuatro años, sufragio universal, libre, igual, directo y público, representación proporcional",
          "Cuatro años, sufragio universal, libre, igual, directo y secreto, representación proporcional",
          "Cuatro años, sufragio universal, libre, igual, directo y público, representación de mayoría",
          "Cuatro años, sufragio universal, libre, igual, directo y secreto, representación de mayoría"
        ],
        "quizExplanation": "Cuatro años; sufragio universal, libre, igual, directo y secreto, con representación proporcional (art. 25.1). La representación es proporcional y el sufragio es secreto: esos dos matices permiten descartar las otras tres opciones."
      },
      {
        "number": 41,
        "page": 9,
        "article": "estructura",
        "letter": "B",
        "prompt": "¿Qué materia queda fuera del Título Preliminar: organización territorial, símbolos, áreas metropolitanas u organización del autogobierno?",
        "answer": "La organización institucional del autogobierno se desarrolla en el Título II. El Preliminar incluye los arts. 1–9.",
        "options": [
          "Organización territorial del Principado",
          "Organización de las instituciones de autogobierno",
          "Posibilidad de crear áreas metropolitanas",
          "Bandera del Principado"
        ],
        "quizPrompt": "¿Cuál de estas materias queda fuera del Título Preliminar del Estatuto?",
        "quizExplanation": "La organización institucional del autogobierno se desarrolla en el Título II. El Preliminar incluye los arts. 1–9. La bandera figura en el artículo 3 y el artículo 6 contempla el territorio y las áreas metropolitanas."
      }
    ]
  },
  {
    "id": "34",
    "name": "Auxiliar administrativo/a · Bomberos de Asturias",
    "date": "30/01/2016 · 1.ª prueba · turno libre",
    "year": 2016,
    "kind": "bomberos",
    "url": "https://iaap.asturias.es/documents/150386/1374624/1%C2%BA+Aux+Adm+Bomberos.pdf/fdf2bc41-6ec7-a976-869d-a40e23c5abfb?t=1641214519711",
    "keyUrl": "https://iaap.asturias.es/documents/150386/1374624/1%C2%BA+Aux+Adm+Bomberos.pdf/fdf2bc41-6ec7-a976-869d-a40e23c5abfb?t=1641214519711",
    "keyPage": 23,
    "questions": [
      {
        "number": 18,
        "page": 7,
        "article": "estructura",
        "letter": "D",
        "prompt": "¿Qué materias recoge el Título Preliminar del Estatuto?",
        "answer": "Identidad, territorio, símbolos, lengua, sede, organización territorial, condición política, asturianía y derechos y objetivos institucionales.",
        "options": [
          "Distribuye las competencias autonómicas entre exclusivas, de desarrollo y de ejecución",
          "Establece cómo se reforma el Estatuto",
          "Regula los órganos institucionales propios",
          "Recoge denominación, territorio, sede, organización territorial, condición política, bandera y derechos y deberes fundamentales constitucionales"
        ],
        "quizExplanation": "Identidad, territorio, símbolos, lengua, sede, organización territorial, condición política, asturianía y derechos y objetivos institucionales. Las competencias corresponden al Título I; la regulación de los órganos institucionales, al II; y la reforma, al VI."
      },
      {
        "number": 20,
        "page": 8,
        "article": "31",
        "letter": "D",
        "prompt": "¿Quiénes pueden ejercer la iniciativa legislativa ante la Junta General?",
        "answer": "Los miembros de la Junta y el Consejo de Gobierno. Por ley del Principado se regulan la iniciativa municipal y la popular en materias de competencia exclusiva autonómica (art. 31.1).",
        "options": [
          "El Estatuto fija la Junta en 45 diputados",
          "La iniciativa legislativa se reserva únicamente a Junta y Consejo de Gobierno",
          "Las elecciones a la Junta tienen circunscripción única",
          "Pueden ejercer iniciativa legislativa los miembros de la Junta, el Consejo, los Ayuntamientos y ciudadanos, según la legislación aplicable"
        ],
        "quizPrompt": "Señala la afirmación correcta sobre la Junta General del Principado de Asturias.",
        "quizExplanation": "Los miembros de la Junta y el Consejo de Gobierno. Por ley del Principado se regulan la iniciativa municipal y la popular en materias de competencia exclusiva autonómica (art. 31.1). El artículo 25.2 permite fijar por ley entre 35 y 45 miembros; la iniciativa popular y municipal impide reducirla exclusivamente a Junta y Consejo."
      },
      {
        "number": 21,
        "page": 8,
        "article": "32",
        "letter": "C",
        "prompt": "¿En quién recae la representación ordinaria del Estado en Asturias?",
        "answer": "En el Presidente del Principado (art. 32.2).",
        "options": [
          "Delegado del Gobierno",
          "Presidente de la Asamblea Legislativa",
          "Presidente del Principado",
          "Miembro del Gobierno de España designado por su Presidente"
        ]
      }
    ]
  },
  {
    "id": "107",
    "name": "Auxiliar de bombero/a · Asturias",
    "date": "15/11/2008 · 2.º ejercicio · 67 plazas",
    "year": 2008,
    "kind": "bomberos",
    "url": "https://iaap.asturias.es/documents/150386/1374689/Auxiliar+de+Bomberos+SEGUNDO+EJERCICIO.pdf/91a7657d-77d0-e587-1d0f-feed58e6018b?t=1641214967047",
    "keyUrl": "https://iaap.asturias.es/documents/150386/1374689/Auxiliar+de+Bomberos+SEGUNDO+EJERCICIO.pdf/91a7657d-77d0-e587-1d0f-feed58e6018b?t=1641214967047",
    "keyPage": 12,
    "questions": [
      {
        "number": 32,
        "page": 7,
        "article": "estructura",
        "letter": "A",
        "prompt": "¿Qué clase de ley, número y fecha corresponden a la aprobación del Estatuto asturiano?",
        "answer": "Ley Orgánica 7/1981, de 30 de diciembre.",
        "options": [
          "Ley Orgánica 7/1981, de 30 de diciembre",
          "Ley ordinaria 7/1981, de 30 de diciembre",
          "Ley Orgánica 1/1987, de 30 de diciembre",
          "Ley ordinaria 1/1987, de 30 de diciembre"
        ]
      },
      {
        "number": 33,
        "page": 7,
        "article": "estructura",
        "letter": "C",
        "prompt": "¿En qué título estatutario se regulan los órganos institucionales?",
        "answer": "Título II (arts. 22–35 bis). El II bis recoge los órganos auxiliares.",
        "options": [
          "Título Preliminar",
          "Título I",
          "Título II",
          "Título II bis"
        ]
      },
      {
        "number": 34,
        "page": 7,
        "article": "32",
        "letter": "A",
        "prompt": "¿Quién elige al Presidente del Principado y quién formaliza su nombramiento?",
        "answer": "La Junta General lo elige entre sus integrantes; lo nombra el Rey (art. 32.1).",
        "options": [
          "La Junta General lo elige entre sus diputados y lo nombra el Rey",
          "El Consejo de Gobierno lo elige entre sus miembros y lo nombra el Rey",
          "La Junta General lo elige entre sus diputados y lo nombra el Presidente del Gobierno",
          "El Consejo de Gobierno lo elige entre sus miembros y lo nombra el Presidente del Gobierno"
        ]
      }
    ]
  },
  {
    "id": "108",
    "name": "Auxiliar de bombero/a · Asturias",
    "date": "Conv. BOPA 28/07/2009 · 3.er ejercicio · 78 plazas",
    "year": 2009,
    "kind": "bomberos",
    "url": "https://iaap.asturias.es/documents/150386/1374689/Tercer+Ejer+Aux+Bomberos.pdf/b8d8e2e1-5c4f-2b7a-8208-5649b42d9e00?t=1641214967162",
    "keyUrl": "https://iaap.asturias.es/documents/150386/1374689/Tercer+Ejer+Aux+Bomberos.pdf/b8d8e2e1-5c4f-2b7a-8208-5649b42d9e00?t=1641214967162",
    "keyPage": 15,
    "questions": [
      {
        "number": 19,
        "page": 5,
        "article": "35 bis",
        "letter": "B",
        "prompt": "¿Ante qué tribunal se exige la responsabilidad penal de un consejero por hechos cometidos en Asturias?",
        "answer": "Tribunal Superior de Justicia de Asturias (art. 35 bis.1).",
        "options": [
          "Sala de lo Penal del Tribunal Supremo",
          "Tribunal Superior de Justicia de Asturias",
          "Audiencia Provincial",
          "Ninguna de las anteriores"
        ]
      },
      {
        "number": 21,
        "page": 5,
        "article": "25",
        "letter": "B",
        "prompt": "¿Puede acordar el Presidente una disolución anticipada discrecional mientras hay convocadas elecciones estatales?",
        "answer": "No. La convocatoria de un proceso electoral estatal es uno de los impedimentos del art. 25.3.",
        "options": [
          "Está obligado a disolver la Junta",
          "No puede disolver anticipadamente la Junta por ese procedimiento",
          "Solo puede disolverla en los supuestos previstos por la ley",
          "Ninguna de las anteriores"
        ],
        "quizPrompt": "Cuando está convocado un proceso electoral estatal, ¿qué ocurre con la facultad presidencial de disolución anticipada de la Junta?",
        "quizExplanation": "No. La convocatoria de un proceso electoral estatal es uno de los impedimentos del art. 25.3. Se trata de la disolución discrecional del artículo 25.3. La disolución por bloqueo de investidura está regulada en el artículo 32.1."
      },
      {
        "number": 63,
        "page": 13,
        "article": "25",
        "letter": "C",
        "prompt": "¿Mediante qué instrumento acuerda el Presidente la disolución anticipada de la Cámara?",
        "answer": "Decreto del Presidente, previa deliberación del Consejo de Gobierno y bajo su responsabilidad (art. 25.3).",
        "reserve": true,
        "options": [
          "Por mayoría simple de todos los miembros de la Junta",
          "Por mayoría absoluta de todos los miembros de la Junta",
          "Por decreto del Presidente",
          "Ninguna de las anteriores"
        ]
      }
    ]
  },
  {
    "id": "9",
    "name": "Analista de laboratorio · grupo C",
    "date": "Conv. BOPA 30/07/2025 · 1.ª prueba · plantilla 05/05/2026",
    "year": 2026,
    "kind": "otros",
    "url": "https://iaap.asturias.es/documents/150386/4280745/PrimeraPruebaTL_Analista_OEP22_23.pdf/234fc2bf-f043-3cee-1395-93bccd1299bd?t=1784632921918",
    "keyUrl": "https://iaap.asturias.es/documents/150386/4280745/PrimeraPruebaTL_Analista_OEP22_23.pdf/234fc2bf-f043-3cee-1395-93bccd1299bd?t=1784632921918",
    "keyPage": 13,
    "questions": [
      {
        "number": 2,
        "page": 2,
        "article": "7",
        "letter": "D",
        "prompt": "¿Qué requisitos generales determinan la condición política de asturiano?",
        "answer": "Ciudadanía española y vecindad administrativa en un concejo de Asturias conforme a las leyes estatales (art. 7.1).",
        "options": [
          "Nacidos en Asturias con vecindad administrativa en un concejo, conforme a las leyes del Principado",
          "Nacidos en Asturias residentes en el extranjero con última vecindad administrativa en Asturias",
          "Nacidos en Asturias con vecindad administrativa en cualquier comunidad autónoma conforme a la ley estatal",
          "Ciudadanos españoles con vecindad administrativa en un concejo asturiano conforme a las leyes generales del Estado"
        ],
        "quizExplanation": "Ciudadanía española y vecindad administrativa en un concejo de Asturias conforme a las leyes estatales (art. 7.1). El dato decisivo es la ciudadanía española y la vecindad administrativa, no el lugar de nacimiento. El apartado 7.2 regula el supuesto especial de residencia en el extranjero."
      },
      {
        "number": 3,
        "page": 2,
        "article": "35 ter",
        "letter": "B",
        "prompt": "¿De qué institución depende la Sindicatura de Cuentas de forma directa?",
        "answer": "De la Junta General del Principado (art. 35 ter.2).",
        "options": [
          "Presidente del Principado",
          "Junta General del Principado",
          "Consejo de Gobierno",
          "Consejero competente en materia presupuestaria"
        ]
      }
    ]
  },
  {
    "id": "26",
    "name": "Capataz · grupo C",
    "date": "Conv. BOPA 27/08/2025 · 1.ª prueba · plantilla 08/06/2026",
    "year": 2026,
    "kind": "otros",
    "url": "https://iaap.asturias.es/documents/150386/1348679/PrimeraPruebaCapataz_OEP2022.pdf/b96985ce-bb6a-4345-9057-eac5b18b2e0e?t=1790854577974",
    "keyUrl": "https://iaap.asturias.es/documents/150386/1348679/PrimeraPruebaCapataz_OEP2022.pdf/b96985ce-bb6a-4345-9057-eac5b18b2e0e?t=1790854577974",
    "keyPage": 14,
    "questions": [
      {
        "number": 3,
        "page": 2,
        "article": "35 ter",
        "letter": "C",
        "prompt": "¿Qué órgano está vinculado directamente a la Junta General?",
        "answer": "La Sindicatura de Cuentas (art. 35 ter.2).",
        "options": [
          "Consejo Económico y Social",
          "Consejo de Gobierno",
          "Sindicatura de Cuentas",
          "Consejo Consultivo del Principado"
        ]
      },
      {
        "number": 4,
        "page": 2,
        "article": "32",
        "letter": "B",
        "prompt": "¿Quién reúne las dos representaciones, la suprema del Principado y la ordinaria del Estado en Asturias?",
        "answer": "El Presidente del Principado (art. 32.2).",
        "options": [
          "Delegado del Gobierno",
          "Presidente del Principado",
          "Presidente de la Junta General",
          "Consejero competente por razón de la materia"
        ]
      },
      {
        "number": 60,
        "page": 13,
        "article": "27",
        "letter": "D",
        "prompt": "De Consejo de Gobierno, Diputación Permanente, una cuarta parte de los diputados y Presidente del Principado, ¿quién no figura entre quienes pueden pedir una sesión extraordinaria?",
        "answer": "El Presidente del Principado por sí solo (art. 27.2).",
        "reserve": true,
        "options": [
          "Consejo de Gobierno",
          "Diputación Permanente",
          "Una cuarta parte de los miembros de la Junta",
          "Presidente del Principado"
        ],
        "quizPrompt": "¿Quién NO puede pedir por sí mismo una sesión extraordinaria de la Junta?",
        "quizExplanation": "El Presidente del Principado por sí solo (art. 27.2). La fracción que exige el apartado 2 es una cuarta parte; también pueden solicitarla el Consejo de Gobierno y la Diputación Permanente."
      }
    ]
  },
  {
    "id": "89",
    "name": "Cocinero/a ayudante · grupo D",
    "date": "Conv. BOPA 30/07/2025 · 1.ª prueba · plantilla 11/05/2026",
    "year": 2026,
    "kind": "otros",
    "url": "https://iaap.asturias.es/documents/150386/4385688/CocineroAyte_1%C2%BAejercicio%2BPlantilla.pdf/2e54bba6-85d3-e6fe-86e7-a9226debdf89?t=1791459849076",
    "keyUrl": "https://iaap.asturias.es/documents/150386/4385688/CocineroAyte_1%C2%BAejercicio%2BPlantilla.pdf/2e54bba6-85d3-e6fe-86e7-a9226debdf89?t=1791459849076",
    "keyPage": 15,
    "questions": [
      {
        "number": 7,
        "page": 3,
        "article": "22",
        "letter": "B",
        "prompt": "Enumera los tres órganos institucionales del Principado.",
        "answer": "Junta General, Consejo de Gobierno y Presidente (art. 22).",
        "options": [
          "Junta General, Consejo de Gobierno, Presidente y Sindicatura de Cuentas",
          "Junta General, Consejo de Gobierno y Presidente",
          "Junta General y Consejo de Gobierno",
          "Junta General, diputados y Consejo de Gobierno"
        ],
        "quizPrompt": "Según el artículo 22, ¿cuál es la enumeración de los órganos institucionales del Principado?"
      },
      {
        "number": 10,
        "page": 4,
        "article": "23",
        "letter": "B",
        "prompt": "¿Cuáles son las funciones fundamentales de la Junta General?",
        "answer": "Representa al pueblo asturiano, legisla, aprueba los presupuestos y orienta y controla al Consejo de Gobierno (art. 23).",
        "options": [
          "Representa al pueblo asturiano, ejerce la potestad judicial y aprueba presupuestos",
          "Representa al pueblo asturiano, legisla, aprueba presupuestos y orienta y controla al Consejo de Gobierno",
          "Representa al pueblo español, legisla y controla al Consejo de Gobierno",
          "Representa al pueblo asturiano, aprueba presupuestos y controla al Consejo de Ministros de España"
        ],
        "quizExplanation": "Representa al pueblo asturiano, legisla, aprueba los presupuestos y orienta y controla al Consejo de Gobierno (art. 23). La Junta representa al pueblo asturiano y controla al Consejo de Gobierno autonómico. Su potestad es legislativa."
      }
    ]
  },
  {
    "id": "93",
    "name": "Conductor/a · grupo D",
    "date": "Conv. BOPA 30/07/2025 · 1.ª prueba · plantilla 2026",
    "year": 2026,
    "kind": "otros",
    "url": "https://iaap.asturias.es/documents/150386/4408064/Conductor_1%C2%AA%2Bplantilla.pdf/bb97fd61-dd91-28ba-4922-2941b9bcd78a?t=1792740787511",
    "keyUrl": "https://iaap.asturias.es/documents/150386/4408064/Conductor_1%C2%AA%2Bplantilla.pdf/bb97fd61-dd91-28ba-4922-2941b9bcd78a?t=1792740787511",
    "keyPage": 17,
    "questions": [
      {
        "number": 3,
        "page": 2,
        "article": "32",
        "letter": "B",
        "prompt": "¿Qué plazo desde la constitución de la Cámara provoca su disolución si no se elige Presidente?",
        "answer": "Dos meses (art. 32.1).",
        "options": [
          "Un mes",
          "Dos meses",
          "Tres meses",
          "Seis meses"
        ]
      }
    ]
  },
  {
    "id": "104",
    "name": "Oficial/a de oficio · familia agraria",
    "date": "Conv. BOPA 23/07/2025 · 1.ª prueba · plantilla 15/06/2026",
    "year": 2026,
    "kind": "otros",
    "url": "https://iaap.asturias.es/documents/150386/4383991/OfOficio_OEP2022.pdf/7e3c4c8e-443e-a774-07de-da3f6747a614?t=1791375578100",
    "keyUrl": "https://iaap.asturias.es/documents/150386/4383991/OfOficio_OEP2022.pdf/7e3c4c8e-443e-a774-07de-da3f6747a614?t=1791375578100",
    "keyPage": 15,
    "questions": [
      {
        "number": 6,
        "page": 3,
        "article": "22",
        "letter": "D",
        "prompt": "Entre Junta, Consejo de Gobierno, Presidente y consejeros, ¿qué opción queda fuera de la enumeración institucional?",
        "answer": "Los consejeros individualmente considerados (art. 22).",
        "options": [
          "Junta General del Principado",
          "Consejo de Gobierno",
          "Presidente del Principado",
          "Los consejeros"
        ],
        "quizPrompt": "¿Cuál de las siguientes opciones NO es un órgano institucional del Principado?"
      },
      {
        "number": 13,
        "page": 4,
        "article": "25",
        "letter": "A",
        "prompt": "¿Qué mayoría exige aprobar o modificar la ley que establece el número de miembros de la Junta?",
        "answer": "Mayoría absoluta (art. 25.2).",
        "options": [
          "Mayoría absoluta",
          "Mayoría simple",
          "Dos tercios",
          "Tres quintos"
        ],
        "quizExplanation": "Mayoría absoluta (art. 25.2). La propia ley electoral, y su reforma, requieren mayoría absoluta de la Junta."
      },
      {
        "number": 29,
        "page": 8,
        "article": "9",
        "letter": "A",
        "prompt": "¿En qué norma se recogen los derechos y deberes fundamentales de los asturianos?",
        "answer": "En la Constitución (art. 9.1).",
        "options": [
          "La Constitución",
          "El Estatuto de Autonomía",
          "Una ley de bases",
          "Una ley del Principado de Asturias"
        ]
      }
    ]
  },
  {
    "id": "114",
    "name": "Operario/a de servicios · grupo E",
    "date": "Conv. BOPA 23/07/2025 · prueba única · plantilla 09/06/2026",
    "year": 2026,
    "kind": "otros",
    "url": "https://iaap.asturias.es/documents/150386/4312207/PruebaUnica_TL%2BPlantilla_OPServ.pdf/24ad9dc4-1db6-a6fb-b52b-add2ad72040e?t=1786967347763",
    "keyUrl": "https://iaap.asturias.es/documents/150386/4312207/PruebaUnica_TL%2BPlantilla_OPServ.pdf/24ad9dc4-1db6-a6fb-b52b-add2ad72040e?t=1786967347763",
    "keyPage": 13,
    "questions": [
      {
        "number": 46,
        "page": 10,
        "article": "1",
        "letter": "C",
        "prompt": "¿Con qué expresión caracteriza el art. 1 a la comunidad autónoma asturiana?",
        "answer": "Comunidad histórica (art. 1.2).",
        "options": [
          "Región histórica",
          "Provincia histórica",
          "Comunidad histórica"
        ]
      },
      {
        "number": 47,
        "page": 10,
        "article": "32",
        "letter": "B",
        "prompt": "¿Qué mayoría se necesita en la convocatoria inicial de una investidura?",
        "answer": "Mayoría absoluta de los miembros de la Junta (art. 32.1).",
        "options": [
          "Mayoría simple",
          "Mayoría absoluta",
          "Mayoría de tres quintos"
        ],
        "quizExplanation": "Mayoría absoluta de los miembros de la Junta (art. 32.1). En las convocatorias posteriores basta la mayoría simple, con al menos 48 horas entre convocatorias."
      }
    ]
  },
  {
    "id": "283",
    "name": "Cuerpo de Servicios Generales · C2",
    "date": "Conv. BOPA 14/07/2025 · 1.ª prueba · plantilla 2026",
    "year": 2026,
    "kind": "otros",
    "url": "https://iaap.asturias.es/documents/150386/4287148/1%C2%AA+Prueba+ServGenerales_OEP2022.pdf/977308b2-e8e2-46a2-8bac-cbfa3f1dbbd7?t=1785137079729",
    "keyUrl": "https://iaap.asturias.es/documents/150386/4287148/1%C2%AA+Prueba+ServGenerales_OEP2022.pdf/977308b2-e8e2-46a2-8bac-cbfa3f1dbbd7?t=1785137079729",
    "keyPage": 21,
    "questions": [
      {
        "number": 53,
        "page": 15,
        "article": "32",
        "letter": "A",
        "prompt": "¿Cuándo se disuelve la Junta electa por no conseguir investir Presidente?",
        "answer": "A los dos meses de su constitución sin candidato elegido (art. 32.1).",
        "options": [
          "Dos meses",
          "Tres meses",
          "Seis meses",
          "Un mes"
        ]
      },
      {
        "number": 54,
        "page": 16,
        "article": "25",
        "letter": "A",
        "prompt": "¿Qué intervalo mínimo debe haber transcurrido desde una anterior disolución discrecional para acordar otra por ese procedimiento?",
        "answer": "Un año (art. 25.3); deben cumplirse también las restantes condiciones.",
        "options": [
          "Una vez transcurrido un año desde la disolución anterior por ese procedimiento",
          "Bajo la responsabilidad exclusiva del Consejo de Gobierno",
          "Con un proceso electoral estatal convocado",
          "Cuando falte menos de un año para terminar la legislatura"
        ],
        "quizPrompt": "¿En cuál de estos supuestos puede acordar el Presidente una disolución anticipada de la Cámara, si se cumplen las demás condiciones?",
        "quizExplanation": "Un año (art. 25.3); deben cumplirse también las restantes condiciones. La decisión exige deliberación previa del Consejo y responsabilidad exclusiva del Presidente. Las elecciones estatales convocadas o quedar menos de un año de legislatura son impedimentos."
      }
    ]
  },
  {
    "id": "242",
    "name": "Cuerpo Administrativo · C1 · modelo A",
    "date": "Conv. BOPA 24/12/2024 · 1.ª prueba · plantilla 04/12/2025",
    "year": 2025,
    "kind": "otros",
    "url": "https://iaap.asturias.es/documents/150386/4280777/PrimeraPruebaTL_Advo_ModA_OEP22_23.pdf/16d0763d-595d-5b92-6316-3e8513c2353a?t=1784633069896",
    "keyUrl": "https://iaap.asturias.es/documents/150386/4280777/PrimeraPruebaTL_Advo_ModA_OEP22_23.pdf/16d0763d-595d-5b92-6316-3e8513c2353a?t=1784633069896",
    "keyPage": 31,
    "questions": [
      {
        "number": 64,
        "page": 21,
        "article": "25",
        "letter": "B",
        "prompt": "¿Cuándo debe el Presidente cesante convocar la Junta recién elegida?",
        "answer": "Dentro de los quince días posteriores a las elecciones (art. 25.5).",
        "options": [
          "En los treinta días posteriores a las elecciones",
          "En los quince días posteriores a las elecciones",
          "En los diez días posteriores a las elecciones",
          "En los cinco días posteriores a las elecciones"
        ]
      }
    ]
  },
  {
    "id": "49",
    "name": "Auxiliar de enfermería · grupo D",
    "date": "Conv. BOPA 23/12/2024 · prueba única · plantilla 07/11/2025",
    "year": 2025,
    "kind": "otros",
    "url": "https://iaap.asturias.es/documents/150386/4280714/PruebaUnicaTL_AuxEnf_OEP22_23.pdf/858c4876-bfca-64a7-1714-eaa4362ac9ad?t=1784632865448",
    "keyUrl": "https://iaap.asturias.es/documents/150386/4280714/PruebaUnicaTL_AuxEnf_OEP22_23.pdf/858c4876-bfca-64a7-1714-eaa4362ac9ad?t=1784632865448",
    "keyPage": 21,
    "questions": [
      {
        "number": 4,
        "page": 3,
        "article": "23",
        "letter": "B",
        "prompt": "¿Cuál de las instituciones autonómicas ejerce la potestad legislativa?",
        "answer": "La Junta General (art. 23).",
        "options": [
          "Consejo de Gobierno",
          "Junta General",
          "Presidente"
        ]
      },
      {
        "number": 5,
        "page": 3,
        "article": "5",
        "letter": "A",
        "prompt": "¿Dónde radican las instituciones y mediante qué norma pueden ubicarse determinados servicios en otro lugar de Asturias?",
        "answer": "En Oviedo; por ley del Principado pueden ubicarse organismos, servicios o dependencias en otro punto del territorio (art. 5).",
        "options": [
          "La ciudad de Oviedo, con posibilidad de ubicar organismos, servicios o dependencias en otro punto del territorio mediante ley del Principado",
          "La ciudad de Oviedo, con posibilidad de ubicar organismos, servicios o dependencias en otro lugar mediante ley estatal",
          "La villa de Oviedo, con posibilidad de ubicar organismos, servicios o dependencias en otro punto del territorio español mediante ley del Principado"
        ],
        "quizExplanation": "En Oviedo; por ley del Principado pueden ubicarse organismos, servicios o dependencias en otro punto del territorio (art. 5). El Estatuto habla de la ciudad de Oviedo y de otro lugar del territorio del Principado mediante ley autonómica."
      },
      {
        "number": 6,
        "page": 3,
        "article": "9",
        "letter": "A",
        "prompt": "¿Cuál de las opciones reproduce correctamente un objetivo del artículo 9.2: garantizar derechos de los residentes, favorecer el regreso de los asturianos o facilitar la participación de todos los asturianos?",
        "answer": "Garantizar el ejercicio de los derechos y deberes fundamentales de quienes residen en Asturias (art. 9.2.a). El apartado e) habla de «todos los ciudadanos»: el distractor cambia esa expresión por «todos los asturianos».",
        "options": [
          "Garantizar el ejercicio de los derechos y deberes fundamentales de cuantos residen en el territorio del Principado",
          "Promover el regreso de los asturianos que viven fuera de Asturias",
          "Facilitar la participación de todos los asturianos en la vida política, económica, cultural y social de Asturias"
        ],
        "quizPrompt": "¿Qué objetivo del artículo 9.2 se reproduce correctamente en estas alternativas?"
      },
      {
        "number": 7,
        "page": 4,
        "article": "22",
        "letter": "C",
        "prompt": "¿Es el Presidente de la Junta General uno de los tres órganos institucionales enumerados?",
        "answer": "No; la enumeración incluye a la Junta, el Consejo de Gobierno y el Presidente del Principado (art. 22).",
        "options": [
          "Junta General",
          "Presidente del Principado",
          "Presidente de la Junta General"
        ],
        "quizPrompt": "¿Cuál de los siguientes NO es un órgano institucional conforme al artículo 22?"
      },
      {
        "number": 8,
        "page": 4,
        "article": "27",
        "letter": "B",
        "prompt": "¿Qué meses delimitan los dos períodos de sesiones ordinarias de la Junta?",
        "answer": "Septiembre a diciembre y febrero a junio, por ese orden (art. 27.1).",
        "options": [
          "Septiembre a noviembre y febrero a mayo",
          "Septiembre a diciembre y febrero a junio",
          "Febrero a junio y septiembre a diciembre"
        ],
        "quizExplanation": "Septiembre a diciembre y febrero a junio, por ese orden (art. 27.1). La colocación de los dos períodos también importa: septiembre-diciembre es el primero y febrero-junio el segundo."
      },
      {
        "number": 9,
        "page": 4,
        "article": "32",
        "letter": "C",
        "prompt": "¿Quién elige al Presidente, de entre qué personas y quién lo nombra?",
        "answer": "Lo elige la Junta entre sus miembros; el nombramiento corresponde al Rey (art. 32.1).",
        "options": [
          "Lo elige el Consejo de Gobierno entre sus miembros y lo nombra el Rey",
          "Lo elige el Congreso de los Diputados entre sus miembros y lo nombra el Rey",
          "Lo elige la Junta General entre sus miembros y lo nombra el Rey"
        ]
      }
    ]
  },
  {
    "id": "63",
    "name": "Auxiliar educador/a · grupo D",
    "date": "Conv. BOPA 23/12/2024 · prueba única · plantilla 2025",
    "year": 2025,
    "kind": "otros",
    "url": "https://iaap.asturias.es/documents/150386/3892731/PRUEBA+%C3%9ANICA+LIBRE+AUXILIAR+EDUCADOR.pdf/d8b2cc9f-9728-0073-18d9-66964ba2bad6?t=1761660189746",
    "keyUrl": "https://iaap.asturias.es/documents/150386/3892731/Plantilla+respuestas_libre.pdf/ff3e93dd-217b-f7e8-1f0e-69b22ac2638e?t=1761660222386",
    "keyPage": 1,
    "questions": [
      {
        "number": 3,
        "page": 2,
        "article": "24 bis",
        "letter": "B",
        "prompt": "¿Qué denominación tienen las disposiciones con legislación delegada que aprueba el Consejo de Gobierno?",
        "answer": "Decretos legislativos (art. 24 bis.2).",
        "options": [
          "Proposiciones de ley",
          "Decretos legislativos",
          "Leyes de bases"
        ],
        "quizExplanation": "Decretos legislativos (art. 24 bis.2). La ley de bases sirve para otorgar delegación dirigida a elaborar un texto articulado. El resultado normativo recibe el nombre de decreto legislativo."
      },
      {
        "number": 4,
        "page": 2,
        "article": "9",
        "letter": "C",
        "prompt": "¿Cuál de los objetivos institucionales se refiere a la economía y al empleo?",
        "answer": "Adoptar medidas orientadas al fomento del empleo y la estabilidad económica (art. 9.2.c).",
        "options": [
          "Promover el ejercicio de los derechos y deberes fundamentales de los ciudadanos españoles",
          "Facilitar empleo a todos los ciudadanos",
          "Adoptar medidas orientadas a fomentar la estabilidad económica"
        ],
        "quizPrompt": "¿Cuál de estas finalidades atribuye expresamente el Estatuto a las instituciones de Asturias?"
      }
    ]
  },
  {
    "id": "253",
    "name": "Policía local · proceso unificado, 87 plazas",
    "date": "26/10/2024 · 1.er ejercicio · turno libre",
    "year": 2024,
    "kind": "otros",
    "url": "https://iaap.asturias.es/documents/150386/3523383/PoliciaLocal87.pdf/ce932d27-571c-d692-367e-c8448373bc98?t=1745317777448",
    "keyUrl": "https://iaap.asturias.es/documents/150386/3523383/PoliciaLocal87.pdf/ce932d27-571c-d692-367e-c8448373bc98?t=1745317777448",
    "keyPage": 21,
    "questions": [
      {
        "number": 2,
        "page": 2,
        "article": "32",
        "letter": "C",
        "prompt": "¿Qué autoridad nombra formalmente al Presidente del Principado tras su elección?",
        "answer": "El Rey (art. 32.1).",
        "options": [
          "Lo elige la Junta entre los líderes de los partidos con representación parlamentaria",
          "Puede cesarlo el Gobierno de la Nación a petición de tres quintos de la Junta",
          "Lo nombra el Rey",
          "Lo nombra la Junta General de entre sus miembros"
        ],
        "quizPrompt": "¿Cuál de las afirmaciones sobre el Presidente del Principado se ajusta al artículo 32?"
      }
    ]
  },
  {
    "id": "24",
    "name": "Capataz · bolsa de trabajo",
    "date": "Conv. BOPA 05/07/2023 · parte teórica · plantilla 27/10/2023",
    "year": 2023,
    "kind": "otros",
    "url": "https://iaap.asturias.es/documents/150386/1348679/Capataz2022.pdf/dd6a7bba-0a13-589b-2462-542483560b38?t=1707901537329",
    "keyUrl": "https://iaap.asturias.es/documents/150386/1348679/Capataz2022.pdf/dd6a7bba-0a13-589b-2462-542483560b38?t=1707901537329",
    "keyPage": 27,
    "questions": [
      {
        "number": 3,
        "page": 3,
        "article": "22",
        "letter": "D",
        "prompt": "Identifica el conjunto completo de órganos institucionales, sin añadir órganos judiciales.",
        "answer": "Junta General, Consejo de Gobierno y Presidente (art. 22).",
        "options": [
          "Junta General y Consejo de Gobierno",
          "Junta General, Consejo de Gobierno y Tribunal Superior de Justicia",
          "Junta General, Consejo de Gobierno, Presidente y Tribunal Superior de Justicia",
          "Junta General, Consejo de Gobierno y Presidente"
        ],
        "quizPrompt": "¿Cuáles son los órganos institucionales que enumera el Estatuto?"
      },
      {
        "number": 4,
        "page": 3,
        "article": "24",
        "letter": "C",
        "prompt": "¿Puede la Junta elegir Presidente a alguien que no sea diputado de la Cámara?",
        "answer": "La Junta elige al Presidente de entre sus miembros (arts. 24.1 y 32.1).",
        "options": [
          "Designar a los componentes del Consejo de Gobierno",
          "Elegir Presidente sin exigirle la condición de diputado",
          "Elegir Presidente entre los diputados de la Junta",
          "Interponer recursos de amparo, pero no de inconstitucionalidad, ante el Tribunal Constitucional"
        ],
        "quizPrompt": "Según el Estatuto, ¿cuál de las siguientes actuaciones compete a la Junta General?",
        "quizExplanation": "La Junta elige al Presidente de entre sus miembros (arts. 24.1 y 32.1). Designar y separar a los consejeros corresponde al Presidente (art. 32.2); la Junta sí puede plantear recursos de inconstitucionalidad (art. 24.11)."
      }
    ]
  },
  {
    "id": "134",
    "name": "Ordenanza · grupo E",
    "date": "Conv. BOPA 08/11/2021 · prueba de 2022 · plantilla 2023",
    "year": 2022,
    "kind": "otros",
    "url": "https://iaap.asturias.es/documents/150386/1348287/EXAMEN+ORDENANZA+TURNO+LIBRE.pdf/f7711e9a-edb5-13f1-fcce-e58641886aa9?t=1709979849993",
    "keyUrl": "https://iaap.asturias.es/documents/150386/1348287/EXAMEN+ORDENANZA+TURNO+LIBRE.pdf/f7711e9a-edb5-13f1-fcce-e58641886aa9?t=1709979849993",
    "keyPage": 16,
    "questions": [
      {
        "number": 41,
        "page": 9,
        "article": "23",
        "letter": "A",
        "prompt": "¿A qué órgano está atribuida la potestad legislativa?",
        "answer": "A la Junta General (art. 23).",
        "options": [
          "Junta General",
          "Consejo de Gobierno",
          "Presidente"
        ]
      },
      {
        "number": 42,
        "page": 9,
        "article": "35 quater",
        "letter": "C",
        "prompt": "¿Qué órgano ocupa la posición superior en la consulta autonómica?",
        "answer": "El Consejo Consultivo del Principado (art. 35 quater).",
        "options": [
          "Junta General",
          "Consejo de Gobierno",
          "Consejo Consultivo"
        ]
      },
      {
        "number": 54,
        "page": 11,
        "article": "24",
        "letter": "B",
        "prompt": "¿Cuál queda fuera de las atribuciones estatutarias de la Junta: elegir Presidente, nombrar al Interventor General o controlar al Consejo?",
        "answer": "Nombrar al Interventor General. Las otras funciones sí se atribuyen a la Junta (arts. 23 y 24.1).",
        "options": [
          "Elegir al Presidente del Principado entre los miembros de la Cámara",
          "Nombrar al Interventor General del Principado",
          "Orientar y controlar al Consejo de Gobierno"
        ],
        "quizPrompt": "¿Cuál de estas actuaciones NO es competencia de la Junta General?"
      },
      {
        "number": 55,
        "page": 11,
        "article": "35 ter",
        "letter": "A",
        "prompt": "¿De quién depende la Sindicatura y por encargo de quién comprueba la Cuenta General?",
        "answer": "Depende directamente de la Junta y, por delegación de esta, examina y comprueba la Cuenta General (art. 35 ter.2).",
        "options": [
          "Depende directamente de la Junta General y por delegación de esta examina y comprueba la Cuenta General",
          "Depende del Consejo de Gobierno y ejerce sus funciones por delegación de la Junta General",
          "Depende de la Consejería que gestiona economía y presupuestos, y ejerce por delegación de esta el examen y comprobación de la Cuenta General"
        ],
        "quizExplanation": "Depende directamente de la Junta y, por delegación de esta, examina y comprueba la Cuenta General (art. 35 ter.2). El órgano de dependencia y el que delega en la Sindicatura es en ambos casos la Junta General."
      },
      {
        "number": 67,
        "page": 14,
        "article": "25",
        "letter": "C",
        "prompt": "¿Cuál es el intervalo de escaños que permite el Estatuto para la composición de la Junta?",
        "answer": "Entre 35 y 45 miembros; la cifra concreta se fija por ley (art. 25.2).",
        "reserve": true,
        "options": [
          "Entre 20 y 45",
          "Entre 30 y 45",
          "Entre 35 y 45"
        ]
      }
    ]
  },
  {
    "id": "118",
    "name": "Operario/a agroganadero/a y obras públicas",
    "date": "11/12/2021 · parte teórica · turno libre",
    "year": 2021,
    "kind": "otros",
    "url": "https://iaap.asturias.es/documents/150386/1777740/EJERCICIO+%C3%9ANICO+TURNO+LIBRE+AGROGANADEROS.pdf/6909424f-09cf-278d-8dfb-b9f6fb427a39?t=1663145385611",
    "keyUrl": "https://iaap.asturias.es/documents/150386/1777740/EJERCICIO+%C3%9ANICO+TURNO+LIBRE+AGROGANADEROS.pdf/6909424f-09cf-278d-8dfb-b9f6fb427a39?t=1663145385611",
    "keyPage": 24,
    "questions": [
      {
        "number": 48,
        "page": 14,
        "article": "23",
        "letter": "D",
        "prompt": "De aprobar presupuestos, dirigir la política regional, coordinar la Administración y designar consejeros, ¿qué función realiza la Junta?",
        "answer": "Aprobar los presupuestos (art. 23).",
        "options": [
          "Coordinar la Administración",
          "Dirigir la política autonómica",
          "Designar a los consejeros",
          "Aprobar los presupuestos"
        ],
        "quizPrompt": "¿Cuál de estas funciones compete a la Junta General?"
      },
      {
        "number": 53,
        "page": 15,
        "article": "22",
        "letter": "A",
        "prompt": "¿Cuáles forman la organización institucional que enumera el Estatuto?",
        "answer": "Junta General, Consejo de Gobierno y Presidente (art. 22).",
        "options": [
          "Junta General, Consejo de Gobierno y Presidente",
          "Sindicatura de Cuentas, Junta General, Consejo de Gobierno y Presidente",
          "Consejo Económico y Social, Sindicatura de Cuentas y Junta General",
          "Junta General, Defensor del Pueblo y Consejo Económico y Social"
        ]
      },
      {
        "number": 59,
        "page": 17,
        "article": "6",
        "letter": "B",
        "prompt": "¿En qué entidades se organiza territorialmente Asturias?",
        "answer": "Municipios, con nombre tradicional de concejos, y comarcas (art. 6.1).",
        "options": [
          "Provincias",
          "Municipios, llamados concejos, y comarcas",
          "Consejos y marcas",
          "Parcelas y hectáreas"
        ]
      },
      {
        "number": 65,
        "page": 18,
        "article": "32",
        "letter": "C",
        "prompt": "Una vez elegido por la Junta General, ¿quién nombra al Presidente del Principado?",
        "answer": "El Rey (art. 32.1).",
        "options": [
          "Presidente del Gobierno de España",
          "Congreso de los Diputados",
          "El Rey",
          "Defensor del Pueblo"
        ]
      },
      {
        "number": 71,
        "page": 20,
        "article": "29",
        "letter": "B",
        "prompt": "¿En qué dos formas funciona la Junta General?",
        "answer": "Pleno y Comisiones (art. 29.1).",
        "reserve": true,
        "options": [
          "Mesas oficiales y plenos",
          "Pleno y Comisiones",
          "Reuniones de Junta y Comisiones",
          "Mesas oficiales y comisiones"
        ]
      },
      {
        "number": 80,
        "page": 23,
        "article": "24",
        "letter": "C",
        "prompt": "¿Qué atribución es incorrecto asignar a la Junta: elegir Presidente, aprobar presupuestos, ser inviolable o separar consejeros?",
        "answer": "Designar y separar a los consejeros corresponde al Presidente (art. 32.2).",
        "reserve": true,
        "options": [
          "La Junta General es inviolable",
          "Elige al Presidente del Principado entre sus miembros",
          "Designa y separa a los consejeros",
          "Aprueba los presupuestos"
        ],
        "quizPrompt": "Señala la afirmación FALSA sobre la Junta General."
      }
    ]
  },
  {
    "id": "250",
    "name": "Guardas del Medio Natural · C1",
    "date": "Conv. BOPA 09/07/2018 · 1.ª prueba · plantilla 06/05/2019",
    "year": 2019,
    "kind": "otros",
    "url": "https://iaap.asturias.es/documents/150386/1374512/PRIMER+EJERCICIO+GUARDA+M.N..pdf/1e652e42-7fe7-7e01-c018-094102173fd8?t=1641215059422",
    "keyUrl": "https://iaap.asturias.es/documents/150386/1374512/PRIMER+EJERCICIO+GUARDA+M.N..pdf/1e652e42-7fe7-7e01-c018-094102173fd8?t=1641215059422",
    "keyPage": 21,
    "questions": [
      {
        "number": 27,
        "page": 8,
        "article": "23",
        "letter": "B",
        "prompt": "¿Quién ejerce la potestad legislativa en el Principado?",
        "answer": "La Junta General (art. 23).",
        "options": [
          "Consejo de Gobierno",
          "Junta General",
          "Presidente",
          "Consejo Consultivo"
        ]
      }
    ]
  },
  {
    "id": "235",
    "name": "Cuerpo Administrativo · C1 · tipo A",
    "date": "Conv. BOPA 20/02/2018 · 1.ª prueba · turno libre",
    "year": 2018,
    "kind": "otros",
    "url": "https://iaap.asturias.es/documents/150386/1346879/PRIMERA+PRUEBA+LIBRE+A+ADTIVO.pdf/63cf0971-71a9-aac6-3780-8afbda50f566?t=1641215414977",
    "keyUrl": "https://iaap.asturias.es/documents/150386/1346879/PRIMERA+PRUEBA+LIBRE+A+ADTIVO.pdf/63cf0971-71a9-aac6-3780-8afbda50f566?t=1641215414977",
    "keyPage": 32,
    "questions": [
      {
        "number": 70,
        "page": 25,
        "article": "22",
        "letter": "C",
        "prompt": "¿Cuáles son los órganos institucionales? Atención a la distinción entre el Presidente de la Junta y el Presidente del Principado.",
        "answer": "Junta General, Consejo de Gobierno y Presidente (art. 22).",
        "options": [
          "Consejo de Gobierno y Presidente",
          "Consejo de Gobierno, Junta General, Presidente del Principado y Presidente de la Junta General",
          "Junta General, Consejo de Gobierno y Presidente",
          "Presidente de la Junta General, Presidente del Principado y Delegado del Gobierno"
        ],
        "quizPrompt": "¿Cuáles son los órganos institucionales del Principado según el Estatuto?"
      }
    ]
  },
  {
    "id": "270",
    "name": "Cuerpo de Auxiliares Administrativos · C2",
    "date": "Conv. BOPA 11/11/2009 · 1.er examen · turno libre",
    "year": 2009,
    "kind": "otros",
    "url": "https://iaap.asturias.es/documents/150386/151261/1-+PRIMER+EXAMEN.pdf/915ed0f2-cf0b-9759-9f34-cefb0bbe5be9?t=1590746832725",
    "keyUrl": "https://iaap.asturias.es/documents/150386/151261/2-+PLANTILLA+PRIMER+EXAMEN.pdf/5e239470-f7c4-57bf-0f01-ec591370571f?t=1590746832961",
    "keyPage": 1,
    "questions": [
      {
        "number": 15,
        "page": 6,
        "article": "7",
        "letter": "A",
        "prompt": "¿Qué combinación de ciudadanía y vecindad permite gozar de la condición política de asturiano?",
        "answer": "Ciudadanía española y vecindad administrativa en un concejo de Asturias conforme a la legislación del Estado (art. 7.1).",
        "options": [
          "Ciudadanos españoles con vecindad administrativa en un concejo asturiano",
          "Ciudadanos con vecindad administrativa en un concejo asturiano",
          "Ciudadanos españoles que residan en un concejo asturiano",
          "Ciudadanos que residan en un concejo asturiano"
        ],
        "quizExplanation": "Ciudadanía española y vecindad administrativa en un concejo de Asturias conforme a la legislación del Estado (art. 7.1). La residencia de hecho y la vecindad administrativa son conceptos diferentes. La regla también exige ciudadanía española."
      }
    ]
  }
];

const articles = {"1": {"anchor": "aprimero", "paragraphs": ["Uno. Asturias se constituye en Comunidad Autónoma de acuerdo con la Constitución y el presente Estatuto que es su norma institucional básica.", "Dos. La Comunidad Autónoma, comunidad histórica constituida en el ejercicio del derecho al autogobierno amparado por la Constitución, se denomina Principado de Asturias."]}, "2": {"anchor": "asegundo", "paragraphs": ["El territorio del Principado de Asturias es el de los concejos comprendidos dentro de los límites actuales de la provincia de Asturias, para cuya modificación se estará a lo dispuesto en el artículo 56 de este Estatuto."]}, "3": {"anchor": "atercero", "paragraphs": ["Uno. La bandera del Principado de Asturias es la tradicional con la Cruz de la Victoria en amarillo sobre fondo azul.", "Dos. El Principado de Asturias tiene escudo propio y establecerá su himno por Ley del Principado."]}, "4": {"anchor": "acuarto", "paragraphs": ["1. El bable gozará de protección. Se promoverá su uso, su difusión en los medios de comunicación y su enseñanza, respetando en todo caso las variantes locales y la voluntariedad en su aprendizaje.", "2. Una ley del Principado regulará la protección, uso y promoción del bable."]}, "5": {"anchor": "aquinto", "paragraphs": ["La sede de las instituciones del principado de Asturias es la ciudad de Oviedo, sin perjuicio de que por Ley del Principado se establezca alguno de sus organismos, servicios o dependencias en otro lugar del territorio."]}, "6": {"anchor": "asexto", "paragraphs": ["Uno. El Principado de Asturias se organiza territorialmente en municipios, que recibirán la denominación tradicional de Concejos y en Comarcas.", "Dos. Se reconocerá personalidad jurídica a la parroquia rural como forma tradicional de convivencia y asentamiento de la población asturiana.", "Tres. Podrán crearse Áreas Metropolitanas."]}, "7": {"anchor": "aseptimo", "paragraphs": ["Uno. A los efectos del presente Estatuto gozan de la condición política de asturianos los ciudadanos españoles que, de acuerdo con las leyes generales del Estado, tengan vecindad administrativa en cualesquiera de los Concejos de Asturias.", "Dos. Como asturianos, gozan de los derechos políticos definidos en este Estatuto los ciudadanos españoles residentes en el extranjero que hayan tenido la última vecindad administrativa en Asturias y acrediten esta condición en el correspondiente Consulado de España. Gozarán también de estos derechos, si así lo solicitan, sus descendientes inscritos como españoles en la forma que determine la ley del Estado."]}, "8": {"anchor": "aoctavo", "paragraphs": ["Las comunidades asturianas asentadas fuera de Asturias podrán solicitar como tales, el reconocimiento de su asturianía, entendida como el derecho a colaborar y compartir la vida social y cultural de Asturias. Una ley del Principado de Asturias regulará, sin perjuicio de las competencias del Estado, el alcance y contenido de dicho reconocimiento, que en ningún caso implicará la concesión de derechos políticos.", "El Principado de Asturias podrá solicitar del Estado que para facilitar lo dispuesto anteriormente, celebre los oportunos Tratados o Convenios Internacionales con los Estados donde existan dichas comunidades."]}, "9": {"anchor": "anoveno", "paragraphs": ["Uno. Los derechos y deberes fundamentales de los asturianos, son los establecidos en la Constitución.", "Dos. Las instituciones de la Comunidad Autónoma de Asturias, dentro del marco de sus competencias, velarán especialmente por:", "a) Garantizar el adecuado ejercicio de los derechos y deberes fundamentales de cuantos residen en el territorio del Principado.", "b) Impulsar una política tendente a la mejora de las condiciones de vida y trabajo.", "c) Adoptar aquellas medidas que tiendan a fomentar el incremento del empleo y la estabilidad económica.", "d) Procurar la adopción de medidas dirigidas a promover las condiciones y a remover los obstáculos, para que la libertad y la igualdad del individuo y de los grupos en que se integra, sean efectivas y reales.", "e) Facilitar la participación de todos los ciudadanos en la vida política, económica, cultural y social de Asturias."]}, "22": {"anchor": "aveintidos", "paragraphs": ["Los órganos institucionales del Principado de Asturias son la Junta General, el Consejo de Gobierno y el Presidente."]}, "23": {"anchor": "aveintitres", "paragraphs": ["Uno. La Junta General del Principado de Asturias representa al pueblo asturiano, ejerce la potestad legislativa, aprueba los presupuestos, orienta y controla la acción del Consejo de Gobierno y ejerce las restantes competencias que le confiere la Constitución, este Estatuto y demás normas del ordenamiento jurídico.", "Dos. La Junta General es inviolable."]}, "24": {"anchor": "aveinticuatro", "paragraphs": ["Compete también a la Junta General:", "Uno. Elegir de entre sus miembros al Presidente del Principado de Asturias.", "Dos. Designar los Senadores a que se refiere el artículo sesenta y nueve coma cinco, de la Constitución, con arreglo a lo que establezca una ley de la Junta, que asegurará, en todo caso, la adecuada representación proporcional.", "Tres. Ejercitar la iniciativa legislativa según lo dispuesto en la Constitución.", "Cuatro. Fijar las previsiones de índole política, social y económica que, de acuerdo con el artículo ciento treinta y uno coma dos, de la Constitución, haya de suministrar el principado de Asturias al Gobierno para la elaboración de los proyectos de planificación.", "Cinco. Ejercer las competencias atribuidas por el artículo 10.1.2, al Principado de Asturias en lo relativo a la alteración de los términos y denominaciones de los Concejos, así como las facultades en relación a la creación de organizaciones territoriales en los términos establecidos en dicho artículo.", "Seis. Regular la delegación de competencias administrativas del Principado en uno o varios municipios o en las organizaciones territoriales a que se hace referencia en el artículo sexto.", "Siete. Autorizar al Consejo de Gobierno la prestación del consentimiento para obligarse en los convenios y acuerdos del Principado de Asturias con otras Comunidades Autónomas, así como supervisar su ejecución. El Consejo de Gobierno dará cuenta a la Junta General del resto de los convenios y acuerdos que obliguen al Principado.", "Ocho. Establecer tributos. Autorizar el recurso al crédito.", "Nueve. Aprobar el programa del Consejo de Gobierno y exigir su responsabilidad política en la forma que determine una Ley de la Junta.", "Diez. Examinar y aprobar la Cuenta General del Principado, sin perjuicio de lo dispuesto en los artículos 35 ter y 55 de este Estatuto.", "Once. Interponer recursos de inconstitucionalidad y personarse ante el Tribunal Constitucional en los supuestos y términos previstos en la Constitución y en la Ley Orgánica del Tribunal Constitucional.", "Doce. Recibir la información que ha de remitirle el Consejo de Gobierno sobre tratados y convenios internacionales en cuanto se refieran a materias de particular interés para el Principado de Asturias, emitiendo su parecer sobre los mismos."]}, "24 bis": {"anchor": "aveinticuatrobis", "paragraphs": ["1. La Junta General podrá delegar en el Consejo de Gobierno la potestad de dictar normas con rango de ley.", "2. Las disposiciones del Consejo de Gobierno que contengan legislación delegada recibirán el título de Decretos legislativos.", "3. No podrá delegarse la aprobación de la Ley de Presupuestos ni la de normas con rango de ley para las que este Estatuto, las leyes o el Reglamento de la Junta General requieran mayorías cualificadas.", "4. La delegación legislativa habrá de otorgarse al Consejo de Gobierno de forma expresa para materia concreta y con fijación del plazo para su ejercicio. La delegación se agota por el uso que de ella haga el Consejo de Gobierno mediante la publicación de la norma correspondiente. No podrá entenderse concedida de modo implícito o por tiempo indeterminado. Tampoco podrá permitir la subdelegación a autoridades distintas del propio Consejo de Gobierno.", "5. La delegación legislativa deberá otorgarse mediante una ley de bases cuando su objeto sea la formación de textos articulados o por una ley ordinaria cuando se trate de refundir varios textos legales en uno solo.", "6. Las leyes de bases delimitarán con precisión el objeto y alcance de la delegación legislativa y los principios y criterios que han de seguirse en su ejercicio. Las leyes de bases no podrán en ningún caso autorizar su propia modificación ni facultar para dictar normas con carácter retroactivo.", "7. La autorización para refundir textos legales determinará el ámbito normativo a que se refiere el contenido de la delegación, especificando si se circunscribe a la mera formulación de un texto único o si se incluye la de regularizar, aclarar y armonizar los textos legales que han de ser refundidos.", "8. Cuando una proposición de ley o una enmienda fuere contraria a la delegación legislativa en vigor, el Consejo de Gobierno está facultado para oponerse a su tramitación. En tal supuesto, podrá presentarse una proposición de ley para la derogación total o parcial de la ley de delegación.", "9. Sin perjuicio del control jurisdiccional, el Reglamento de la Junta General y las leyes de delegación podrán establecer fórmulas adicionales de control."]}, "25": {"anchor": "aveinticinco", "paragraphs": ["1. La Junta General es elegida por un período de cuatro años mediante sufragio universal, libre, igual, directo y secreto, con aplicación de un sistema de representación proporcional.", "2. Por ley del Principado, cuya aprobación y reforma requiere el voto de la mayoría absoluta de la Junta General, se fijará el número de miembros, entre 35 y 45, sus causas de inelegibilidad e incompatibilidad y las demás circunstancias del procedimiento electoral.", "3. El Presidente del Principado, previa deliberación del Consejo de Gobierno y bajo su exclusiva responsabilidad, podrá acordar la disolución de la Cámara, con anticipación al término natural de la legislatura.", "La disolución se acordará por Decreto, en el que se convocarán a su vez elecciones, conteniéndose en el mismo cuantos requisitos exija la legislación electoral aplicable.", "El Presidente no podrá acordar la disolución de la Cámara durante el primer período de sesiones de la legislatura, cuando reste menos de un año para su terminación, ni cuando se encuentre en tramitación una moción de censura. Tampoco podrá acordar la disolución antes de que transcurra el plazo de un año desde la última disolución por este procedimiento.", "En ningún supuesto podrá el Presidente disolver la Cámara cuando se encuentre convocado un proceso electoral estatal.", "En todo caso, la nueva Cámara que resulte de la convocatoria electoral tendrá un mandato limitado por el término natural de la legislatura originaria.", "4. Las elecciones serán convocadas por el Presidente del Principado en los términos previstos en la Ley de Régimen Electoral General, de manera que se celebren el cuarto domingo de mayo de cada cuatro años, sin perjuicio de lo que dispongan las Cortes Generales, con el fin exclusivo de coordinar el calendario de las diversas consultas electorales.", "5. La Junta General electa será convocada por el Presidente del Principado cesante, dentro de los quince días siguientes a la celebración de las elecciones.", ""]}, "26": {"anchor": "aveintiseis", "paragraphs": ["Los miembros de la Junta General del Principado:", "Uno. No están vinculados por mandato imperativo.", "Dos. Gozarán, aún después de haber cesado en su mandato de inviolabilidad por las opiniones manifestadas en actos parlamentarios y por los votos emitidos en el ejercicio de su cargo. Durante su mandato no podrán ser detenidos ni retenidos por los actos delictivos cometidos en el territorio de Asturias, sino en caso de flagrante delito, correspondiendo decidir en todo caso sobre su inculpación, prisión, procesamiento y juicio al Tribunal Superior de Justicia de la Comunidad Autónoma. Fuera de dicho territorio la responsabilidad penal será exigible, en los mismos términos, ante la Sala de lo Penal del Tribunal Supremo.", "Tres. Tienen derecho a formular preguntas, interpelaciones y mociones en los términos en que el Reglamento determine. También les asiste el derecho a obtener de las autoridades de la Comunidad Autónoma la información precisa para el desarrollo de sus funciones.", "Cuatro. Por el ejercicio de su cargo representativo, los Diputados de la Junta General percibirán retribuciones. Las modalidades de las asignaciones serán fijadas de acuerdo con lo que prevea el Reglamento de la Cámara."]}, "27": {"anchor": "aveintisiete", "paragraphs": ["Uno. La Junta General se reunirá anualmente en dos períodos de sesiones, comprendidos entre septiembre y diciembre el primero, y entre febrero y junio el segundo.", "Dos. A petición del Consejo de Gobierno, de la Diputación Permanente o de la cuarta parte de los miembros de la Junta, ésta podrá reunirse en sesión extraordinaria, que se clausurará al agotar el orden del día determinado para el que fue convocada.", "Tres. Las sesiones plenarias de la Junta son públicas, salvo en los casos previstos en el Reglamento.", "Cuatro. Para la deliberación y adopción de acuerdos, la Junta ha de estar reunida reglamentariamente y con asistencia de la mayoría de sus miembros. Los acuerdos se adoptan por mayoría de los presentes si el Estatuto, las Leyes o el Reglamento no exigen otras mayorías más cualificadas.", "Cinco. El voto es personal y no delegable."]}, "28": {"anchor": "aveintiocho", "paragraphs": ["Uno. La Junta General aprueba su Presupuesto y el estatuto de su personal, y establece su propio Reglamento, en el que se contendrá, además, el estatuto de sus miembros. La aprobación del Reglamento y su reforma precisarán el voto favorable de la mayoría absoluta.", "Dos. La Junta, en su primera sesión, elige su Presidente y demás componentes de la Mesa, que no podrán ser en ningún caso miembros del Consejo de Gobierno ni Presidente del mismo."]}, "29": {"anchor": "aveintinueve", "paragraphs": ["Uno. La Junta General del Principado funciona en Pleno y en Comisiones.", "Dos. Las Comisiones son permanentes y, en su caso, especiales o de investigación.", "Tres. Mientras la Junta General del Principado no esté reunida o cuando hubiere expirado su mandato, habrá una Diputación Permanente, cuyo procedimiento de elección, composición y funciones regulará el Reglamento."]}, "30": {"anchor": "atreinta", "paragraphs": ["Los componentes de la Junta se constituyen en Grupos, cuyas condiciones de formación, organización y funciones fijará el Reglamento. Todo miembro de la Cámara deberá estar adscrito a un Grupo y se garantizará la presencia de cada uno de éstos en las Comisiones y Diputación Permanente en proporción a su importancia numérica."]}, "31": {"anchor": "atreintayuno", "paragraphs": ["1. La iniciativa para el ejercicio de la potestad legislativa reconocida en el artículo 23 de este Estatuto corresponde a los miembros de la Junta General y al Consejo de Gobierno. Por ley del Principado se regulará la iniciativa de los Ayuntamientos y la iniciativa popular para las materias que sean competencia exclusiva de la Comunidad Autónoma.", "2. Las leyes aprobadas por la Junta General serán promulgadas, en nombre del Rey, por el Presidente del Principado, que dispondrá su publicación en el \"Boletín Oficial del Principado de Asturias\", en el plazo de quince días desde su aprobación, y en el \"Boletín Oficial del Estado\". Los Reglamentos serán publicados por orden del Presidente del Principado, dentro del mismo plazo, en el \"Boletín Oficial del Principado de Asturias\"."]}, "32": {"anchor": "atreintaydos", "paragraphs": ["Uno. El Presidente del Principado de Asturias será elegido por la Junta General de entre sus miembros y nombrado por el Rey.", "La elección se hará por mayoría absoluta de los miembros de la Junta en primera convocatoria, y por mayoría simple en las posteriores, debiendo mediar entre cada convocatoria al menos cuarenta y ocho horas.", "Si transcurrido el plazo de dos meses a partir de la constitución de la Junta ningún candidato hubiera sido elegido, la Junta General electa quedará disuelta, procediéndose a la convocatoria de nuevas elecciones. El mandato de la nueva Junta durará en todo caso hasta la fecha en que debiera concluir el de la primera.", "Dos. El Presidente del Principado de Asturias es el del Consejo de Gobierno, cuya actividad dirige, coordina la administración de la Comunidad Autónoma, designa y separa a los consejeros y ostenta la suprema representación del Principado y la ordinaria del Estado en Asturias.", "Tres. El Presidente del Principado de Asturias responde políticamente ante la Junta General.", "Cuatro. Una ley del Principado, aprobada por el voto favorable de la mayoría absoluta, determinará el estatuto personal, el procedimiento de elección y cese y las atribuciones del Presidente."]}, "33": {"anchor": "atreintaytres", "paragraphs": ["Uno. El Consejo de Gobierno es el órgano colegiado que dirige la política de la Comunidad Autónoma y al que corresponden las funciones ejecutiva y administrativa y el ejercicio de la potestad reglamentaria.", "Dos. Por ley del Principado, aprobada por mayoría absoluta, se regularán las atribuciones del Consejo de Gobierno, así como el Estatuto, forma de nombramiento y cese de sus componentes.", "Tres. Una ley de la Junta regulará al régimen de publicación de las normas y publicidad de las disposiciones y actos emanados del Consejo de Gobierno y de la Administración del Principado de Asturias.", "Cuatro. El Consejo de Gobierno será informado de los convenios y tratados internacionales que puedan afectar a materias de su específico interés."]}, "34": {"anchor": "atreintaycuatro", "paragraphs": ["Uno. El Consejo de Gobierno responde políticamente ante la Junta General de forma solidaria, sin perjuicio de la responsabilidad directa de cada uno de sus miembros por su gestión.", "Dos. Una ley de la Junta, aprobada por el voto favorable de la mayoría de sus miembros, regulará la responsabilidad establecida en el número anterior y, en general, las relaciones entre dicha Junta y el Consejo."]}, "35": {"anchor": "atreintaycinco", "paragraphs": ["Uno. El Presidente del Consejo de Gobierno previa deliberación del mismo puede plantear ante la Junta General la cuestión de confianza sobre su programa o sobre una declaración de política general en el marco de las competencias que se atribuyen al Principado en este Estatuto. La confianza se entenderá otorgada cuando vote a favor de la misma la mayoría simple de los miembros de la Junta.", "Dos. La Junta General puede exigir la responsabilidad política del Consejo de Gobierno mediante la adopción por mayoría absoluta de la moción de censura. Esta habrá de ser propuesta al menos por un quince por ciento de los miembros de la Junta y habrá de incluir un candidato a Presidente del Principado de Asturias. La moción de censura no podrá ser votada hasta que transcurran cinco días desde su presentación. En los dos primeros días de dicho plazo podrán presentarse mociones alternativas. Si la moción de censura no fuese aprobada por la Junta General, sus signatarios no podrán presentar otras mientras no transcurra un año desde aquélla dentro de la misma legislatura.", "Tres. Si la Junta General negara su confianza, el Presidente del Principado presentará su dimisión ante la misma, cuyo Presidente convocará en el plazo máximo de quince días la sesión plenaria para la elección de nuevo Presidente del Principado de acuerdo con el procedimiento del artículo treinta y dos coma uno sin que en ningún caso suponga la disolución de la Junta General.", "Cuatro. Si la Junta General adoptara una moción de censura, el Presidente del Principado presentará su dimisión ante la misma y el candidato incluido en aquélla se entenderá investido de la confianza de la Junta. El Rey le nombrará Presidente del Principado.", "Cinco. El Presidente del Principado no podrá plantear la cuestión de confianza mientras esté en trámite una moción de censura.", "Seis. El Consejo de Gobierno cesante continuará en sus funciones hasta la toma de posesión del nuevo Consejo."]}, "35 bis": {"anchor": "atreintaycincobis", "paragraphs": ["1. La responsabilidad penal del Presidente del Principado y de los miembros del Consejo de Gobierno será exigible ante el Tribunal Superior de Justicia del Principado de Asturias por los actos cometidos en el territorio del Principado. Fuera de éste, la responsabilidad penal será exigible ante la Sala de lo Penal del Tribunal Supremo.", "2. Ante los mismos Tribunales respectivamente será exigible la responsabilidad civil en que dichas personas hubieren incurrido con ocasión del ejercicio de sus cargos."]}, "35 ter": {"anchor": "atreintaycincoter.", "paragraphs": ["1. Se crea la Sindicatura de Cuentas del Principado de Asturias. Por ley del Principado se regulará su composición y funciones.", "2. Dependerá directamente de la Junta General del Principado y ejercerá sus funciones por delegación de ella en el examen y comprobación de la Cuenta General del Principado."]}, "35 quater": {"anchor": "atreintaycincoquater.", "paragraphs": ["Se crea el Consejo Consultivo del Principado de Asturias como superior órgano de consulta de la Comunidad Autónoma. Por ley del Principado se regularán su composición y competencias."]}};
const sourcePages=[37,38,42,43,44,45,46,47];
const pageLabels=['Arts. 1–9','Final del art. 9','Arts. 22–24','Arts. 24–25','Arts. 25–27','Arts. 28–32','Arts. 33–35 bis','35 bis y órganos auxiliares'];
const groups={all:'Todo el tema',preliminar:'Título Preliminar',junta:'Título II · Junta General',presidente:'Título II · Presidente',gobierno:'Título II · Consejo de Gobierno',auxiliares:'Título II bis · Órganos auxiliares'};
const $=s=>document.querySelector(s);const $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const plain=s=>s.replace(/<[^>]*>/g,' ');const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const shuffled=a=>{const r=[...a];for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r};

const officialQuizQuestions=officialExams.flatMap(exam=>exam.questions.map(q=>({
 id:exam.id+':'+q.number,
 group:q.article==='estructura'?'estructura':blocks.find(b=>b.articles.includes(q.article)).group,
 prompt:q.quizPrompt||q.prompt,
 options:q.options,
 correct:'ABCD'.indexOf(q.letter),
 explanation:q.quizExplanation||q.answer,
 ref:q.article==='estructura'?'1':q.article,
 article:q.article,
 reserve:!!q.reserve,
 exam,number:q.number,page:q.page,letter:q.letter
})));
const quizBanks={
 own:{items:questions.map((q,id)=>({id,group:q[0],prompt:q[1],options:q[2],correct:q[3],explanation:q[4],ref:q[5]})),wrongKey:'lastWrong',resultKey:'lastResult'},
 iaap:{items:officialQuizQuestions,wrongKey:'iaapLastWrong',resultKey:'iaapLastResult'}
};
const key='cuaderno-estatuto-v1';let storageOK=true;let saved={done:[],srs:{},lastWrong:[],lastResult:null,iaapLastWrong:[],iaapLastResult:null};
try{const raw=JSON.parse(localStorage.getItem(key)||'null');if(raw&&typeof raw==='object'){saved.done=Array.isArray(raw.done)?raw.done.filter(id=>blocks.some(b=>b.id===id)):[];saved.srs=raw.srs&&typeof raw.srs==='object'?raw.srs:{};saved.lastWrong=Array.isArray(raw.lastWrong)?raw.lastWrong.filter(i=>Number.isInteger(i)&&questions[i]):[];saved.lastResult=raw.lastResult||null;saved.iaapLastWrong=Array.isArray(raw.iaapLastWrong)?raw.iaapLastWrong.filter(id=>officialQuizQuestions.some(q=>q.id===id)):[];saved.iaapLastResult=raw.iaapLastResult||null}}catch{storageOK=false}
function persist(){try{localStorage.setItem(key,JSON.stringify(saved));storageOK=true}catch{storageOK=false}$('#storageStatus').textContent=storageOK?'Progreso guardado en este navegador.':'El navegador no permite guardar el progreso. Puedes seguir estudiando durante esta sesión.'}
let toastTimer;function toast(message){$('#toast').textContent=message;$('#toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').hidden=true,2800)}
function refButton(ref,label){return `<button class="text-btn" data-article="${esc(ref)}">${esc(label||'Art. '+ref)}</button>`}
function selectOptions(){return Object.entries(groups).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}
$('#studyGroup').innerHTML=selectOptions();$('#flashGroup').innerHTML=selectOptions();$('#quizGroup').innerHTML=selectOptions();
const cards=blocks.flatMap(b=>b.cards.map((c,i)=>({id:b.id+'-'+i,group:b.group,q:c[0],a:c[1],ref:c[2]})));
$('#cardCountBadge').textContent=cards.length+' tarjetas';
$('#articleCountBadge').textContent=Object.keys(articles).length+' artículos';
$('#quizCountBadge').textContent=questions.length+' propias · '+officialQuizQuestions.length+' IAAP';
const calendar=()=>`<div class="visual"><h3>Calendario de sesiones ordinarias · Art. 27</h3><div class="months">${['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'].map((m,i)=>`<span class="${[1,2,3,4,5,8,9,10,11].includes(i)?'on':''}">${m}</span>`).join('')}</div><p class="legend">Azul = dentro de los períodos ordinarios. Puede haber sesiones extraordinarias en los términos del artículo 27.2.</p></div>`;
const investiture=()=>`<div class="visual"><h3>La secuencia de investidura · Art. 32</h3><div class="steps"><div class="step"><b>1.ª convocatoria</b><small>Mayoría absoluta</small></div><div class="step"><b>≥ 48 horas</b><small>Entre convocatorias</small></div><div class="step"><b>Posteriores</b><small>Mayoría simple</small></div></div><p class="timeline-note"><b>Reloj de 2 meses:</b> comienza al constituirse la Junta. Si no hay elegido → disolución y nuevas elecciones.</p></div>`;
const confidence=()=>`<div class="table-wrap"><table class="comparison"><caption>Confianza y censura · Art. 35</caption><thead><tr><th>Regla</th><th>Cuestión de confianza</th><th>Moción de censura</th></tr></thead><tbody><tr><th>Inicia</th><td>Presidente, tras deliberación del Consejo</td><td>Al menos 15 % de los diputados</td></tr><tr><th>Contenido</th><td>Programa o declaración de política general</td><td>Candidato alternativo obligatorio</td></tr><tr><th>Mayoría</th><td><b>Simple</b></td><td><b>Absoluta</b></td></tr><tr><th>Si cae el Presidente</th><td>Dimite; convocatoria del pleno en máximo 15 días para elegir sucesor; sin disolución</td><td>Dimite; candidato de la moción investido y nombrado por el Rey</td></tr><tr><th>Plazos propios</th><td>No puede plantearse con censura en trámite</td><td>5 días hasta votar; alternativas en los 2 primeros; firmantes esperan 1 año si fracasa</td></tr></tbody></table></div>`;
function renderStudy(){let previous='';$('#toc').innerHTML='<h2>Tu ruta de estudio</h2>'+blocks.map((b,i)=>{let header=b.group!==previous?`<div class="toc-section">${groups[b.group]}</div>`:'';previous=b.group;return header+`<a href="#block-${b.id}"><span class="number">${String(i+1).padStart(2,'0')}</span><span>${esc(b.title)}</span><span class="done-dot" data-dot="${b.id}"></span></a>`}).join('');$('#studyBlocks').innerHTML=blocks.map(b=>`<article class="block" id="block-${b.id}" data-block="${b.id}"><div class="block-heading"><div><span class="ref">ART${b.articles.length>1?'S':''}. ${b.articles.join(' · ')}</span><h2>${esc(b.title)}</h2></div><button class="mark" data-done="${b.id}" aria-pressed="false">Marcar dominado</button></div><p class="lead">${b.lead}</p><ul class="points">${b.points.map(p=>'<li>'+p+'</li>').join('')}</ul>${b.visual==='calendar'?calendar():b.visual==='investiture'?investiture():b.visual==='confidence'?confidence():''}<p class="trap"><b>Fíjate en la diferencia.</b> ${b.trap}</p><details class="recall"><summary>Compruébate <span class="recall-question">${b.prompt}</span></summary><p>${b.answer}</p></details>${b.articles.map(ref=>`<details class="literal" id="literal-${ref.replaceAll(' ','-')}"><summary>Leer el artículo ${ref} completo</summary><div class="literal-body">${articles[ref].paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')}<p class="official"><a href="https://www.boe.es/buscar/act.php?id=BOE-A-1982-634#${articles[ref].anchor}" target="_blank" rel="noopener noreferrer">Consultar artículo ${ref} en el BOE ↗</a></p></div></details>`).join('')}<div class="source-row"><span>Tu PDF:</span>${b.pages.map(p=>`<button data-page="${p}">Pág. ${p}</button>`).join('')}</div></article>`).join('');updateProgress();filterStudy()}
function updateProgress(){const n=saved.done.length;$('#progressText').textContent=n+' / '+blocks.length;$('#studyProgress').max=blocks.length;$('#studyProgress').value=n;$$('[data-done]').forEach(el=>{const done=saved.done.includes(el.dataset.done);el.setAttribute('aria-pressed',done);el.textContent=done?'✓ Dominado':'Marcar dominado'});$$('[data-dot]').forEach(el=>el.textContent=saved.done.includes(el.dataset.dot)?'✓':'')}
function filterStudy(){let term=norm($('#studySearch').value.trim());term=term.replace(/^art(?:iculo|iculos|\.)?\s+/,'');const group=$('#studyGroup').value;let count=0;blocks.forEach(b=>{const hay=norm([b.title,...b.articles.map(n=>'articulo '+n),plain(b.lead),...b.points.map(plain),b.trap,...b.articles.flatMap(n=>articles[n].paragraphs)].join(' '));const isArticle=/^\d+(?:\s+(?:bis|ter|quater))?$/.test(term);const matches=!term||(isArticle?b.articles.includes(term):hay.includes(term));const show=(group==='all'||b.group===group)&&matches;$('#block-'+b.id).hidden=!show;if(show)count++});$('#resultCount').textContent=count===1?'1 bloque encontrado':count+' bloques encontrados';$('#studyEmpty').hidden=!!count}
function openArticle(ref){const b=blocks.find(b=>b.articles.includes(ref));if(!b)return;$('#studyGroup').value='all';$('#studySearch').value='';filterStudy();showTab('study');const el=$('#literal-'+ref.replaceAll(' ','-'));el.open=true;el.querySelector('summary').focus({preventScroll:true});el.scrollIntoView({block:'start'})}
function renderQuick(){const facts=[['7/1981','Ley orgánica de 30 de diciembre','1'],['35–45','Intervalo estatutario de miembros de la Junta','25'],['4 años','Duración ordinaria de la legislatura','25'],['4.º domingo','De mayo: elecciones cada cuatro años','25'],['15 días','Para convocar la Junta electa desde las elecciones','25'],['¼','De miembros para pedir sesión extraordinaria','27'],['15 días','Para publicar leyes en BOPA desde su aprobación','31'],['48 horas','Mínimo entre convocatorias de investidura','32'],['2 meses','Sin elegido desde la constitución → disolución','32'],['15 %','Mínimo de proponentes de la censura','35'],['5 / 2 días','Espera para votar / primeros días para alternativas','35'],['1 año','Espera de firmantes si fracasa la censura','35']];$('#quickContent').innerHTML=`<div class="quick-grid">${facts.map(f=>`<div class="quick-card"><span class="value">${f[0]}</span><p>${f[1]}</p>${f[0]==='7/1981'?'<span class="small">Identificación de la norma</span>':refButton(f[2])}</div>`).join('')}</div><div class="quick-note"><p><b>El tercer “15 días”:</b> tras negar la confianza, el Presidente de la Junta convoca el pleno para elegir sucesor en <b>máximo 15 días</b>, sin disolverla. ${refButton('35')}</p></div>${confidence()}<div class="table-wrap"><table class="comparison"><caption>Mayorías: conserva el sujeto y la regla</caption><thead><tr><th>Tipo</th><th>Se exige para…</th><th>Artículo</th></tr></thead><tbody><tr><th>Absoluta</th><td>Ley electoral y reforma; Reglamento de la Junta y reforma; primera investidura; ley reguladora del Presidente; ley del Consejo; censura</td><td>25.2 · 28.1 · 32 · 33.2 · 35.2</td></tr><tr><th>Simple</th><td>Investiduras posteriores; cuestión de confianza</td><td>32.1 · 35.1</td></tr><tr><th>Mayoría de los miembros</th><td>Asistencia para deliberar y acordar; ley sobre responsabilidad y relaciones Junta–Consejo</td><td>27.4 · 34.2</td></tr><tr><th>Mayoría de los presentes</th><td>Regla general de adopción de acuerdos, salvo mayoría más cualificada</td><td>27.4</td></tr></tbody></table></div><div class="visual"><h3>Ensaya las cifras de una Cámara</h3><div class="majority-form"><label for="memberCount">Número de miembros (35–45)</label><input type="number" min="35" max="45" step="1" id="memberCount" value="45"></div><div class="math-results" id="mathResults" aria-live="polite"></div><p class="legend">Ejercicio de cálculo dentro del intervalo estatutario. La mayoría absoluta supera la mitad; los mínimos del 15 % y de una cuarta parte se redondean al entero superior.</p></div>${calendar()}${investiture()}<div class="table-wrap"><table class="comparison"><caption>Órganos auxiliares · Título II bis</caption><thead><tr><th>Órgano</th><th>Función</th><th>Artículo</th></tr></thead><tbody><tr><th>Sindicatura de Cuentas</th><td>Depende de la Junta General. Examina y comprueba la Cuenta General por delegación de la Junta.</td><td>${refButton('35 ter')}</td></tr><tr><th>Consejo Consultivo</th><td>Superior órgano de consulta de la Comunidad Autónoma.</td><td>${refButton('35 quater')}</td></tr></tbody></table></div><div class="quick-note"><p><b>Dos disoluciones, un mismo límite:</b> la anticipada del art. 25 y la del bloqueo de investidura del art. 32 dejan a la nueva Junta solo el tiempo restante de la legislatura originaria. <b>Negar la confianza no disuelve la Junta.</b></p></div>`;$('#memberCount').addEventListener('input',updateMath);updateMath()}
function updateMath(){const n=Number($('#memberCount').value);$('#mathResults').innerHTML=Number.isInteger(n)&&n>=35&&n<=45?`<span><b>${Math.floor(n/2)+1}</b>Mayoría absoluta</span><span><b>${Math.ceil(n*.15)}</b>Proponentes de censura</span><span><b>${Math.ceil(n/4)}</b>¼ de la Cámara</span>`:'<span>Introduce un número entero entre 35 y 45.</span>'}
let flashQueue=[],flashIndex=0,flashRevealed=false;function due(c){const r=saved.srs[c.id];return !r||!Number.isFinite(r.due)||r.due<=Date.now()}
function resetFlash(mix=false){const g=$('#flashGroup').value;const all=cards.filter(c=>g==='all'||c.group===g);flashQueue=all.filter(c=>!$('#onlyDue').checked||due(c));if(mix)flashQueue=shuffled(flashQueue);flashIndex=0;flashRevealed=false;renderFlash()}
function renderFlash(){const g=$('#flashGroup').value;const pool=cards.filter(c=>g==='all'||c.group===g);$('#flashDue').textContent='Pendientes: '+pool.filter(due).length;if(flashIndex>=flashQueue.length){$('#flashPosition').textContent=flashQueue.length?'Sesión terminada':'Sin tarjetas para este filtro';$('#flashContent').innerHTML=`<div class="session-end"><h3>${flashQueue.length?'Buen momento para hacer una pausa':'Todo al día en este apartado'}</h3><p>${flashQueue.length?'Tarjetas revisadas: '+flashQueue.length+'. Las que cuestan siguen pendientes para hoy.':'Puedes desactivar «Solo pendientes» para repasar también las programadas.'}</p><button class="primary" id="restartFlash">Revisar pendientes</button></div>`;$('#restartFlash').onclick=()=>{$('#onlyDue').checked=true;resetFlash(true)};return}const c=flashQueue[flashIndex];$('#flashPosition').textContent='Tarjeta '+(flashIndex+1)+' de '+flashQueue.length;$('#flashContent').innerHTML=`<div class="flash"><span class="ref">${groups[c.group]} · Art. ${c.ref}</span><h3>${esc(c.q)}</h3><button class="primary" id="revealFlash"${flashRevealed?' hidden':''}>Mostrar respuesta</button><div id="flashAnswer"${flashRevealed?'':' hidden'}><div class="flash-answer">${esc(c.a)}<div style="margin-top:10px">${refButton(c.ref,'Leer el artículo')}</div></div><div class="ratings"><button id="flashAgain">Me cuesta · hoy</button><button class="primary" id="flashKnown">Lo recuerdo</button></div></div></div>`;$('#revealFlash').onclick=()=>{flashRevealed=true;$('#revealFlash').hidden=true;$('#flashAnswer').hidden=false;$('#flashAgain').focus()};$('#flashAgain').onclick=()=>rateCard(false);$('#flashKnown').onclick=()=>rateCard(true)}
function rateCard(known){const c=flashQueue[flashIndex];if(!c||!flashRevealed)return;const previous=saved.srs[c.id];const box=known?Math.min((Number.isInteger(previous?.box)?previous.box:0)+1,5):0;const days=known?[1,3,7,14,30][box-1]:0;saved.srs[c.id]={box,due:Date.now()+days*86400000};persist();toast(known?'Próximo repaso: '+days+(days===1?' día.':' días.'):'Sigue pendiente para hoy.');flashIndex++;flashRevealed=false;renderFlash()}

let quizQueue=[],quizIndex=0,quizScore=0,quizWrong=[],quizAnswered=false,activeQuizBank='own';

function quizGroupLabel(group){return group==='estructura'?'Estructura y alcance':groups[group]}

function configureQuizBank(){
 const bank=$('#quizBank').value;
 const previous=$('#quizGroup').value;
 const availableGroups=new Set(quizBanks[bank].items.map(q=>q.group));
 const options=['all',...Object.keys(groups).filter(g=>g!=='all'&&availableGroups.has(g))];
 if(availableGroups.has('estructura'))options.push('estructura');
 $('#quizGroup').innerHTML=options.map(g=>`<option value="${g}">${quizGroupLabel(g)}</option>`).join('');
 $('#quizGroup').value=options.includes(previous)?previous:'all';
 $('#quizOfficialSettings').hidden=bank!=='iaap';
 updateQuizSetup();
}

function quizPool(bank,ignoreGroup=false){
 const group=ignoreGroup?'all':$('#quizGroup').value;
 const reserves=$('#quizIncludeReserves').checked;
 return quizBanks[bank].items.filter(q=>(group==='all'||q.group===group)&&(!q.reserve||reserves));
}

function updateQuizSetup(){
 const bank=$('#quizBank').value;
 const definition=quizBanks[bank];
 const amount=quizPool(bank).length;
 const misses=saved[definition.wrongKey];
 const availableMisses=quizPool(bank,true).filter(q=>misses.includes(q.id)).length;
 const result=saved[definition.resultKey];
 $('#quizAvailable').textContent=amount+' preguntas · orden aleatorio · corrección después de cada respuesta';
 $('#startQuiz').disabled=!amount;
 $('#repeatWrong').hidden=!availableMisses;
 $('#quizHistory').textContent=result?'Último test de este banco: '+result.score+' / '+result.total+' · Fallos pendientes: '+availableMisses+'.':'';
}

function startQuiz(failures=false){
 const bank=$('#quizBank').value;
 const pool=quizPool(bank,failures);
 const selected=failures?pool.filter(q=>saved[quizBanks[bank].wrongKey].includes(q.id)):pool;
 if(!selected.length)return;
 activeQuizBank=bank;
 quizQueue=shuffled(selected);
 quizIndex=0;quizScore=0;quizWrong=[];quizAnswered=false;
 $('#quizSetup').hidden=true;$('#quizContent').hidden=false;
 renderQuestion();
}

function renderQuestion(){
 if(quizIndex>=quizQueue.length){finishQuiz();return}
 quizAnswered=false;
 const q=quizQueue[quizIndex];
 const origin=q.exam?`<span class="quiz-source">IAAP · ${esc(q.exam.name)} · ${q.reserve?'Reserva':'Pregunta'} ${q.number}<br>${esc(q.exam.date)}</span>`:'';
 $('#quizContent').innerHTML=`<div class="practice-top"><span>Pregunta ${quizIndex+1} de ${quizQueue.length}</span><span>${quizScore} aciertos</span></div><article class="quiz-card"><span class="ref">${quizGroupLabel(q.group)}</span>${origin}<h3>${esc(q.prompt)}</h3><div class="answers">${q.options.map((a,i)=>`<button class="answer" data-answer="${i}"><span class="letter" aria-hidden="true">${'ABCD'[i]}</span><span>${esc(a)}</span></button>`).join('')}</div><div class="feedback" id="feedback" role="status" hidden></div><div class="next-row"><button class="primary" id="nextQuestion" hidden>${quizIndex+1===quizQueue.length?'Ver resultado':'Siguiente pregunta →'}</button></div></article>`;
 $$('[data-answer]').forEach(b=>b.onclick=()=>answerQuestion(Number(b.dataset.answer)));
 $('#nextQuestion').onclick=()=>{quizIndex++;renderQuestion()};
}

function answerQuestion(chosen){
 if(quizAnswered)return;
 quizAnswered=true;
 const q=quizQueue[quizIndex],right=chosen===q.correct;
 if(right)quizScore++;else quizWrong.push(q.id);
 $$('[data-answer]').forEach(b=>{
  b.disabled=true;
  if(Number(b.dataset.answer)===q.correct)b.classList.add('right');
  else if(Number(b.dataset.answer)===chosen)b.classList.add('wrong');
 });
 const articleLink=refButton(q.ref,q.article==='estructura'?'Volver al temario':'Repasar el artículo '+q.ref);
 const sourceLinks=q.exam?`<div class="quiz-source-links">${examSourceLink(q.exam.url,q.page,'Pregunta original · pág. '+q.page)}${examSourceLink(q.exam.keyUrl,q.exam.keyPage,'Plantilla oficial · '+q.letter)}</div>`:'';
 $('#feedback').hidden=false;
 $('#feedback').innerHTML=`<b>${right?'✓ Correcto':'Esta conviene repasarla'}</b><p>${right?'':'Respuesta correcta: <strong>'+(q.exam?q.letter+'. ':'')+esc(q.options[q.correct])+'</strong>. '}${esc(q.explanation)}</p>${articleLink}${sourceLinks}`;
 $('#nextQuestion').hidden=false;$('#nextQuestion').focus({preventScroll:true});
}

function finishQuiz(){
 const definition=quizBanks[activeQuizBank];
 saved[definition.wrongKey]=[...quizWrong];
 saved[definition.resultKey]={score:quizScore,total:quizQueue.length};
 persist();updateQuizSetup();
 const misses=quizQueue.filter(q=>quizWrong.includes(q.id));
 $('#quizContent').innerHTML=`<div class="session-end"><p class="eyebrow">Test terminado · ${activeQuizBank==='iaap'?'Exámenes IAAP':'Preguntas del cuaderno'}</p><h3>${quizWrong.length?'Ya sabes qué merece otra vuelta':'Has resuelto todas las preguntas'}</h3><span class="score">${quizScore} / ${quizQueue.length}</span><p>${quizWrong.length?'Repasa los artículos de los fallos y vuelve a intentarlo.':'Puedes cambiar de apartado o volver a las tarjetas.'}</p>${misses.length?`<div class="wrong-list">${misses.map(q=>`<button data-article="${esc(q.ref)}">${esc(q.prompt)} · ${q.article==='estructura'?'Estructura':'Art. '+esc(q.ref)}${q.exam?' · IAAP '+q.number:''}</button>`).join('')}</div><button class="primary" id="retrySession">Repetir estos fallos</button> `:''}<button id="newQuiz">Elegir otro test</button></div>`;
 if($('#retrySession'))$('#retrySession').onclick=()=>startQuiz(true);
 $('#newQuiz').onclick=()=>{$('#quizSetup').hidden=false;$('#quizContent').hidden=true};
}
function renderStories(){$('#storyContent').innerHTML=stories.map(s=>`<article class="story"><span class="ref">${esc(s.ref)}</span><h3>${esc(s.title)}</h3><div class="scene" aria-hidden="true">${s.scene}</div><div class="pegs">${s.pegs.map(p=>'<span class="peg">'+esc(p)+'</span>').join('')}</div><p>${esc(s.text)}</p><p class="decode"><b>Decodifica.</b> ${esc(s.key)}</p><details class="recall"><summary>${esc(s.ask)}</summary><p>${esc(s.answer)}</p></details></article>`).join('')}
function renderSources(){$('#gallery').innerHTML=sourcePages.map((p,i)=>`<button class="page-thumb" data-page="${p}"><img src="estatuto-assets/pagina-${p}.jpg" loading="lazy" alt="Vista de la página ${p} del PDF"><b>Página ${p}</b><small>${pageLabels[i]}</small></button>`).join('')}
let currentPage=0;function showPage(p){currentPage=sourcePages.indexOf(p);if(currentPage<0)return;updatePage();if(!$('#pageDialog').open)$('#pageDialog').showModal()}
function updatePage(){const p=sourcePages[currentPage];$('#pageTitle').textContent='PDF · Página '+p+' / '+pageLabels[currentPage];$('#pageImage').src='estatuto-assets/pagina-'+p+'.jpg';$('#pageImage').alt='Página '+p+' del documento LEGISLACION BOMBEROS (2).pdf';$('#fullPageLink').href=$('#pageImage').src;$('#prevPage').disabled=currentPage===0;$('#nextPage').disabled=currentPage===sourcePages.length-1;$('#pageDialog').scrollTop=0}
function showTab(id){$$('.tab').forEach(t=>{const selected=t.dataset.tab===id;t.setAttribute('aria-selected',selected);t.tabIndex=selected?0:-1});$$('.panel').forEach(p=>p.hidden=p.id!==id);if(id==='flashcards'&&!flashQueue.length)resetFlash();if(id==='quiz')updateQuizSetup();$('#main').scrollIntoView({block:'start',behavior:'instant'})}
$$('.tab').forEach(t=>{t.onclick=()=>showTab(t.dataset.tab);t.onkeydown=e=>{const tabs=$$('.tab');let i=tabs.indexOf(t);if(e.key==='ArrowRight')i=(i+1)%tabs.length;else if(e.key==='ArrowLeft')i=(i-1+tabs.length)%tabs.length;else if(e.key==='Home')i=0;else if(e.key==='End')i=tabs.length-1;else return;e.preventDefault();tabs[i].focus();showTab(tabs[i].dataset.tab)}});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.done){const id=b.dataset.done;saved.done=saved.done.includes(id)?saved.done.filter(x=>x!==id):[...saved.done,id];persist();updateProgress()}if(b.dataset.page)showPage(Number(b.dataset.page));if(b.dataset.article)openArticle(b.dataset.article)});
$('#toc').addEventListener('click',e=>{if(e.target.closest('a')){$('#studyGroup').value='all';$('#studySearch').value='';filterStudy()}});$('#studySearch').addEventListener('input',filterStudy);$('#studyGroup').addEventListener('change',filterStudy);$('#clearSearch').onclick=()=>{$('#studyGroup').value='all';$('#studySearch').value='';filterStudy();$('#studySearch').focus()};$('#flashGroup').onchange=()=>resetFlash();$('#onlyDue').onchange=()=>resetFlash();$('#shuffleCards').onclick=()=>resetFlash(true);$('#quizBank').onchange=configureQuizBank;$('#quizGroup').onchange=updateQuizSetup;$('#quizIncludeReserves').onchange=updateQuizSetup;$('#startQuiz').onclick=()=>startQuiz();$('#repeatWrong').onclick=()=>startQuiz(true);$('#printButton').onclick=()=>window.print();$('#closePage').onclick=()=>$('#pageDialog').close();$('#prevPage').onclick=()=>{if(currentPage>0){currentPage--;updatePage()}};$('#nextPage').onclick=()=>{if(currentPage<sourcePages.length-1){currentPage++;updatePage()}};

const examTopics={estructura:'Estructura, títulos y ley de aprobación','1':'Identidad y denominación','5':'Sede de las instituciones','6':'Organización territorial','7':'Condición política de asturiano','9':'Derechos y objetivos institucionales','22':'Órganos institucionales','23':'Funciones de la Junta General','24':'Competencias de la Junta General','24 bis':'Delegación legislativa','25':'Elecciones, mandato y disolución','27':'Sesiones de la Junta','29':'Pleno y Comisiones','31':'Iniciativa legislativa','32':'Presidente: investidura, nombramiento y representación','35':'Moción de censura','35 bis':'Responsabilidad penal y civil','35 ter':'Sindicatura de Cuentas','35 quater':'Consejo Consultivo'};
const ordinaryExamQuestions=officialExams.flatMap(e=>e.questions.filter(q=>!q.reserve));
const reserveExamCount=officialExams.reduce((n,e)=>n+e.questions.filter(q=>q.reserve).length,0);
const examQuestionCount=officialExams.reduce((n,e)=>n+e.questions.length,0);
function examArticleLabel(ref){return ref==='estructura'?'Estructura y alcance':'Art. '+ref}
function examSourceLink(url,page,label){return `<a href="${esc(url+'#page='+page)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`}
function renderExamResearch(){
 const counts=ordinaryExamQuestions.reduce((acc,q)=>{acc[q.article]=(acc[q.article]||0)+1;return acc},{});
 const ranked=Object.entries(counts).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'es',{numeric:true}));
 const firefighterCount=officialExams.filter(e=>e.kind==='bomberos').length;
 const recentCount=officialExams.filter(e=>e.year>=2025).length;
 $('#examSummary').innerHTML=[[officialExams.length,'cuestionarios oficiales'],[ordinaryExamQuestions.length,'preguntas ordinarias'],[reserveExamCount,'preguntas de reserva'],[firefighterCount,'cuestionarios de bomberos'],[recentCount,'procesos con pruebas o plantillas de 2025–2026']].map(([n,label])=>`<div class="quick-card"><span class="value">${n}</span><p>${esc(label)}</p></div>`).join('');
 $('#examRanking').innerHTML=ranked.map(([ref,count])=>`<tr><th scope="row">${esc(examArticleLabel(ref))}<br><span class="small">${esc(examTopics[ref])}</span></th><td class="exam-count">${count}</td><td><button class="text-btn" data-exam-filter="${esc(ref)}">Ver preguntas</button></td></tr>`).join('');
 const refs=[...new Set(officialExams.flatMap(e=>e.questions.map(q=>q.article)))].sort((a,b)=>a.localeCompare(b,'es',{numeric:true}));
 $('#examArticle').innerHTML='<option value="all">Todos los artículos</option>'+refs.map(ref=>`<option value="${esc(ref)}">${esc(examArticleLabel(ref))} · ${esc(examTopics[ref])}</option>`).join('');
 renderExamQuestions();
}
function renderExamQuestions(){
 const kind=$('#examKind').value,ref=$('#examArticle').value,showReserves=$('#examReserves').checked;
 let visible=0,sourceCount=0;
 const ordered=[...officialExams].sort((a,b)=>(b.kind==='bomberos')-(a.kind==='bomberos')||b.year-a.year);
 $('#examList').innerHTML=ordered.map(exam=>{
  if(kind!=='all'&&exam.kind!==kind)return '';
  const list=exam.questions.filter(q=>(ref==='all'||q.article===ref)&&(showReserves||!q.reserve));
  if(!list.length)return '';
  visible+=list.length;sourceCount++;
  return `<article class="exam-source"><h3>${esc(exam.name)}</h3><p class="small">${esc(exam.date)}</p><div class="exam-links">${examSourceLink(exam.url,1,'Cuestionario oficial')}${examSourceLink(exam.keyUrl,exam.keyPage,'Plantilla oficial')}</div>${list.map(q=>`<details class="exam-question"><summary><span class="ref ${q.reserve?'exam-reserve':''}">${q.reserve?'Reserva':'Pregunta'} ${q.number} · ${esc(examArticleLabel(q.article))}</span>${esc(q.prompt)}</summary><div class="exam-answer"><b>Respuesta ${q.letter} de la plantilla original</b><p>${esc(q.answer)}</p>${q.article==='estructura'?refButton('1','Volver al temario'):refButton(q.article,'Repasar el artículo')}<div class="exam-links">${examSourceLink(exam.url,q.page,'Ver la pregunta original · pág. '+q.page)}${examSourceLink(exam.keyUrl,exam.keyPage,'Comprobar la plantilla')}</div></div></details>`).join('')}</article>`;
 }).join('')||'<p class="exam-empty">No hay preguntas de la selección con esos filtros.</p>';
 $('#examResult').textContent=visible+' de '+examQuestionCount+' preguntas · '+sourceCount+' cuestionarios';
}
$('#examRanking').addEventListener('click',e=>{const b=e.target.closest('[data-exam-filter]');if(!b)return;$('#examKind').value='all';$('#examArticle').value=b.dataset.examFilter;renderExamQuestions();$('#examArticle').focus();$('#examArticle').scrollIntoView({block:'center',behavior:'smooth'})});
$('#examKind').addEventListener('change',renderExamQuestions);$('#examArticle').addEventListener('change',renderExamQuestions);$('#examReserves').addEventListener('change',renderExamQuestions);
renderStudy();renderQuick();renderStories();renderSources();resetFlash();configureQuizBank();persist();renderExamResearch();
