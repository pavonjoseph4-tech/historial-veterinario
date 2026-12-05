# Arquitectura · Screaming architecture (VetCare)

Este proyecto aplica **screaming architecture** (arquitectura que grita): al abrir `src/` se entiende de inmediato que se trata de **VetCare**, un sistema de **historia clínica veterinaria**, y no una agrupación por capas técnicas. Cada carpeta de primer nivel representa una **funcionalidad del dominio clínico**, agrupando su modelo, repositorio SQL, rutas HTTP, cliente API y vista.

## Estructura de `src/`

```text
src/
├── owners/                 Propietarios / tutores de mascotas
│   ├── owner.model.ts      Tipos TypeScript y validación Zod
│   ├── owner.repository.ts Consultas SQL parametrizadas
│   ├── owner.routes.ts     Endpoints REST (/api/owners)
│   ├── owner.api.ts        Cliente HTTP tipado para el frontend
│   └── owner.view.ts       Vista / pantalla del módulo
├── pets/                   Mascotas / pacientes (entidad principal)
│   ├── pet.model.ts
│   ├── pet.repository.ts
│   ├── pet.routes.ts
│   ├── pet.api.ts
│   └── pet.view.ts
├── consultations/          Consultas médicas y línea de tiempo clínica
│   ├── consultation.model.ts
│   ├── consultation.repository.ts
│   ├── consultation.routes.ts
│   ├── consultation.api.ts
│   └── consultation.view.ts
├── diagnoses/              Catálogo de diagnósticos clínicos (relación N:M)
│   ├── diagnosis.model.ts
│   ├── diagnosis.repository.ts
│   ├── diagnosis.routes.ts
│   ├── diagnosis.api.ts
│   └── diagnosis.view.ts
├── treatments/             Tratamientos y prescripciones médicas
│   ├── treatment.model.ts
│   ├── treatment.repository.ts
│   ├── treatment.routes.ts
│   ├── treatment.api.ts
│   └── treatment.view.ts
├── vaccinations/           Esquema de vacunación y fechas de refuerzo
│   ├── vaccination.model.ts
│   ├── vaccination.repository.ts
│   ├── vaccination.routes.ts
│   ├── vaccination.api.ts
│   └── vaccination.view.ts
├── appointments/           Agenda de citas y controles preventivos
│   ├── appointment.model.ts
│   ├── appointment.repository.ts
│   ├── appointment.routes.ts
│   ├── appointment.api.ts
│   └── appointment.view.ts
├── shared/                 Infraestructura técnica reutilizable (sin lógica del negocio)
│   ├── config.ts           Variables de entorno y configuración
│   ├── db.ts               Pool de conexiones PostgreSQL
│   ├── logger.ts           Bitácora estructurada
│   ├── http-client.ts      Cliente fetch tipado
│   ├── operation-log.ts    Registro de operaciones
│   ├── structures/         Estructuras de datos (pila, lista enlazada, cola, tabla hash)
│   └── algorithms/         Algoritmos de ordenamiento, búsqueda y benchmark
└── app/                    Composición y arranque de la aplicación
    ├── server.ts           Servidor HTTP y cierre limpio (SIGINT, SIGTERM)
    ├── create-app.ts       Inyección de dependencias y montaje de rutas /api/*
    └── web/                index.html, main.ts (arranque de vistas) y styles.css
```

## Reglas arquitectónicas verificadas automáticamente

La prueba `tests/unit/architecture.test.ts` valida en cada ejecución de `npm test` y en la integración continua (CI):

| Regla | Garantía |
| --- | --- |
| Una carpeta por funcionalidad clínica en `src/` | `owners`, `pets`, `consultations`, `diagnoses`, `treatments`, `vaccinations`, `appointments` |
| Prohibidas carpetas por capas técnicas en `src/` | No existen `controllers/`, `models/`, `services/`, `routes/`, `views/`, `utils/` |
| Modelo obligatorio por funcionalidad | Cada dominio define su `*.model.ts` como contrato único entre DB, API y frontend |
| Aislamiento de `src/shared/` | Ningún archivo de `shared/` importa código de las funcionalidades del negocio |
| Inversión de dependencias con `src/app/` | Ninguna funcionalidad importa `src/app/`; `create-app.ts` conecta las rutas |

## Flujo entre capas de cada funcionalidad

```mermaid
flowchart LR
  U[Navegador] -->|HTTP| W[app/web<br/>main.ts]
  W --> V[dominio/*.view.ts<br/>*.api.ts]
  V -->|fetch /api| R[dominio/*.routes.ts]
  R --> P[dominio/*.repository.ts]
  P -->|SQL parametrizado| D[(PostgreSQL)]
  R -. usa .-> S[shared/<br/>structures · algorithms · logger]
```