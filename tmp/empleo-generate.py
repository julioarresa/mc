import json
import os
import pathlib
import re

from bs4 import BeautifulSoup

root = pathlib.Path.cwd()
temp = pathlib.Path(os.environ['TEMP'])
source = temp / 'mc-empleo'
catalog = json.loads((temp / 'mc-iaap-estatuto' / 'catalog.json').read_text(encoding='utf-8-sig'))
law_url = 'https://www.boe.es/buscar/act.php?id=BOE-A-2023-10348&tn=1'
trebep_url = 'https://www.boe.es/buscar/act.php?id=BOE-A-2015-11719&tn=1'
bopa2013 = 'https://www.asturias.es/bopa/2013/05/03/2013-08415.pdf'
bopa2016_a = 'https://www.asturias.es/bopa/2016/01/29/2016-00860.pdf'
bopa2016_b = 'https://www.asturias.es/bopa/2016/01/29/2016-00859.pdf'
bopa2019 = 'https://www.asturias.es/bopa/2019/05/27/2019-05402.pdf'
instrucciones2018 = 'https://www.asturias.es/bopa/2018/09/12/2018-09093.pdf'
lactancia2019 = 'https://www.asturias.es/documents/217090/1006571/20191023_criterio_permiso_lactancia.pdf/4c934ee4-dbf3-3f3f-7061-859649e6f5e9?t=1664441133706'
rdl2026 = 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24700'
rd1060 = 'https://www.boe.es/eli/es/rd/2022/12/27/1060'
docentes2024 = 'https://www.asturias.es/bopa/2024/01/05/2024-00024.pdf'


def link(label, url):
    return {'label': label, 'url': url}


groups = [
    ('clases', 'Título II · Clases de empleados públicos', 'Arts. 4–10'),
    ('derechos', 'Título VIII · Derechos y evaluación', 'Arts. 98–100'),
    ('carrera', 'Título VIII · Carrera profesional', 'Arts. 101–111'),
    ('retribuciones', 'Título VIII · Retribuciones', 'Arts. 112–120'),
    ('negociacion', 'Título VIII · Negociación y representación', 'Arts. 121–130'),
    ('tiempo', 'Título VIII · Jornada, permisos y vacaciones', 'Arts. 131–136'),
    ('deberes', 'Título VIII · Deberes y código de conducta', 'Arts. 137–139'),
    ('jornada', 'Acuerdo de 24/05/2019 · Jornada y horario', 'BOPA 27/05/2019'),
    ('acuerdos', 'Acuerdo de 30/04/2013 y modificaciones de 2016', 'Vacaciones, permisos y ausencias'),
]


def group_for(number):
    return next(key for last, key in [(10,'clases'),(100,'derechos'),(111,'carrera'),(120,'retribuciones'),(130,'negociacion'),(136,'tiempo'),(139,'deberes')] if number <= last)


summary = {int(line.split('|',1)[0]):line.split('|',1)[1] for line in (root/'tmp/empleo-resumen.txt').read_text(encoding='utf-8').splitlines()}
soup = BeautifulSoup((source/'law.html').read_text(encoding='utf-8'), 'html.parser')
units = []
for heading in soup.select('div.bloque h5.articulo'):
    match = re.match(r'Artículo (\d+)\.\s*(.*)', heading.get_text(' ',strip=True))
    if not match or int(match[1]) not in summary:
        continue
    n = int(match[1])
    paragraphs = [' '.join(p.get_text().split()) for p in heading.parent.select('p.parrafo,p.parrafo_2')]
    assert paragraphs, n
    units.append({'id': 'a'+str(n), 'group':group_for(n), 'label':f'Artículo {n}', 'title':match[2].rstrip('.'), 'summary':summary[n], 'paragraphs':paragraphs, 'links':[link('Texto consolidado del BOE',law_url+'#'+heading.parent['id'])]})
assert len(units) == 49
basic_references = {
    'a6':[(10,'Funcionarios interinos')], 'a98':[(14,'Derechos individuales'),(15,'Derechos de ejercicio colectivo')],
    'a128':[(39,'Órganos de representación'),(41,'Garantías y crédito horario')], 'a130':[(46,'Derecho de reunión')],
    'a133':[(48,'Permisos'),(49,'Conciliación y otros permisos')], 'a134':[(50,'Vacaciones')],
    'a137':[(52,'Deberes y código de conducta'),(53,'Principios éticos'),(54,'Principios de conducta')],
}
for unit in units:
    unit['links'].extend(link(f'TREBEP · art. {number}, {description}',trebep_url+f'#a{number}') for number,description in basic_references.get(unit['id'],[]))


def agreement(id, group, title, label, summary, paragraphs, links):
    units.append(dict(id=id,group=group,title=title,label=label,summary=summary,paragraphs=paragraphs,links=links))


agreement('jornada-2019','jornada','Jornada general, dedicación especial y horario','Acuerdo de 2019 · cláusulas 1.ª a 5.ª',
 'General: 35 h semanales, 1.519 h/año. Especial (específico B o C): 37,5 h semanales, 1.627,5 h/año. Fijo 9 a 14. Mañana variable 7:30–9:00 y 14:00–16:30; tarde 15:30–19:00 en módulos de 90 min.',[
 'Ámbito: funcionarios del Principado, organismos y entes (docentes fuera del calendario escolar incluidos); personal laboral del V Convenio, OSPA y convenios aplicables del SEPA.',
 'Cláusula 2.1: la jornada general se realiza normalmente los cinco primeros días de la semana en horario flexible. La parte fija comprende cinco horas diarias de 9:00 a 14:00. Cómputo semanal de la parte variable: 7:30–9:00, 14:00–16:30 y 15:30–19:00. Si se continúa de tarde, descanso mínimo de media hora para comer. Módulos mínimos de tarde de 1 h 30 min. Franjas modificables por necesidades de servicio acreditadas.',
 'Cláusula 2.2: especial dedicación, complemento específico B o C. Como máximo, 32,5 h semanales de mañana y el resto de tarde (módulos mínimos de 90 min). De junio a septiembre inclusive pueden realizarse hasta 35 h de mañana. Secretarías Generales Técnicas pueden organizar la tarde con criterios distintos por necesidades del servicio, motivadamente, a propuesta de jefaturas y previa negociación.',
 'Cláusula 2.3: los centros o servicios con regímenes distintos por peculiaridades de la actividad mantienen su régimen, adaptando el total de horas a los promedios semanales de 35 h o 37 h 30 min en dedicación especial. El horario general de oficina no describe necesariamente los turnos operativos del SEPA.',
 'Cláusulas 3.ª a 5.ª: quedan sin efecto disposiciones de acuerdos anteriores incompatibles; la regla transitoria de cómputo de 2019 corresponde exclusivamente a ese año. El acuerdo surte efectos desde su publicación en el BOPA (27/05/2019).'
 ],[link('Acuerdo oficial de jornada (BOPA, anexo págs. 5–7)',bopa2019+'#page=5')])

agreement('ambito-2013','acuerdos','Ámbito y reglas de horario','Acuerdo de 2013 · cláusulas 1.ª y 2.ª',
 'Régimen común sobre horario, vacaciones, permisos y ausencias, con particularidades de colectivos. Las cifras y franjas incompatibles de la cláusula 2.ª fueron sustituidas por el Acuerdo de 2019.',[
 'Cláusula 1.ª. Personal funcionario del Principado, organismos y entes, incluido docente que no trabaja en centros sujetos al calendario escolar. También personal laboral del V Convenio y determinados colectivos con reglas específicas.',
 'Personal de Justicia: vacaciones, permisos y justificación de ausencias. Personal docente de centros vinculados al calendario escolar: particularidades de su normativa específica y exclusión de las cláusulas 2.ª y 5.ª. Personal estatutario y funcionario sanitario: particularidades, exclusión de cláusula 2.ª. También colectivos laborales sanitarios relacionados y residentes sanitarios, con su régimen específico. Personal laboral de Servicios Tributarios: exclusión de cláusula 2.ª.',
 'La regulación vigente del horario general está en el Acuerdo de 2019: la cláusula 2.ª original establecía cifras de horario variable anteriores. Para examen, estudia las franjas y duración del acuerdo posterior.'
 ],[link('Acuerdo de 2013 (BOPA, págs. 2–3)',bopa2013+'#page=2'),link('Acuerdo de 2019, cláusulas 2.ª y 3.ª',bopa2019+'#page=5')])

agreement('reduccion','acuerdos','Reducciones de jornada','Acuerdo de 2013 · cláusula 3.ª',
 'Guarda y cuidados en los supuestos del acuerdo: reducción de 1/3 o 1/2 y 80 % o 60 % de retribuciones respectivamente. Jornada reducida voluntaria 9–14 con 75 % si compatible. Reducciones incompatibles entre sí.',[
 'Además de las reducciones de legislación básica, el apartado 1 establece una mejora retributiva por cuidado directo de menor de seis años, persona mayor con especial dedicación, persona con discapacidad sin actividad retribuida, cónyuge o familiar hasta segundo grado que no pueda valerse y no trabaje. Si varias personas del mismo centro generan derecho por el mismo causante, puede limitarse el ejercicio simultáneo por necesidades motivadas del servicio. La guarda legal general del TREBEP vigente alcanza a menores de doce años; sus demás supuestos de cuidado se rigen por el art. 48.h.',
 'Apartado 2: jornada de 9:00 a 14:00 continua e ininterrumpida, 75 % de retribuciones, previo informe favorable de Secretaría General Técnica u órgano equivalente. Excluye nivel 28 o superior, jefaturas de servicio y puestos o grado con complemento B o C.',
 'Personal sanitario: reducción entre un tercio y la mitad, reducción salarial proporcional, previo informe favorable y con exclusión de jefaturas, coordinación o supervisión (apartado 3). Tiene particularidades; no se aplica el apartado 2. Personal docente sujeto al calendario escolar: solo el apartado 1.',
 'Las reducciones son incompatibles. Información trimestral a representación del personal. Autoriza titular de Consejería y comunica a Dirección General de Función Pública; reglas específicas de autorización docente y sanitaria. Semana grande o fiestas patronales: reducción de una hora acomodada al servicio o fechas alternativas acordadas.'
 ],[link('Cláusula 3.ª (BOPA, págs. 3–4)',bopa2013+'#page=3'),link('TREBEP vigente · art. 48',trebep_url+'#a48')])

agreement('vacaciones','acuerdos','Vacaciones y antigüedad','Acuerdo de 2013 · cláusula 4.ª, modificado en 2016',
 '22 días hábiles de base. 15 años → 23; 20 → 24; 25 → 25; 30 → 26. Derechos desde el mes en que se cumple la antigüedad. Períodos de al menos 5 días hábiles consecutivos; hasta 5 días sueltos. Sábados inhábiles salvo adaptaciones.',[
 'La cláusula 4.1 remite a los días legales (22 hábiles, art. 50 TREBEP) o parte proporcional. La modificación 2016-00860 añade los cuatro escalones de antigüedad. Si no se completa el año efectivo, se redondea al alza la fracción inferior a un día, según reglas de servicios previstos y liquidación en caso de cese.',
 'Vacaciones dentro del año natural, al menos 5 días hábiles consecutivos por período, permitiendo hasta 5 independientes al año, con autorización e informe de jefatura salvo necesidades motivadas. Docentes con calendario escolar: su calendario específico y la excepción del apartado 5 modificado.',
 'IT, riesgo durante embarazo/lactancia y permisos correspondientes: se pueden reprogramar las vacaciones si coinciden y, cuando proceda, interrumpir las ya iniciadas. En IT, hasta 18 meses desde el final del año de origen. El art. 50 TREBEP protege las situaciones que regula incluso una vez finalizado el año natural, con límite de 18 meses. El acuerdo prevé disfrute pendiente inmediato e ininterrumpido al reincorporarse, salvo necesidades acreditadas.',
 'La regla general impide sustituir vacaciones por compensación económica; si se extingue la relación de servicios, se aplica la compensación de vacaciones devengadas no disfrutadas en los términos del art. 50.3 TREBEP y de la normativa aplicable.'
 ],[link('Cláusula 4.ª (BOPA, pág. 4)',bopa2013+'#page=4'),link('Modificación 2016-00860 (pág. 3)',bopa2016_a+'#page=3'),link('TREBEP vigente · art. 50',trebep_url+'#a50')])

agreement('calendario','acuerdos','Calendario vacacional y días de compensación','Acuerdo de 2013 · cláusula 5.ª',
 'Solicitudes antes del 1 de abril. Cambio por necesidades motivadas con menos de 3 meses: abono de gastos acreditados. Cierre preferente del centro entre 1 de junio y 30 de septiembre.',[
 'El calendario queda supeditado a necesidades del servicio. Si no hay acuerdo entre el personal sobre período y no existe sistema establecido, se sortea y se implanta rotación. Si el servicio obliga a vacaciones fuera de junio–septiembre, se garantiza disfrute en esos meses rotatoriamente cada dos años.',
 'Oficinas cerradas el 24 y 31 de diciembre con excepciones de servicios asistenciales y Registro General Central. Tratamiento de festivos para indemnizaciones y descansos. Si coinciden en sábado o domingo, el acuerdo reconoce compensación de dos días de descanso.',
 'Cuando alguna fiesta nacional no recuperable, no sustituible y retribuida o regional recaiga en sábado, como máximo un día compensatorio, con relación de servicios en la primera festividad de ese tipo del año. Disfrute en términos de asuntos particulares. Centros sanitarios: excepciones expresas de los apartados 3, 6, 7 y 8; disfrute preferente del 1/6 al 30/9.'
 ],[link('Cláusula 5.ª (BOPA, págs. 4–5)',bopa2013+'#page=4')])

agreement('permisos','acuerdos','Permisos retribuidos, asuntos particulares y conciliación','Acuerdo de 2013 · cláusula 6.ª, modificado en 2016',
 'Traslado domicilio: 1 día sin cambio de localidad, 2 con cambio. Asuntos particulares: 6 días básicos + 2 al sexto trienio + 1 por cada trienio desde el octavo. Cuidado por cáncer/enfermedad grave: reducción hasta 75 % si se acredita necesidad.',[
 'Cláusula 6.1: remite a legislación básica. Acuerdo reconoce 7 días hábiles para primer grado o 6 para segundo cuando fallecimiento, accidente o enfermedad grave ocurra fuera de península o territorio nacional. Deben aplicarse las condiciones mínimas de la legislación básica vigente que sean más favorables, incluidas las reformas de permisos de 2026. Traslado de domicilio 1 o 2 días según cambie o no de localidad.',
 'Asuntos particulares: seis días al año por art. 48.k TREBEP. Adicionales del acuerdo de 2016: dos al sexto trienio, ningún incremento nuevo en el séptimo y uno por cada trienio cumplido desde el octavo.',
 'La cláusula 6.1 bis introducida en 2016 permite que la reducción de jornada para cuidado de hijo con cáncer u otra enfermedad grave alcance el 75 % cuando se justifique conforme a sus criterios. Excepcionalmente, acumulación en jornadas completas por fases críticas, dificultad de desplazamiento hospitalario o conciliación para garantizar la finalidad.',
 'Cláusula 6.2: cirugía mayor ambulatoria de cónyuge o familiar de primer grado, un día (día de intervención o siguiente), ampliable otro por asistencia en reposo domiciliario, sin limitar los supuestos más favorables del TREBEP. Matrimonio o inscripción de padres, hijos y hermanos: día de celebración si el servicio lo permite. Tiempo indispensable para reproducción asistida dentro de jornada y coordinación o acompañamiento de hijos/acogidos con discapacidad. Circunstancias excepcionalmente graves: hasta cinco días hábiles estrictamente necesarios, informe de jefatura, justificación y agotamiento previo de vacaciones/permisos.',
 'Docentes sujetos a calendario escolar: la excepción de asuntos particulares de la cláusula 6.3 fue objeto de regulación específica posterior mediante Acuerdo de 2024. Las reglas sectoriales no deben confundirse con el régimen general.'
 ],[link('Cláusula 6.ª (BOPA, pág. 5)',bopa2013+'#page=5'),link('Modificación 2016-00860 (pág. 3)',bopa2016_a+'#page=3'),link('TREBEP vigente · arts. 48–49',trebep_url+'#a48'),link('Acuerdo de 2024 para personal docente',docentes2024)])

agreement('permisos-basicos','acuerdos','Permisos de la legislación básica vigente','Remisión de arts. 133–135 y cláusula 6.ª',
 'Desde el 26/11/2026 rige la reforma del RDL 42/2026. Duelo: 10 días hábiles por cónyuge, pareja de hecho o primer grado de consanguinidad. Nacimiento/adopción: 20 semanas por persona (34 en monoparentalidad).',[
 'Art. 48.a TREBEP: accidente o enfermedad graves, hospitalización o intervención sin hospitalización con reposo: 5 días hábiles para cónyuge, pareja de hecho, primer grado de consanguinidad o afinidad y conviviente que requiera cuidado efectivo; 4 para familiares de segundo grado.',
 'Art. 48.a bis: duelo de cónyuge, pareja de hecho o primer grado de consanguinidad, 10 días hábiles; primer grado de afinidad y segundo de consanguinidad o afinidad, 3 días hábiles en la misma localidad y 5 en distinta. Inicio dentro de las cuatro semanas posteriores al fallecimiento; disfrute discontinuo si necesidades del servicio permiten.',
 'Art. 48: exámenes finales y pruebas definitivas en días de celebración; exámenes prenatales y trámites preceptivos de adopción en tiempo indispensable; lactancia de menor de 12 meses una hora divisible (u opciones legales de reducción/acumulación); nacimiento prematuro con hospitalización, hasta 2 h de ausencia retribuida y hasta 2 h de reducción proporcional; guarda legal menor de 12 años y demás cuidadores previstos; familiar de primer grado por enfermedad muy grave, reducción retribuida hasta 50 % y máximo un mes; deber inexcusable, seis días de asuntos particulares, quince días por matrimonio/pareja formalizada, actos preparatorios de donación de órganos/tejidos y día de prestación de ayuda para morir en los supuestos legales.',
 'Art. 49: nacimiento, adopción, guarda o acogimiento: 20 semanas por titular (34 si una sola persona progenitora/adoptante/guardadora/acogedora). Distribución de 6 obligatorias + 11 hasta 12 meses + 3 hasta que cumpla 8 años (monoparental: 6 + 22 + 6), ampliaciones y reglas del artículo. Permiso parental no retribuido hasta 8 semanas hasta los 8 años. Permisos por violencia de género/sexual, cuidado de hijo con cáncer u otra enfermedad grave, y víctimas del terrorismo y familiares con requisitos del artículo vigente.',
 'La norma estatal básica modificada se indica para interpretar las remisiones del temario; los acuerdos autonómicos siguen aportando sus mejoras y particularidades compatibles. Las preguntas con respuestas antiguas incompatibles con la reforma se excluyen del banco de examen.'
 ],[link('TREBEP vigente · art. 48',trebep_url+'#a48'),link('TREBEP vigente · art. 49',trebep_url+'#a49'),link('Real Decreto-ley 42/2026',rdl2026)])

agreement('sin-sueldo','acuerdos','Permisos no retribuidos','Acuerdo de 2013 · cláusula 7.ª',
 'Permiso sin sueldo general: al menos 1 año de servicios, entre 10 días y 10 meses, máximo acumulado de 12 meses cada 2 años. Concesión dentro del mes siguiente a solicitud si necesidades permiten.',[
 'Durante el permiso sin sueldo se mantiene el alta especial en el régimen de previsión social; el tiempo cuenta como servicio efectivo a efectos de antigüedad.',
 'Hasta un año: enfermedad grave/irreversible del cónyuge que exige atención continuada y debidamente acreditada; estudios oficiales o especialización relacionados con puesto; tratamientos de adicciones en internamiento habilitado/reconocido.',
 'Cuidado de hijos menores de 12 años que por prescripción médica no puedan asistir al colegio: hasta cinco días al año mientras dure la circunstancia. Funcionario en prácticas por proceso selectivo: permiso durante prácticas o curso selectivo. Perfeccionamiento profesional: hasta tres meses al año si servicio y organización lo permiten.',
 'Docentes vinculados a calendario escolar: régimen específico de instrucciones para el apartado 1.'
 ],[link('Cláusula 7.ª (BOPA, pág. 6)',bopa2013+'#page=6')])

agreement('reglas-permisos','acuerdos','Cómputo, disfrute y lactancia','Acuerdo de 2013 · cláusula 8.ª, modificado en 2016',
 'Asuntos particulares proporcionales con redondeo al alza desde medio día si ya hay derecho al primero. Cambio autorizado con menos de una semana por necesidades motivadas: abono de gastos acreditados. Si servicio impide disfrute anual: primer trimestre siguiente.',[
 'Personal temporal: puede acumular servicios del mismo año en distintas Consejerías/organismos para el redondeo después de generar derecho al primer día. Los asuntos particulares pueden acumularse a vacaciones, según las reglas operativas aplicables. Autorización de Secretaría General Técnica u órgano asimilado e informe de jefatura.',
 'Deber inexcusable: citaciones judiciales/administrativas, trámites de adopción, certificados, registros y notarías, plenos y comisiones de miembros de órganos municipales, tutorías escolares de hijos/acogidos y acompañamientos sanitarios o trámites previstos de familiares con discapacidad hasta segundo grado, además de asistencia médica de hijos menores, siempre que no puedan hacerse fuera de jornada.',
 'Matrimonio o inscripción equivalente de pareja: quince días naturales, disfrute anterior o posterior, continuo o partido; si hecho causante no laborable, comienza el primer día laborable. Se pueden acumular a vacaciones. Incompatibilidad por ambas causas para los mismos miembros de la pareja. Se aplica asimismo la formalización de pareja de hecho prevista en la legislación básica vigente.',
 'Lactancia: el apartado 7 incorporado en 2016 regula elección de modalidad y regularización retributiva si se disfrutó acumuladamente y cesa antes de completar jornadas. Su anterior limitación a un único progenitor cuando ambos trabajen está superada por el art. 48.f TREBEP y el criterio autonómico de 23/10/2019: cada titular tiene un derecho individual intransferible. Se mantiene la regularización cuando proceda.',
 'La cláusula 8.6 excluye el apartado 1 del personal docente vinculado al calendario escolar, sin perjuicio de sus disposiciones específicas posteriores.'
 ],[link('Cláusula 8.ª (BOPA, págs. 6–7)',bopa2013+'#page=6'),link('Modificación 2016-00860 (pág. 3)',bopa2016_a+'#page=3'),link('Criterio autonómico sobre lactancia (2019)',lactancia2019),link('TREBEP · art. 48.f',trebep_url+'#a48')])

agreement('ausencias','acuerdos','Justificación de ausencias e incapacidad temporal','Acuerdo de 2013 · cláusula 9.ª, modificado en 2016',
 'Registrar entradas/salidas y justificar siempre. Enfermedad sin IT: cuatro días exentos de descuento por año, máximo tres consecutivos, justificante de asistencia médica. IT: complemento al 100 % según art. 136 Ley 2/2023.',[
 'Ausencia injustificada o impuntualidad: deducción proporcional. Enfermedad, IT o fuerza mayor: aviso inmediato a SGT o superior y ulterior justificación; personal sanitario, comunicación previa al inicio de jornada.',
 'Enfermedad sobrevenida una vez comenzada la jornada que impida completarla: ausencia justificada. Citas médicas, pruebas o tratamientos: tiempo efectivo si se limita al necesario y se aporta justificante de asistencia y hora. Intervención invasiva, cirugía mayor ambulatoria o hospital de día sin IT: ausencia de jornada justificada con justificante, incluidos días previos/posteriores derivados directamente de la intervención.',
 'Cláusula 9.7: otras ausencias por enfermedad o accidente sin IT pueden comportar descuento del 50 % de retribuciones diarias fijas; excepción de 4 días al año, solo 3 consecutivos. La modificación 2016-00859 exige justificante de asistencia al médico y remite desde cuarto día consecutivo a la regla de IT. La instrucción de 2018 permite un único justificante para 2 o 3 días consecutivos.',
 'Cláusula 9.8: justificar IT según el régimen de Seguridad Social aplicable. La modificación de 2016 añadía deducción por incumplir la obligación de entregar parte de baja cuando fuera exigible. Desde 1/4/2023, en el régimen general, se eliminó la obligación personal de entregar partes a la empresa y se transmiten electrónicamente. Se distingue de la obligación de avisar y justificar ausencias sin IT. El art. 136 de la Ley 2/2023 garantiza el complemento de IT desde primer día hasta el 100 % de retribuciones fijas conforme a sus apartados.'
 ],[link('Cláusula 9.ª (BOPA, pág. 7)',bopa2013+'#page=7'),link('Modificación 2016-00859 (pág. 2)',bopa2016_b+'#page=2'),link('Instrucciones autonómicas de 2018',instrucciones2018),link('RD 1060/2022, comunicación de partes',rd1060)])


sources = [
 link('Bases de la convocatoria · BOPA 11/12/2026, anexo I, pág. 14','https://www.asturias.es/bopa/2026/12/11/2026-10156.pdf#page=14'),
 link('Ley 2/2023 de Empleo Público · BOE consolidado',law_url),
 link('Acuerdo de 24/05/2019, jornada general · BOPA 2019-05402',bopa2019),
 link('Acuerdo de 30/04/2013, horario, vacaciones, permisos y ausencias · BOPA 2013-08415',bopa2013),
 link('Acuerdo de 27/01/2016, modificación en vacaciones y permisos · BOPA 2016-00860',bopa2016_a),
 link('Acuerdo de 27/01/2016, justificación de ausencias · BOPA 2016-00859',bopa2016_b),
 link('TREBEP consolidado, legislación básica a la que remite la Ley 2/2023',trebep_url),
 link('Real Decreto-ley 42/2026, reforma de permisos',rdl2026),
 link('Instrucciones autonómicas de 2018',instrucciones2018),
 link('Criterio autonómico sobre lactancia (2019)',lactancia2019),
 link('Acuerdo específico de asuntos particulares del personal docente (2024)',docentes2024),
 link('Real Decreto 1060/2022, gestión de partes de IT',rd1060),
 link('Archivo oficial de cuestionarios IAAP','https://iaap.asturias.es/seleccion/consulta-de-modelo-de-examenes'),
]


def exam(name, date, key_page, key_id=None, key_label='Plantilla oficial IAAP'):
    return dict(name=name,date=date,keyPage=key_page,keyId=key_id,keyLabel=key_label)


exams = {
 '9':exam('Analista de laboratorio · grupo C','Conv. BOPA 30/07/2025 · 1.ª prueba · 2026',13,key_label='Plantilla definitiva'),
 '26':exam('Capataz · grupo C','Conv. BOPA 27/08/2025 · 1.ª prueba · 2026',14,key_label='Plantilla definitiva'),
 '49':exam('Auxiliar de enfermería · grupo D','Conv. BOPA 23/12/2024 · prueba única · 2025',21,key_label='Plantilla definitiva'),
 '63':exam('Auxiliar educador/a · grupo D','Conv. BOPA 23/12/2024 · prueba única · 2025',1,'64','Plantilla definitiva'),
 '89':exam('Cocinero/a ayudante · grupo D','Conv. BOPA 30/07/2025 · 1.ª prueba · 2026',15,key_label='Plantilla definitiva'),
 '104':exam('Oficial/a de oficio · familia agraria','Conv. BOPA 23/07/2025 · 1.ª prueba · 2026',15,key_label='Plantilla definitiva'),
 '134':exam('Ordenanza · grupo E','Conv. BOPA 08/11/2021 · prueba de 2022',16,key_label='Plantilla definitiva'),
 '242':exam('Cuerpo Administrativo C1 · modelo A','Conv. BOPA 24/12/2024 · 1.ª prueba · 2025',31,key_label='Plantilla definitiva'),
 '244':exam('Cuerpo Administrativo C1 · práctico','Conv. BOPA 24/12/2024 · 2.ª prueba · 2025',25),
 '250':exam('Guardas del Medio Natural · C1','Conv. BOPA 09/07/2018 · 1.ª prueba · 2019',21,key_label='Plantilla definitiva'),
 '282':exam('Cuerpo de Auxiliares · C2','Conv. BOPA 16/12/2021 · turno libre · plantilla 2023',31),
 '283':exam('Cuerpo de Servicios Generales · C2','Conv. BOPA 14/07/2025 · 1.ª prueba · 2026',21,key_label='Plantilla definitiva'),
 '139':exam('Titulado/a superior · Arqueología','Conv. BOPA 14/07/2025 · 1.ª prueba · 2026',23),
 '288':exam('Arquitectura técnica · A2','Estabilización · Conv. BOPA 29/12/2022 · 1.ª prueba',21,key_label='Plantilla definitiva'),
 '296':exam('Ayudantes de archivos, bibliotecas y museos · A2','Conv. BOPA 26/03/2025 · 1.ª prueba · 2026',16,key_label='Plantilla definitiva'),
 '297':exam('Cuerpo de Enfermería · A2','Conv. BOPA 23/12/2024 · 1.ª prueba',20,key_label='Plantilla definitiva'),
 '275':exam('Cuerpo Auxiliar · C2, estabilización','Conv. BOPA 29/12/2022 · prueba única · plantilla 20/03/2024',1,key_label='Plantilla definitiva'),
 '276':exam('Cuerpo Auxiliar · C2, discapacidad intelectual','Conv. BOPA 23/02/2022 · 2.ª parte · plantilla 18/12/2023',6,key_label='Plantilla definitiva'),
 '265':exam('Cuerpo de Auxiliares · C2, modelo A','Conv. BOPA 26/07/2018 · 1.ª prueba · 2019',34),
 '241':exam('Cuerpo Administrativo · C1, estabilización','Conv. BOPA 29/12/2022 · prueba única · 2024',1,key_label='Plantilla de respuestas ratificada el 29/02/2024'),
 '280':exam('Cuerpo de Oficios Especiales · Conductor/a Mecánico/a, C2','Conv. BOPA 29/12/2022 · prueba única · 2024',1,key_label='Plantilla provisional (respuesta contrastada con normativa vigente)'),
 '4':exam('Administrativo/a · personal laboral grupo C, estabilización','Conv. BOPA 29/12/2022 · prueba única · 2024',1,key_label='Plantilla de respuestas ratificada el 25/04/2024'),
}
by_id = {unit['id']:unit for unit in units}
official = []
for line in (root/'tmp/empleo-oficial.txt').read_text(encoding='utf-8').splitlines():
    exam_id,number,page,ref,letter,reserve,stem,options,explanation = line.split('|')
    source_info=exams[exam_id]
    options=options.split('~')
    assert 0<=ord(letter)-65<len(options),line
    official.append({'id':f'iaap-{exam_id}-{number}','exam':exam_id,'number':int(number),'page':int(page),'ref':ref,'group':by_id[ref]['group'],'question':stem,'options':options,'correct':ord(letter)-65,'reserve':reserve=='r','explanation':explanation})

own = []
for i,line in enumerate((root/'tmp/empleo-propio.txt').read_text(encoding='utf-8').splitlines(),1):
    ref,letter,stem,options,explanation=line.split('|')
    options=options.split('~')
    assert 0<=ord(letter)-65<len(options),line
    own.append({'id':f'propia-{i}','ref':ref,'group':by_id[ref]['group'],'question':stem,'options':options,'correct':ord(letter)-65,'explanation':explanation})

used_exams = {}
for e in dict.fromkeys(q['exam'] for q in official):
    info=exams[e].copy()
    info['url']=catalog[int(e)]['url']
    info['keyUrl']=catalog[int(info.pop('keyId') or e)]['url']
    if e=='275':
        info['keyUrl']='https://sede.asturias.es/bopa/disposiciones/FICHEROSSAC/148/2022/244314/1e5725127e1e3629c1b6319bb6bacc3e2b64567f.pdf'
    elif e=='241':
        info['keyUrl']='https://sede.asturias.es/bopa/disposiciones/FICHEROSSAC/148/2022/244283/f5dbde7678a78d3ea2ee21fc0378e364c09c3cc1.pdf'
        info['verificationUrl']='https://miprincipado.asturias.es/bopa/disposiciones/FICHEROSSAC/148/2022/244283/09384248e03783b114128858145ec313eb838cd7.pdf#page=28'
    elif e=='280':
        info['keyUrl']='https://sede.asturias.es/bopa/disposiciones/FICHEROSSAC/148/2022/244321/212c97da0bae3e47d7efcdc5f82df674a6d51b35.pdf'
    elif e=='4':
        info['keyUrl']='https://sede.asturias.es/bopa/disposiciones/FICHEROSSAC/148/2022/253606/e70cba7e2d8ad84ce88f6ee93c852ad035aa1d18.pdf'
        info['verificationUrl']='https://miprincipado.asturias.es/bopa/disposiciones/FICHEROSSAC/148/2022/253606/57de635d1e4edfababd638319a22898d3cc16068.pdf#page=8'
    used_exams[e]=info
assert len(official)==len({q['id'] for q in official})
data={'groups':[dict(id=k,title=t,range=r) for k,t,r in groups], 'units':units, 'sources':sources, 'officialExams':used_exams,'officialQuestions':official,'ownQuestions':own}
(root/'empleo-data.js').write_text('const EMPLEO_DATA = '+json.dumps(data,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
print('Units:',len(units),'Official:',len(official),'Sources:',len(used_exams),'Own:',len(own))
