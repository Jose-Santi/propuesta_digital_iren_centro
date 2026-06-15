import type { Paciente } from '@/data/pacientes';
import { pacientes } from '@/data/pacientes';
import type { PasoClinico } from '@/data/ruta-clinica';
import { rutaClinica } from '@/data/ruta-clinica';
import type { Lang } from '@/lib/i18n';

type CitaPaciente = NonNullable<Paciente['proximaCita']>;
type PacienteTranslation = Partial<
  Pick<Paciente, 'procedencia' | 'descripcionBreve'>
> & {
  proximaCita?: Partial<CitaPaciente>;
};
type PasoTranslation = Partial<Omit<PasoClinico, 'id' | 'orden' | 'icono'>>;

const pacientesQu: Record<string, PacienteTranslation> = {
  'ana-torres': {
    procedencia: 'Huancayo, Junin',
    proximaCita: {
      fecha: '20/06/2026',
      servicio: 'Warmi oncologia hampiqwan consulta',
      hora: '9:00 AM',
      ubicacion: 'Consultorio 3 - 1 kaq piso',
      documentos: ['DNI originalnin', 'Referencia raphi vigente', 'PAP utaq biopsia ñawpaq resultadokuna'],
    },
    descripcionBreve: 'Musuq referidasqa - ñawpaq especialista consultapaq suyachkan',
  },
  'maria-quispe': {
    procedencia: 'Huancayo llaqta, Junin',
    proximaCita: {
      fecha: '22/06/2026',
      servicio: 'Laboratorio kliniku - Operacionpa ñawpaq examenakuna',
      hora: '7:30 AM',
      ubicacion: 'Laboratorio admision - ura planta',
      documentos: ['DNI originalnin', 'Hampiqpa examen ordennin', '8 horata mana mikuspa hamuy'],
    },
    descripcionBreve: 'Operacionpa ñawpaq qhawasqapi - cirugiapaq examenakuna faltachkan',
  },
  'juana-radioterapia': {
    procedencia: 'Huancavelica chakra llaqta',
    proximaCita: {
      fecha: '19/06/2026',
      servicio: 'Radioterapia - 8 kaq sesion 25manta',
      hora: '11:00 AM',
      ubicacion: 'Radioterapia wasin - 2 kaq piso',
      documentos: ['DNI originalnin', 'Radioterapia citakuna carnen'],
    },
    descripcionBreve: 'Radioterapia hampiypi - 8 kaq sesion 25manta',
  },
  'lucia-cuidadora': {
    procedencia: 'Huancayo, Junin',
    proximaCita: {
      fecha: '25/06/2026',
      servicio: 'Oncologia cirugia - Tukuy qhipa evaluacion',
      hora: '8:00 AM',
      ubicacion: 'Oncologia cirugia consultorio - 2 kaq piso',
      documentos: [
        'Unqusqa runapa DNI originalnin',
        'Tukuy operacionpa ñawpaq examen resultadokuna',
        'Consentimiento informado firmasqa',
        'Sunqu qhaway, anestesia qhaway hinaspa nervio qhaway',
      ],
    },
    descripcionBreve: 'Hatun yanapaq runa - ayllunwan cirugiapaq suyachkan',
  },
};

const rutaClinicaQu: Record<string, PasoTranslation> = {
  'referencia-admision': {
    titulo: 'IRENman chayay hinaspa qillqakuy',
    tituloTecnico: 'Referencia hinaspa kutichiy / Admision',
    descripcion:
      'Kaymi IREN Centroman chayaspa ñawpaq ruway. Kaypi referencia raphiykita qhawanku, historia klinikaykita kichanku, hinaspa ñawpaq citaykita churanku.',
    quePasara:
      'Admisionpi llamkaqkuna hospitalniykimanta referencia raphiykita qhawanku. Hunt’asqa kaptinqa REFCON sistemapi chaskinku, historia klinikaykita kichanku, hinaspa consultapaq citata qusunkiku.',
    adondeIr: 'Referencias hinaspa Contrareferencias unidad -> Admision - ura planta, hatun punku',
    documentosRequeridos: [
      'DNI originalnin',
      'Kawsachkan referencia raphi hampina wasiykimanta',
      'SIS kawsachkanchu chayta ñawpaqta qhaway',
      'Ñawpaq examen resultadokuna kaptinqa apamuy (PAP, biopsia, ecografia)',
    ],
    tiempoEstimado: 'Chayasqayki p’unchaypi 1 a 2 hora',
    consejoPaciente:
      'Tutamanta hamuy. Referencia raphiyki pantasqa kaptinqa, llamkaqkuna imayna allichanaykita willasunki. Suyay kaptinqapas ama llakikuychu.',
  },
  'consulta-ginecologia': {
    titulo: 'Yachaq hampiq warmiwan consulta',
    tituloTecnico: 'Hawa consulta - Warmi oncologia',
    descripcion:
      'Yachaq warmi oncologia hampiq qhawasunki, ñawpaq willakuykunata ñawinchanqa, hinaspa ima estudio necesitaykita ninqa diagnostico allinta yachanapaq.',
    quePasara:
      'Especialista hampiq historia klinikaykita hinaspa apamusqayki examenakunata qhawanqa. Saludniykimanta tapusunki. Tukupayninpi estudio ordenkunata qusunki (biopsia, imagenkuna utaq hukkunapas) hinaspa qatiq ruwaykunata willasunki.',
    adondeIr: 'Warmi oncologia hawa consultoriokuna - 1 kaq piso',
    documentosRequeridos: [
      'DNI originalnin',
      'IREN historia klinika (Admisionpi qusunkiku)',
      'Tukuy ñawpaq examenniykikuna (PAP, biopsia, ecografia, tomografia)',
      'Referencia raphi',
    ],
    tiempoEstimado: 'Consulta 20 a 40 minuto hina unayan',
    consejoPaciente:
      'Aylluyki utaq yanapaqniykiwan hamuyta atinki. Hampiq willasqanta qillqay utaq permiso kaptin grabay. Mana entiendenki chayqa, mana manchakuspa tapuy.',
  },
  'anatomia-patologica': {
    titulo: 'Diagnostico takyachinapaq estudiokuna',
    tituloTecnico: 'Anatomia patologica / Patologia klinika (Laboratorio)',
    descripcion:
      'Tejido utaq celula muestra hapinku laboratorio ukupi qhawanapaq, hinaspa diagnostico chiqaqta takyachinapaq.',
    quePasara:
      'Hampiq willasqanman hina Anatomia Patologicaman biopsiapaq utaq Laboratorioman yawar examenpaq rinki. Llamkaqkuna imayna preparakunaykita willasunki. Resultadokuna wakin p’unchaykunapi lloqsimun.',
    adondeIr: 'Anatomia Patologica (1 kaq piso, paña ladupi) utaq Laboratorio kliniku (ura planta)',
    documentosRequeridos: [
      'DNI originalnin',
      'Warmi oncologia hampiqpa ordennin',
      'SIS conformidad voucher kaptinqa',
      'IREN historia klinika',
    ],
    tiempoEstimado: 'Muestra hapikuy: 30 minuto. Resultadokuna: 5 a 10 llamkay p’unchay',
    consejoPaciente:
      'Yawar examenpaq mana mikuspa hamunayki kan. Biopsiapaq mana chaychu. Qusqanku comprobanteta allinta waqaychay, resultadokuna apaq kutinki chaypaq.',
  },
  'examenes-preoperatorios': {
    titulo: 'Hampiypaq preparakunapaq examenakuna',
    tituloTecnico: 'Yanapaq examenakuna / Imagen diagnostico / Operacionpa ñawpaq qhaway',
    descripcion:
      'Kay estudioykunaqa hampiqkuna saludniykita tukuyninpi qhawanankupaqmi, cirugia utaq radioterapia qallarinapaq. Yawar examen, radiografia, tomografia hinaspa hukkunata churakun.',
    quePasara:
      'Hampiqniyki achka examen ordenkunata qusunki: laboratorio, imagenkuna (tomografia, resonancia utaq rayos X) hinaspa huk especialista qhawaykuna. Tukuyta hunt’anayki kan hampiy programakunanpaq.',
    adondeIr: 'Laboratorio kliniku (ura planta) -> Imagen diagnostico (1 kaq piso) -> Especialidad consultoriokuna ordenman hina',
    documentosRequeridos: [
      'DNI originalnin',
      'Hampiqniyki hinaspa huk especialista qusqanku ordenkuna',
      'IREN historia klinika',
      'Mana mikuspa hamuy sichus nisunki chayqa',
    ],
    tiempoEstimado: '1 a 3 semana, servicio disponibilidadman hina',
    consejoPaciente:
      'Resultadokuna waqaychanapaq folder utaq bolsata apay. Enfermera utaq admisionpi llamkaqta tapuy mayqin ordenpi purinaykita mana pachata chinkachinaykipaq.',
  },
  'programacion-tratamiento': {
    titulo: 'Hampiyniyki programakuy',
    tituloTecnico: 'Hawa consultoriokuna - Hospitalizacion hinaspa hampiy programacion',
    descripcion:
      'Tukuy examen hunt’asqa kaptin, hampiq resultadokunata qhawanqa, hampiy plan (cirugia utaq radioterapia) takyachinqa, hinaspa qallariy p’unchayta qusunki.',
    quePasara:
      'Warmi oncologia hampiq tukuy resultadokunata qhawanqa. Listasqa kaptiki, hospitalizacion orden utaq radioterapia qallariy orden lloqsichinqa. Enfermera Admisionwan p’unchayta coordinaranqa.',
    adondeIr: 'Hawa consultoriokuna - Warmi oncologia (1 kaq piso) -> Enfermeria modulo I',
    documentosRequeridos: [
      'DNI originalnin',
      'Tukuy operacionpa ñawpaq examen resultadokuna hunt’asqa',
      'IREN historia klinika',
      'Hospitalizacion orden (hampiq kay citapi qusunki)',
      'Consentimiento informado (kaypi willasunki hinaspa firmasunki)',
    ],
    tiempoEstimado: 'Tukuy examen hunt’asqamanta 1 a 2 semana',
    consejoPaciente:
      'Kay citaqa ancha importante: kaypim cirugia utaq radioterapia p’unchayta takyachinku. Examen faltaptinqa enfermeraman willay, usqhayta hunt’anaykipaq yanapasunki.',
  },
  'cirugia-oncologica': {
    titulo: 'Cirugia',
    tituloTecnico: 'Centro quirurgico - Warmi oncologia cirugia',
    descripcion:
      'Kayqa yachaq cirujano equipopa rurasqan operacionmi. Ñawpaqta preparacion salaman yaykunki, qhipaman recuperacionman pasanki.',
    quePasara:
      'Nisqanku p’unchaypi mana mikuspa chayanki. Centro Quirurgico Admisionpi documentoykita qhawanku. Anestesia preparacion salaman, chaymanta operacion salaman, qhipaman URPA recuperacionman pasanki estable kankama.',
    adondeIr: 'Centro quirurgico - Recepcion/Admision (2 kaq piso)',
    documentosRequeridos: [
      'DNI originalnin',
      'Hospitalizacion orden',
      'Consentimiento informado firmasqa',
      'Sunqu, anestesia hinaspa nervio qhaway resultadokuna',
      'Hampikuna receta nisqanku',
      'Ñawpaq tuta 8 horamanta mana mikuspa',
    ],
    tiempoEstimado: 'Hospitalizacion: 2 a 5 p’unchay, cirugia laya hina',
    consejoPaciente:
      'Cirugia p’unchaypi puntual hamuy. Aylluyki sala de espera kama yanapasunki. Hospitalizacion p’unchaykunapaq sumaq p’achata hinaspa higiene imakunata apamuy.',
  },
  radioterapia: {
    titulo: 'Radioterapia',
    tituloTecnico: 'Radioterapia departamento - Teleterapia / Braquiterapia',
    descripcion:
      'Kayqa rayo especialkunawan hampiy sesionkunam, cancer celularunata maqananpaq. Semanapi achka kutita, achka semana rurakun.',
    quePasara:
      'Ñawpaqta radioterapeuta hampiqwan qhawasqa kanki; paymi radioterapia layata ninqa. Chaymanta programado sesionniykikuna qallarin. Sapa sesion pisilla unayan, ichaqa hora nisqankuman chayanayki kan.',
    adondeIr: 'Radioterapia departamento - 2 kaq piso',
    documentosRequeridos: [
      'DNI originalnin',
      'Warmi oncologia hampiqpa interconsulta utaq derivacion',
      'IREN historia klinika',
      'Radioterapia citakuna carne (qallariypi qusunkiku)',
    ],
    tiempoEstimado: '5 a 7 semana hina (25 a 35 sesion)',
    consejoPaciente:
      'Sapa kuti hora nisqankuman hamuy. Huk p’unchay mana atiwaqtiki, ñawpaqta willay ama sesionniykita chinkachinaykipaq. Atiptiki yanapaqniykiwan hamuy.',
  },
  seguimiento: {
    titulo: 'Qatiq qhaway hinaspa controlkuna',
    tituloTecnico: 'Qatiq consulta - Warmi oncologia / Oncologia medicina',
    descripcion:
      'Hampiymanta qhipa, sapa kuti citakuna kanqa allin kachkankichu qhawanapaq hinaspa saludniykipi ima tikrayta usqhayta tarinapaq.',
    quePasara:
      'Hampiqniyki sapa tiempo citasunki (ñawpaq wata sapa 3 killa, qhipaman sapa 6 killa). Sapa controlpi imayna kasqaykita qhawanqa, examen controlkunata mañanqa, hinaspa qatiq qhawayta allichanqa. Cita ñawpaqta sintomayuq kaptiki, willanayki kan.',
    adondeIr: 'Hawa consultoriokuna - Warmi oncologia utaq Oncologia medicina (1 kaq piso)',
    documentosRequeridos: [
      'DNI originalnin',
      'IREN historia klinika',
      'Ñawpaq citapi mañakusqa control examen resultadokuna',
      'SIS vigente',
    ],
    tiempoEstimado: 'Ñawpaq wata sapa 3 killa; qhipaman sapa 6 killa',
    consejoPaciente:
      'Allin kaspapis ama controlniykunata saqiychu. Qatiq qhawayqa hampiypa importante rakinqa, saludniykita unaypaq amachan.',
  },
};

function localizePaciente(paciente: Paciente, lang: Lang): Paciente {
  if (lang === 'es') return paciente;

  const translation = pacientesQu[paciente.id];
  if (!translation) return paciente;

  return {
    ...paciente,
    ...translation,
    proximaCita: paciente.proximaCita
      ? {
          ...paciente.proximaCita,
          ...translation.proximaCita,
          documentos: translation.proximaCita?.documentos ?? paciente.proximaCita.documentos,
        }
      : null,
  };
}

function localizePaso(paso: PasoClinico, lang: Lang): PasoClinico {
  if (lang === 'es') return paso;

  const translation = rutaClinicaQu[paso.id];
  if (!translation) return paso;

  return {
    ...paso,
    ...translation,
    documentosRequeridos: translation.documentosRequeridos ?? paso.documentosRequeridos,
  };
}

export function getPacientes(lang: Lang): Paciente[] {
  return pacientes.map((paciente) => localizePaciente(paciente, lang));
}

export function getPacienteById(id: string, lang: Lang): Paciente | undefined {
  const paciente = pacientes.find((item) => item.id === id);
  return paciente ? localizePaciente(paciente, lang) : undefined;
}

export function getRutaClinica(lang: Lang): PasoClinico[] {
  return rutaClinica.map((paso) => localizePaso(paso, lang));
}

export function getPasoClinicoById(id: string, lang: Lang): PasoClinico | undefined {
  const paso = rutaClinica.find((item) => item.id === id);
  return paso ? localizePaso(paso, lang) : undefined;
}
