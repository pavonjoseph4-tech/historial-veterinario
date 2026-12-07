# PRD · Historia clínica veterinaria

> Documento de requisitos del producto (Product Requirements Document).
> Complétalo en el Sprint 0 (historia H0.3) y pide la aprobación del profesor en un Issue.
> Cada requisito funcional (RF) se convierte en un Issue con la plantilla "Historia de usuario".

| Campo | Valor |
| --- | --- |
| Alumno | Joseph Pavón |
| Proyecto n.º | 16 |
| Sitio de referencia | PetDesk |
| Compañero revisor | |
| URL desplegada | (se completa en el Sprint 5) |

## 1. Problema

En clínicas y consultorios veterinarios pequeños o medianos, los expedientes clínicos de las mascotas suelen llevarse en fichas de papel u hojas de cálculo dispersas. Esto provoca pérdida de antecedentes médicos, dificultad para hacer seguimiento a esquemas de vacunación y demoras al atender emergencias. El problema afecta directamente a los médicos veterinarios durante la consulta y a los propietarios de mascotas que necesitan conocer el estado de salud y próximos refuerzos de sus animales.

## 2. Usuarios

- **Usuario principal:** Médico veterinario o asistente clínico. Necesita consultar rápidamente el historial de una mascota, registrar diagnósticos, prescribir tratamientos y actualizar vacunas durante la atención. Entra desde computadora de escritorio (1280 px) en el consultorio o tableta/móvil (375 px) en áreas de revisión.
- **Usuario secundario:** Propietario de la mascota (tutor). Necesita consultar el resumen clínico de sus animales registrados, revisar vacunas aplicadas y verificar las próximas fechas de refuerzo o control desde su teléfono móvil (375 px).

## 3. Objetivo y métrica de éxito

Un médico veterinario localiza el expediente de una mascota y registra una nueva consulta clínica con su diagnóstico y tratamiento en menos de 45 segundos, sin errores de validación ni pérdida de historial previo.

## 4. Alcance del MVP

1. Gestión de propietarios (registro, búsqueda y actualización de datos de contacto).
2. Gestión de mascotas/pacientes vinculadas a su propietario (especie, raza, sexo, fecha de nacimiento, peso y alergias).
3. Registro y línea de tiempo cronológica de consultas clínicas (motivo, anamnesis, signos vitales, peso y observaciones).
4. Catálogo normalizado de diagnósticos clínicos asociados a las consultas (relación muchos a muchos).
5. Gestión de tratamientos y prescripciones médicas asociadas a cada consulta.
6. Control de esquema de vacunación (vacunas aplicadas, lote, fecha de aplicación y fecha de próximo refuerzo).
7. Agenda básica de próximas citas y controles preventivos.

### Funcionalidades → carpetas de `src/` (screaming architecture)

| Funcionalidad | Carpeta |
| --- | --- |
| Propietarios | `src/owners` |
| Mascotas / Pacientes | `src/pets` |
| Consultas clínicas | `src/consultations` |
| Diagnósticos clínicos | `src/diagnoses` |
| Tratamientos y recetas | `src/treatments` |
| Vacunación | `src/vaccinations` |
| Citas y controles | `src/appointments` |

## 5. Fuera de alcance

- Facturación electrónica, punto de venta e inventario de farmacia/tienda.
- Portal de pagos en línea o pasarelas bancarias.
- Telemedicina por videollamada en tiempo real o chat integrado.
- Envío automático de notificaciones por WhatsApp o SMS externo.
- Gestión multi-sucursal con inventario compartido entre clínicas.

## 6. Requisitos funcionales

| ID | Requisito | Prioridad (alta, media, baja) |
| --- | --- | --- |
| RF-01 | Registrar, listar, editar y buscar propietarios por nombre, cédula o teléfono. | alta |
| RF-02 | Registrar y actualizar mascotas asociadas a un propietario (especie, raza, sexo, peso, fecha de nacimiento). | alta |
| RF-03 | Visualizar el expediente clínico unificado de una mascota con su historial cronológico ordenado del más reciente al más antiguo. | alta |
| RF-04 | Registrar una consulta médica vinculada a una mascota con motivo, diagnósticos asociados, peso actual y notas clínicas. | alta |
| RF-05 | Asociar uno o varios medicamentos/tratamientos (dosis, frecuencia, duración) a una consulta clínica. | media |
| RF-06 | Registrar vacunas aplicadas a una mascota indicando nombre del biológico, fecha de aplicación y fecha sugerida de próximo refuerzo. | alta |
| RF-07 | Agendar y filtrar citas de control veterinario por fecha y estado (pendiente, completada, cancelada). | media |
| RF-08 | Filtrar mascotas con vacunas próximas a vencer en los siguientes 15 días. | baja |

## 7. Requisitos no funcionales

- Diseño adaptable (móvil primero: 375 px y 1280 px).
- Puntuación ≥ 90 en Accesibilidad y Buenas prácticas en auditoría de rendimiento web.
- 0 errores en la consola del navegador.
- Funciona con 10.000 registros sin congelarse.
- Todas las consultas a PostgreSQL deben estar parametrizadas (`$1`, `$2`) y validadas con Zod antes de ejecutarse.
- Tiempo de respuesta de las rutas de consulta del historial clínico menor a 300 ms en entorno local.

## 8. Modelo de datos

Diagrama entidad-relación (8 tablas en PostgreSQL) con tipos de datos, claves primarias (`PK`), claves foráneas (`FK`), claves únicas (`UK`) y cardinalidades. La relación **muchos a muchos (`N:M`)** entre **consultas** y **diagnósticos** se resuelve mediante la tabla intermedia `CONSULTA_DIAGNOSTICOS`.

```mermaid
erDiagram
  PROPIETARIOS ||--o{ MASCOTAS : posee
  MASCOTAS ||--o{ CONSULTAS : tiene
  MASCOTAS ||--o{ VACUNAS : recibe
  MASCOTAS ||--o{ CITAS : agenda
  CONSULTAS ||--o{ TRATAMIENTOS : incluye
  CONSULTAS ||--o{ CONSULTA_DIAGNOSTICOS : registra
  DIAGNOSTICOS ||--o{ CONSULTA_DIAGNOSTICOS : clasifica

  PROPIETARIOS {
    int id PK
    text nombre_completo
    text cedula UK
    text telefono
    text correo
    timestamptz creado_en
  }

  MASCOTAS {
    int id PK
    int propietario_id FK
    text nombre
    text especie
    text raza
    text sexo
    date fecha_nacimiento
    numeric peso_kg
    text alergias
    timestamptz creado_en
  }

  CONSULTAS {
    int id PK
    int mascota_id FK
    timestamptz fecha_consulta
    text motivo
    numeric peso_actual_kg
    text observaciones
  }

  DIAGNOSTICOS {
    int id PK
    text codigo UK
    text nombre
    text categoria
    text descripcion
  }

  CONSULTA_DIAGNOSTICOS {
    int id PK
    int consulta_id FK
    int diagnostico_id FK
    boolean es_principal
    text notas_clinicas
  }

  TRATAMIENTOS {
    int id PK
    int consulta_id FK
    text medicamento
    text dosis
    text frecuencia
    int duracion_dias
  }

  VACUNAS {
    int id PK
    int mascota_id FK
    text nombre_vacuna
    date fecha_aplicacion
    date proximo_refuerzo
    text numero_lote
  }

  CITAS {
    int id PK
    int mascota_id FK
    timestamptz fecha_programada
    text motivo
    text estado
  }
```

### Resumen de tablas, relaciones y restricciones

| Tabla (ES / SQL) | Módulo | Claves y restricciones principales | Relación |
| --- | --- | --- | --- |
| `PROPIETARIOS` (`owners`) | `src/owners` | `id` PK, `cedula` UNIQUE NOT NULL | `1:N` hacia `MASCOTAS` |
| `MASCOTAS` (`pets`) | `src/pets` | `id` PK, `propietario_id` FK → `PROPIETARIOS(id)` (`ON DELETE RESTRICT`) | `1:N` hacia `CONSULTAS`, `VACUNAS`, `CITAS` |
| `CONSULTAS` (`consultations`) | `src/consultations` | `id` PK, `mascota_id` FK → `MASCOTAS(id)` (`ON DELETE RESTRICT`) | `1:N` hacia `TRATAMIENTOS` y `CONSULTA_DIAGNOSTICOS` |
| `DIAGNOSTICOS` (`diagnoses`) | `src/diagnoses` | `id` PK, `codigo` UNIQUE NOT NULL, `nombre` NOT NULL | `1:N` hacia `CONSULTA_DIAGNOSTICOS` |
| `CONSULTA_DIAGNOSTICOS` (`consultation_diagnoses`) | `src/consultations` / `src/diagnoses` | `id` PK, `consulta_id` FK (`ON DELETE CASCADE`), `diagnostico_id` FK (`ON DELETE RESTRICT`), `UNIQUE(consulta_id, diagnostico_id)` | **Tabla puente `N:M`** entre `CONSULTAS` y `DIAGNOSTICOS` |
| `TRATAMIENTOS` (`treatments`) | `src/treatments` | `id` PK, `consulta_id` FK → `CONSULTAS(id)` (`ON DELETE CASCADE`) | `N:1` hacia `CONSULTAS` |
| `VACUNAS` (`vaccinations`) | `src/vaccinations` | `id` PK, `mascota_id` FK → `MASCOTAS(id)` (`ON DELETE RESTRICT`) | `N:1` hacia `MASCOTAS` |
| `CITAS` (`appointments`) | `src/appointments` | `id` PK, `mascota_id` FK → `MASCOTAS(id)` (`ON DELETE RESTRICT`), `estado` CHECK (`pendiente`, `completada`, `cancelada`) | `N:1` hacia `MASCOTAS` |

## 9. Reto técnico distintivo

**Línea de tiempo clínica unificada y alertas de refuerzos preventivos (inspirado en PetDesk) con paginación eficiente sobre más de 10.000 registros:**
Consolidar en una sola vista cronológica eventos heterogéneos de cada mascota (consultas médicas, diagnósticos asociados, tratamientos activos, vacunas aplicadas y citas programadas) sin degradar el rendimiento de PostgreSQL ni congelar la interfaz. Se resolverá mediante consultas SQL parametrizadas con índices compuestos en `(mascota_id, fecha_consulta DESC)` y `(mascota_id, proximo_refuerzo)`, paginación por cursor o límite en el servidor y carga bajo demanda en el cliente.

## 10. Riesgos y preguntas abiertas

- **Riesgo de rendimiento en listados masivos:** Al poblar la base de datos con 10.000 registros de prueba, las búsquedas por texto libre en propietarios o mascotas pueden volverse lentas si no se definen índices adecuados o paginación estricta en cada ruta de consulta.
- **Riesgo de integridad histórica:** Evitar el borrado físico (`DELETE`) de consultas o vacunas pasadas para no alterar el historial médico legal; implementar desactivación lógica o restricción de edición tras cerrar la consulta.
- **Pregunta abierta:** ¿El catálogo exige algún reto técnico específico adicional para el proyecto n.º 16 (por ejemplo, exportación de carnet de vacunación o cálculo automático de dosis por peso) que deba priorizarse en los primeros ciclos de desarrollo?
