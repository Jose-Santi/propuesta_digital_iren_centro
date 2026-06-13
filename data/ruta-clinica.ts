export interface PasoClinico {
  id: string;
  orden: number;
  titulo: string;
  tituloTecnico: string;
  icono: string;
  descripcion: string;
  quePasara: string;
  adondeIr: string;
  documentosRequeridos: string[];
  tiempoEstimado: string;
  consejoPaciente: string;
}

export const rutaClinica: PasoClinico[] = [
  {
    id: 'referencia-admision',
    orden: 1,
    titulo: 'Llegada y registro en el IREN',
    tituloTecnico: 'Referencia y Contrareferencia / Admisión',
    icono: 'ClipboardList',
    descripcion:
      'Es el primer paso al llegar al IREN Centro. Aquí validan tu hoja de referencia, crean tu historia clínica y te programan tu primera cita.',
    quePasara:
      'El personal de Admisión revisará tu hoja de referencia del hospital de origen. Si está completa, aceptarán tu referencia en el sistema REFCON y crearán tu historia clínica. Recibirás una cita para consulta.',
    adondeIr: 'Unidad de Referencias y Contrareferencias → Admisión — Planta baja, entrada principal',
    documentosRequeridos: [
      'DNI original',
      'Hoja de referencia vigente del establecimiento de salud de origen',
      'SIS vigente (verificar antes de ir)',
      'Resultados de exámenes previos si los tienes (PAP, biopsia, ecografía)',
    ],
    tiempoEstimado: '1 a 2 horas en el día de llegada',
    consejoPaciente:
      'Llega temprano. Si tu hoja de referencia tiene algún error, el personal te indicará cómo corregirla. No te desanimes si hay demora.',
  },
  {
    id: 'consulta-ginecologia',
    orden: 2,
    titulo: 'Consulta con la médica especialista',
    tituloTecnico: 'Consulta Externa — Ginecología Oncológica',
    icono: 'Stethoscope',
    descripcion:
      'La médica ginecóloga oncóloga te evaluará, revisará tus antecedentes y decidirá qué estudios necesitas para conocer mejor tu diagnóstico.',
    quePasara:
      'La médica especialista revisará tu historia clínica y los exámenes que traes. Te hará preguntas sobre tu salud. Al final, emitirá una orden con los estudios que necesitas (biopsia, imágenes u otros) y te explicará los siguientes pasos.',
    adondeIr: 'Consultorios Externos de Ginecología Oncológica — Piso 1',
    documentosRequeridos: [
      'DNI original',
      'Historia clínica del IREN (te la darán en Admisión)',
      'Todos los exámenes previos que tengas (PAP, biopsia, ecografía, tomografía)',
      'Hoja de referencia',
    ],
    tiempoEstimado: 'La consulta dura entre 20 y 40 minutos',
    consejoPaciente:
      'Puedes venir con un familiar o cuidador. Anota o graba (con permiso) lo que te explique la médica. Si no entiendes algo, pregunta sin miedo.',
  },
  {
    id: 'anatomia-patologica',
    orden: 3,
    titulo: 'Estudios para confirmar el diagnóstico',
    tituloTecnico: 'Anatomía Patológica / Patología Clínica (Laboratorio)',
    icono: 'FlaskConical',
    descripcion:
      'Se toman muestras de tejido (biopsia) o de células para analizarlas en el laboratorio y confirmar el diagnóstico con certeza.',
    quePasara:
      'Según lo que indique tu médica, irás a Anatomía Patológica para una biopsia o al Laboratorio para análisis de sangre u otras muestras. El personal te explicará cómo prepararte. Los resultados tardan algunos días.',
    adondeIr:
      'Anatomía Patológica (Piso 1, ala derecha) o Laboratorio Clínico (Planta baja, admisión de laboratorio)',
    documentosRequeridos: [
      'DNI original',
      'Orden médica emitida por tu ginecóloga oncóloga',
      'Voucher de conformidad del SIS (si aplica)',
      'Historia clínica del IREN',
    ],
    tiempoEstimado: 'Toma de muestra: 30 minutos. Resultados: 5 a 10 días hábiles',
    consejoPaciente:
      'Para los análisis de sangre debes venir en ayunas. Para la biopsia no es necesario. Guarda bien el comprobante que te den: lo necesitarás para recoger tus resultados.',
  },
  {
    id: 'examenes-preoperatorios',
    orden: 4,
    titulo: 'Exámenes para prepararte para el tratamiento',
    tituloTecnico: 'Exámenes Auxiliares / Diagnóstico por Imágenes / Evaluación Preoperatoria',
    icono: 'ScanLine',
    descripcion:
      'Son los estudios necesarios para que los médicos evalúen tu estado de salud general antes de iniciar cirugía o radioterapia. Incluyen análisis de sangre, radiografías, tomografías u otros.',
    quePasara:
      'Tu médica te dará órdenes para varios exámenes: análisis de laboratorio, imágenes (tomografía, resonancia o rayos X) y evaluaciones por otros especialistas (cardiología, anestesiología, neurología). Debes completar todos antes de que te programen el tratamiento.',
    adondeIr:
      'Laboratorio Clínico (planta baja) → Diagnóstico por Imágenes (Piso 1) → Consultorios de especialidades según orden médica',
    documentosRequeridos: [
      'DNI original',
      'Todas las órdenes médicas emitidas por tu ginecóloga y otros especialistas',
      'Historia clínica del IREN',
      'Ayunas si corresponde (te lo indicarán en cada servicio)',
    ],
    tiempoEstimado: '1 a 3 semanas (depende de la disponibilidad de cada servicio)',
    consejoPaciente:
      'Lleva una bolsa o folder para guardar todos los resultados. Pide a la enfermera o al personal de admisión que te diga en qué orden ir a cada servicio para no perder tiempo.',
  },
  {
    id: 'programacion-tratamiento',
    orden: 5,
    titulo: 'Programación de tu tratamiento',
    tituloTecnico: 'Consultorios Externos — Programación de Hospitalización y Tratamiento',
    icono: 'CalendarCheck',
    descripcion:
      'Con todos tus exámenes completos, la médica revisará los resultados, confirmará el plan de tratamiento (cirugía o radioterapia) y te dará la fecha de inicio.',
    quePasara:
      'Tu ginecóloga oncóloga revisará todos tus resultados. Si estás lista, emitirá la orden de hospitalización o de inicio de radioterapia con los documentos del preoperatorio. La enfermera coordinará con Admisión para asignarte fecha.',
    adondeIr: 'Consultorios Externos — Ginecología Oncológica (Piso 1) → Módulo I de Enfermería',
    documentosRequeridos: [
      'DNI original',
      'Todos los resultados de exámenes preoperatorios completos',
      'Historia clínica del IREN',
      'Orden de hospitalización (te la emite la médica en esta cita)',
      'Consentimiento informado (te lo explicarán y firmarás aquí)',
    ],
    tiempoEstimado: '1 a 2 semanas después de tener todos los exámenes completos',
    consejoPaciente:
      'Esta cita es clave: es cuando te confirman la fecha de tu cirugía o radioterapia. Si falta algún examen, díselo a la enfermera para que te oriente cómo completarlo rápido.',
  },
  {
    id: 'cirugia-oncologica',
    orden: 6,
    titulo: 'Cirugía',
    tituloTecnico: 'Centro Quirúrgico — Cirugía Ginecológica Oncológica',
    icono: 'Scissors',
    descripcion:
      'Es la operación que realizará el equipo de cirujanos especializados. Antes entrarás a una sala de preparación y después pasarás a recuperación.',
    quePasara:
      'Llegarás el día indicado en ayunas. En Admisión del Centro Quirúrgico verificarán tus documentos. Pasarás a la sala de inducción anestésica, luego a la sala de operaciones y finalmente a la Unidad de Recuperación Post-Anestésica (URPA) hasta que estés estable.',
    adondeIr: 'Centro Quirúrgico — Recepción/Admisión (Piso 2)',
    documentosRequeridos: [
      'DNI original',
      'Orden de hospitalización',
      'Consentimiento informado firmado',
      'Resultados de riesgo cardiovascular, anestesiológico y neurológico',
      'Receta de medicamentos indicados',
      'Ayunas desde la noche anterior (mínimo 8 horas)',
    ],
    tiempoEstimado: 'Hospitalización: 2 a 5 días dependiendo del tipo de cirugía',
    consejoPaciente:
      'Llega puntual el día de la cirugía. Un familiar puede acompañarte hasta la sala de espera. Traigan ropa cómoda y artículos de higiene personal para los días de hospitalización.',
  },
  {
    id: 'radioterapia',
    orden: 7,
    titulo: 'Radioterapia',
    tituloTecnico: 'Departamento de Radioterapia — Teleterapia / Braquiterapia',
    icono: 'Zap',
    descripcion:
      'Son sesiones de tratamiento con rayos especiales que atacan las células del cáncer. Se realizan varias veces por semana durante varias semanas.',
    quePasara:
      'Primero tendrás una evaluación clínica con el médico radioterapeuta, quien definirá el tipo de radioterapia (teleterapia o braquiterapia). Luego empezarán tus sesiones programadas. Cada sesión dura pocos minutos pero debes llegar a la hora indicada.',
    adondeIr: 'Departamento de Radioterapia — Piso 2',
    documentosRequeridos: [
      'DNI original',
      'Interconsulta o derivación de tu ginecóloga oncóloga',
      'Historia clínica del IREN',
      'Carné de citas de radioterapia (te lo entregarán al inicio)',
    ],
    tiempoEstimado: 'Entre 5 y 7 semanas (25 a 35 sesiones aproximadamente)',
    consejoPaciente:
      'Trata de venir siempre a la hora. Si un día no puedes asistir, avisa con anticipación para que no pierdan tu sesión. Viene acompañada si puedes.',
  },
  {
    id: 'seguimiento',
    orden: 8,
    titulo: 'Seguimiento y controles',
    tituloTecnico: 'Consulta de Seguimiento — Ginecología Oncológica / Medicina Oncológica',
    icono: 'HeartPulse',
    descripcion:
      'Después del tratamiento, tendrás citas periódicas para verificar que estés bien y detectar a tiempo cualquier cambio en tu salud.',
    quePasara:
      'Tu médica te citará cada cierto tiempo (cada 3 meses el primer año, luego cada 6 meses). En cada control revisará cómo te sientes, pedirá exámenes de control y ajustará tu seguimiento. Si tienes algún síntoma antes de la cita, debes avisar.',
    adondeIr: 'Consultorios Externos — Ginecología Oncológica o Medicina Oncológica (Piso 1)',
    documentosRequeridos: [
      'DNI original',
      'Historia clínica del IREN',
      'Resultados de exámenes de control solicitados en la cita anterior',
      'SIS vigente',
    ],
    tiempoEstimado: 'Cada 3 meses el primer año, luego cada 6 meses',
    consejoPaciente:
      'No dejes de venir a tus controles aunque te sientas bien. El seguimiento es parte esencial de tu tratamiento y protege tu salud a largo plazo.',
  },
];
