# Inventory by Buy Cash 2Day

Aplicación web privada de inventario inmobiliario enfocada en propiedades con alto potencial de inversión (Fix & Flip y Buy & Hold).

## Características

### 🔐 Autenticación
- Login para usuarios y administradores
- Control de acceso basado en roles
- Sesión segura para manejar información sensible

### 🏠 Gestión de Propiedades
- Listado de propiedades con ficha de inversión detallada
- Dos fuentes: propiedades propias y de inversionistas externos
- Sistema de aprobación para propiedades externas

### 🔍 Búsqueda Avanzada
- Búsqueda por zipcode, precio, tipo de propiedad
- Filtros por tipo de inversión (Fix & Flip, Buy & Hold)
- Filtros por ARV y ROI mínimo

### 📝 Ingreso de Propiedades
- **Formulario Estructurado**: Campos definidos para datos clave
- **Texto Libre**: Pegar información directamente en formato libre
- Proceso de revisión y aprobación administrativa

### 💰 Ficha de Inversión
- Precio de venta y costo de reparaciones
- ARV (After Repair Value)
- Renta potencial y ROI calculado
- Comparables y documentación adjunta

### 👥 Panel Administrador
- Gestión de usuarios
- Aprobación de propiedades pendientes
- Seguimiento de leads generados

### 📞 Sistema de Intereses
- Formulario de interés para cada propiedad
- Registro de leads para seguimiento comercial

## Estructura del Proyecto

```
INVENTORY B CASH/
├── public/
│   └── index.html              # Aplicación principal
├── assets/
│   ├── images/
│   │   └── logo.png            # Logo de la aplicación
│   ├── css/
│   │   └── style.css           # Estilos personalizados
│   └── js/
│       └── app.js              # Lógica de la aplicación
├── server/                      # Backend (para desarrollo futuro)
├── src/                        # Código fuente adicional
└── README.md                    # Este archivo
```

## Instalación y Ejecución

### Requisitos Previos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Servidor web local (opcional para desarrollo)

### Ejecución Rápida

1. **Abrir la aplicación**
   ```bash
   # Simplemente abre el archivo index.html en tu navegador
   # O usa un servidor local:
   npx serve public
   ```

2. **Credenciales de Demostración**
   - **Administrador**: usuario: `admin`, contraseña: `admin123`
   - **Usuario**: usuario: `user1`, contraseña: `user123`

### Uso con Servidor Local (Recomendado)

1. **Instalar Node.js** (si no lo tienes)
   - Descarga desde [nodejs.org](https://nodejs.org/)

2. **Usar un servidor local**
   ```bash
   # Opción 1: Usar serve
   npx serve public
   
   # Opción 2: Usar http-server
   npx http-server public
   
   # Opción 3: Usar Python
   python -m http.server 8000
   ```

3. **Acceder a la aplicación**
   - Abre tu navegador en `http://localhost:3000` (o el puerto que indique el servidor)

## Funcionalidades Detalladas

### Flujo de Usuario

1. **Autenticación**: Iniciar sesión como usuario o administrador
2. **Explorar Propiedades**: Ver listado con búsqueda y filtros
3. **Detalles de Propiedad**: Ver ficha completa de inversión
4. **Enviar Interés**: Completar formulario para mostrar interés
5. **Ingresar Propiedad**: Enviar nuevas oportunidades (dos modalidades)

### Flujo Administrador

1. **Gestión de Usuarios**: Aprobar/rechazar usuarios
2. **Revisión de Propiedades**: Aprobar propiedades externas
3. **Seguimiento de Leads**: Ver intereses generados
4. **Control Total**: Acceso a todas las funcionalidades

### Tipos de Propiedad Soportados

- Casa Unifamiliar
- Multifamiliar  
- Condominio
- Townhouse

### Tipos de Inversión

- **Fix & Flip**: Compra, renovación y venta rápida
- **Buy & Hold**: Compra para renta y apreciación a largo plazo

## Datos de Ejemplo

La aplicación incluye datos de muestra para demostrar todas las funcionalidades:

- **3 propiedades** con diferentes características
- **3 usuarios** (1 admin, 2 usuarios regulares)
- **Sistema completo** de métricas de inversión

## Personalización

### Logo y Branding
- El logo está ubicado en `assets/images/logo.png`
- Los colores principales están definidos en `assets/css/style.css`
- Variables CSS personalizables en `:root`

### Estilos
- CSS personalizado con variables de color
- Diseño responsive para móviles
- Animaciones y transiciones suaves

### Funcionalidades Adicionales
- El código está estructurado para fácil extensión
- Funciones utilitarias para cálculos de ROI
- Sistema de estado manejado con JavaScript vanilla

## Seguridad

- La aplicación es una demostración frontend
- Para producción, se requiere implementar:
  - Backend seguro con autenticación real
  - Base de datos para persistencia
  - Validación de datos del lado del servidor
  - HTTPS y medidas de seguridad adicionales

## Tecnologías Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **UI Framework**: Bootstrap 5
- **Iconos**: Font Awesome 6
- **Estilos**: CSS personalizado con variables
- **Arquitectura**: Single Page Application (SPA)

## Desarrollo Futuro

### Backend Sugerido
- Node.js con Express
- Base de datos (MongoDB o PostgreSQL)
- Autenticación JWT
- API RESTful

### Funcionalidades Adicionales
- Sistema de notificaciones
- Integración con servicios de mapas
- Cálculos avanzados de inversión
- Reportes y analíticas
- Integración con CRM

## Soporte

Para preguntas o soporte técnico:
- Revisa la documentación en este README
- Explora el código fuente para entender la implementación
- Los datos de ejemplo ayudan a entender el flujo completo

---

**Inventory by Buy Cash 2Day** © 2024 - Plataforma privada de oportunidades inmobiliarias
