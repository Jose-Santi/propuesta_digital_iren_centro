export interface Paciente {
  id: string;
  nombre: string;
  dni: string;
  fechaNacimiento: string;
  edad: number;
  procedencia: string;
  seguro: 'SIS' | 'ESSALUD' | 'PARTICULAR';
  nivelDigital: 'muy-bajo' | 'basico' | 'intermedio' | 'alto';
  rol: 'paciente' | 'cuidadora';
  pasoActualId: string;
  pasosCompletadosIds: string[];
  proximaCita: {
    fecha: string;
    servicio: string;
    documentos: string[];
    hora: string;
    ubicacion: string;
  } | null;
  descripcionBreve: string;
}

export const pacientes: Paciente[] = [
  {
    id: 'ana-torres',
    nombre: 'Ana Torres',
    dni: '12345678',
    fechaNacimiento: '12/03/1978',
    edad: 47,
    procedencia: 'Huancayo, Junín',
    seguro: 'SIS',
    nivelDigital: 'basico',
    rol: 'paciente',
    pasoActualId: 'consulta-ginecologia',
    pasosCompletadosIds: ['referencia-admision'],
    proximaCita: {
      fecha: '20 de junio de 2026',
      servicio: 'Ginecología Oncológica',
      hora: '9:00 AM',
      ubicacion: 'Consultorio 3 — Piso 1',
      documentos: ['DNI original', 'Hoja de referencia vigente', 'Resultados de PAP o biopsia previos'],
    },
    descripcionBreve: 'Recién referida — pendiente de primera consulta especializada',
  },
  {
    id: 'maria-quispe',
    nombre: 'María Quispe',
    dni: '87654321',
    fechaNacimiento: '05/09/1987',
    edad: 38,
    procedencia: 'Huancayo (zona urbana), Junín',
    seguro: 'SIS',
    nivelDigital: 'intermedio',
    rol: 'paciente',
    pasoActualId: 'examenes-preoperatorios',
    pasosCompletadosIds: ['referencia-admision', 'consulta-ginecologia', 'anatomia-patologica'],
    proximaCita: {
      fecha: '22 de junio de 2026',
      servicio: 'Laboratorio Clínico — Exámenes preoperatorios',
      hora: '7:30 AM',
      ubicacion: 'Admisión de Laboratorio — Planta baja',
      documentos: ['DNI original', 'Orden médica de exámenes', 'Ayunas de 8 horas'],
    },
    descripcionBreve: 'En evaluación preoperatoria — exámenes pendientes para cirugía',
  },
  {
    id: 'juana-radioterapia',
    nombre: 'Juana Huamán Palomino',
    dni: '09234561',
    fechaNacimiento: '17/06/1957',
    edad: 68,
    procedencia: 'Huancavelica (zona rural)',
    seguro: 'SIS',
    nivelDigital: 'muy-bajo',
    rol: 'paciente',
    pasoActualId: 'radioterapia',
    pasosCompletadosIds: [
      'referencia-admision',
      'consulta-ginecologia',
      'anatomia-patologica',
      'examenes-preoperatorios',
      'programacion-tratamiento',
      'cirugia-oncologica',
    ],
    proximaCita: {
      fecha: '19 de junio de 2026',
      servicio: 'Radioterapia — Sesión 8 de 25',
      hora: '11:00 AM',
      ubicacion: 'Departamento de Radioterapia — Piso 2',
      documentos: ['DNI original', 'Carné de citas de radioterapia'],
    },
    descripcionBreve: 'En tratamiento de radioterapia — sesión 8 de 25',
  },
  {
    id: 'lucia-cuidadora',
    nombre: 'Lucía Palomino Ríos',
    dni: '43891234',
    fechaNacimiento: '22/11/1980',
    edad: 45,
    procedencia: 'Huancayo, Junín',
    seguro: 'SIS',
    nivelDigital: 'intermedio',
    rol: 'cuidadora',
    pasoActualId: 'cirugia-oncologica',
    pasosCompletadosIds: [
      'referencia-admision',
      'consulta-ginecologia',
      'anatomia-patologica',
      'examenes-preoperatorios',
      'programacion-tratamiento',
    ],
    proximaCita: {
      fecha: '25 de junio de 2026',
      servicio: 'Cirugía Oncológica — Evaluación preoperatoria final',
      hora: '8:00 AM',
      ubicacion: 'Consultorio de Cirugía Oncológica — Piso 2',
      documentos: [
        'DNI original de la paciente',
        'Todos los resultados de exámenes preoperatorios',
        'Consentimiento informado firmado',
        'Riesgo cardiovascular y anestesiológico',
      ],
    },
    descripcionBreve: 'Cuidadora principal — acompaña a familiar en espera de cirugía',
  },
];
