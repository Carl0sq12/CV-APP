# SKILL: Personalización de Interfaz con Identidad Visual EPN

## Contexto
Aplica estas reglas ÚNICAMENTE cuando estés personalizando o refactorizando
la interfaz de una aplicación para alinearla con la identidad visual del
Campus Digital EPN (Escuela Politécnica Nacional).

---

## Paso 1 — Análisis de Referencia Visual

Antes de escribir cualquier código, realiza este análisis:

1. **Revisar el diseño de referencia** del Campus Digital EPN
2. **Identificar componentes clave:**
   - Headers y barras de navegación
   - Step Indicators (indicadores de progreso)
   - Secciones de formulario
   - Badges y etiquetas numeradas
3. **Extraer** paleta de colores, tipografía y espaciado existentes
4. **Documentar** la jerarquía visual antes de hacer cambios

---

## Paso 2 — Sistema de Diseño EPN

### Paleta de Colores

| Token              | Valor     | Uso                              |
|--------------------|-----------|----------------------------------|
| `--epn-primary`    | `#1a3d56` | Headers, navbar, títulos         |
| `--epn-accent`     | `#f4a93c` | Bordes activos, badges, íconos   |
| `--epn-background` | `#f8f9fa` | Fondo general de pantallas       |
| `--epn-white`      | `#ffffff` | Tarjetas, formularios            |
| `--epn-error`      | `#e53e3e` | Mensajes de validación de error  |
| `--epn-text`       | `#2c2c2c` | Texto principal                  |
| `--epn-text-light` | `#6b7280` | Subtítulos, placeholders         |

### Tipografía

- **Fuente:** `Inter` o `Roboto` (sans-serif)
- **Título de pantalla:** `20px`, `fontWeight: 700`, color `#1a3d56`
- **Subtítulo de sección:** `15px`, `fontWeight: 600`, color `#1a3d56`
- **Texto de campo:** `14px`, `fontWeight: 400`, color `#2c2c2c`
- **Placeholder:** `14px`, color `#6b7280`
- **Error:** `12px`, color `#e53e3e`

### Espaciado Uniforme

- Padding de pantalla: `16px` horizontal
- Separación entre secciones: `24px`
- Separación entre campos: `16px`
- Border-radius de tarjetas: `12px`
- Border-radius de inputs: `8px`

---

## Paso 3 — Refactorización de Pantallas (3 archivos)

Aplica el sistema de diseño a estas pantallas en orden:

### `personal-info.tsx`
- [ ] Header con fondo `#1a3d56` y texto blanco
- [ ] Step Indicator con paso activo en `#f4a93c`
- [ ] Sección 1: Información Personal (borde izquierdo `#f4a93c`)
- [ ] Sección 2: Datos de Contacto (borde izquierdo `#f4a93c`)

### `experience.tsx`
- [ ] Header + Step Indicator (misma estructura)
- [ ] Formulario de ingreso con estilos EPN
- [ ] Lista numerada con badges circulares en `#1a3d56`

### `education.tsx`
- [ ] Header + Step Indicator (misma estructura)
- [ ] Formulario de ingreso con estilos EPN
- [ ] Lista numerada con badges circulares en `#1a3d56`

---

## Paso 4 — Implementación Consistente

### Reglas obligatorias al aplicar cambios:

1. **Colores:** Usar siempre los tokens definidos en el Paso 2, nunca
   valores hexadecimales hardcodeados en los componentes.

2. **Indicadores visuales:**
   - Badges numerados: fondo `#1a3d56`, texto blanco, forma circular
   - Bordes de sección activa: `3px solid #f4a93c`
   - Step activo: color `#f4a93c`, pasos completados con check

3. **Validación visual:**
   - Input con error: borde `#e53e3e` + mensaje debajo en rojo
   - Input válido: borde `#1a3d56`
   - Input neutro: borde `#d1d5db`

4. **Verificación final:** El código no debe tener errores de compilación.
   Revisa imports y props antes de entregar.

---

## Componentes Reutilizables

Define estos componentes una vez y reutilízalos en las 3 pantallas:

- `<EPNHeader title="..." step={n} totalSteps={n} />`
- `<EPNStepIndicator current={n} total={n} />`
- `<EPNSectionCard title="..." />` (con borde naranja izquierdo)
- `<EPNNumberedBadge number={n} />` (círculo azul con número)

---

## Testing

- Al generar tests para componentes con este tema, mockea los estilos
  dinámicos para que las pruebas no dependan de valores de color exactos.
- Verifica que los componentes rendericen correctamente en modo claro.
- Confirma que los mensajes de error aparezcan con el color `#e53e3e`.