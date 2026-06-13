# RutaIREN

RutaIREN es un prototipo PWA desarrollado con Next.js, TypeScript y Tailwind CSS para acompañar a pacientes oncológicas del IREN Centro durante su ruta de atención.  

Este proyecto es solo un prototipo demostrativo: no usa backend, base de datos ni autenticación real. Los datos de pacientes, citas y pasos clínicos son estáticos y ficticios.

## Estructura del proyecto

```text
/
├── app/
│   ├── globals.css                         # Estilos globales y configuración base de Tailwind
│   ├── layout.tsx                          # Layout global, fuente Inter, banner demo, header y metadata
│   ├── page.tsx                            # Pantalla inicial con acceso por DNI y datos demo
│   ├── login/
│   │   └── page.tsx                        # Pantalla de ingreso manual por DNI demo
│   ├── ruta/
│   │   └── [pacienteId]/
│   │       ├── page.tsx                    # Ruta personalizada del paciente con línea de tiempo
│   │       └── paso/
│   │           └── [pasoId]/
│   │               └── page.tsx            # Detalle de cada paso de la ruta clínica
│   └── tablero/
│       └── page.tsx                        # Tablero institucional demo con seguimiento de pacientes
│
├── components/
│   ├── AlertaBanner.tsx                    # Banner de próxima cita y documentos necesarios
│   ├── DocumentList.tsx                    # Lista visual de documentos requeridos
│   ├── Header.tsx                          # Header principal con nombre de la app y selector de idioma
│   ├── LangToggle.tsx                      # Toggle ES/QU para cambiar textos de interfaz
│   ├── ModeDemoBanner.tsx                  # Banner superior que indica modo demostración
│   ├── PacienteCard.tsx                    # Tarjeta de paciente demo, conservada para posible uso futuro
│   ├── StepCard.tsx                        # Tarjeta de paso en la línea de tiempo
│   ├── StepDetail.tsx                      # Vista detallada de un paso clínico
│   └── TableroCard.tsx                     # Tarjeta de paciente en el tablero institucional
│
├── context/
│   └── LangContext.tsx                     # Contexto React para idioma activo
│
├── data/
│   ├── pacientes.ts                        # Pacientes demo, DNIs ficticios, citas y estado actual
│   └── ruta-clinica.ts                     # Ocho pasos fijos de la ruta clínica
│
├── lib/
│   └── i18n.ts                             # Hook useI18n para obtener textos según idioma activo
│
├── locales/
│   ├── es.ts                               # Textos de interfaz en español
│   └── qu.ts                               # Textos de interfaz en quechua
│
├── public/
│   ├── manifest.json                       # Configuración PWA
│   └── icons/
│       ├── icon-192.png                    # Icono PWA 192x192
│       └── icon-512.png                    # Icono PWA 512x512
│
├── .gitignore                              # Archivos y carpetas excluidos del repositorio
├── next.config.js                          # Configuración de Next.js y next-pwa
├── package.json                            # Scripts y dependencias del proyecto
├── package-lock.json                       # Versiones exactas instaladas por npm
├── postcss.config.js                       # Configuración de PostCSS
├── tailwind.config.ts                      # Tokens de color y configuración de Tailwind
└── tsconfig.json                           # Configuración TypeScript estricta y alias @/
```

## Ejecutar después de clonar

Requisitos:

- Node.js 18 o superior
- npm

Instalar dependencias:

```powershell
npm.cmd install
```

Levantar el servidor de desarrollo:

```powershell
npm.cmd run dev
```

Abrir en el navegador:

```text
http://localhost:3000
```

Validar TypeScript:

```powershell
npm.cmd run typecheck
```

Generar build para producción:

```powershell
npm.cmd run build
```

## DNIs demo

```text
DNI: 12345678  Ana Torres
DNI: 87654321  María Quispe
DNI: 09234561  Juana Huamán Palomino
DNI: 43891234  Lucía Palomino Ríos
```
