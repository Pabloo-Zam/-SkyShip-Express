# SkyShip Express

Plataforma integral y moderna para la gestión y monitoreo de envíos logísticos. Desarrollada con una arquitectura cliente-servidor desacoplada, priorizando la optimización de procesos, la robustez de los datos y una interfaz de usuario altamente diferenciada.

## Contenido
1. Documentación Técnica
2. Arquitectura del Sistema
3. Cómo Ejecutar el Proyecto
4. Decisiones Técnicas Relevantes
5. Credenciales de Prueba

---

## 1. Documentación Técnica

### Frontend
El lado del cliente está construido como una Single Page Application (SPA) enfocada en la fluidez de navegación, retroalimentación inmediata al usuario y un diseño visual exclusivo.
* **Framework Principal:** React.js (v18)
* **Entorno de Desarrollo y Empaquetador:** Vite (Puerto local: 5173)
* **Enrutamiento:** React Router DOM (Manejo de rutas públicas y rutas protegidas por roles)
* **Monitoreo de Errores:** Sentry Integration (@sentry/react) para captura de excepciones en tiempo real.
* **Estilos:** CSS modular centralizado mediante arquitectura de archivos independientes y uso de variables globales para el diseño responsivo.

### Backend
El servidor funciona como una API RESTful estructurada bajo buenas prácticas de escalabilidad y aislamiento de responsabilidades.
* **Entorno de Ejecución:** Node.js
* **Framework Web:** Express (Puerto local: 4000)
* **Base de Datos:** MySQL (Utilización de consultas parametrizadas para la mitigación de vulnerabilidades por inyección SQL)
* **Integraciones Oficiales:** Googleapis (Autenticación mediante cuenta de servicio para inserción de datos asíncrona)
* **Seguridad:** Configuración de políticas de intercambio de recursos de origen cruzado (CORS) y manejo de variables de entorno protegidas.

---

## 2. Arquitectura del Sistema

El sistema implementa un flujo de datos controlado donde las peticiones HTTP comunican de forma segura la interfaz con la lógica de negocio.

* **Capa de Persistencia Local:** MySQL se encarga de almacenar la información estructurada de los usuarios, roles asignados, mensajes de contacto y las guías de envíos.
* **Capa de Persistencia Externa:** Conexión directa con la API de Google Sheets, actuando como un espejo automatizado para la recepción de consultas comerciales desde el formulario principal.
* **Capa de Trazabilidad:** Monitoreo activo mediante Sentry en la capa del cliente para centralizar reportes de fallas o interrupciones en los servicios de la API.

---

## 3. Cómo Ejecutar el Proyecto

### Requisitos Previos
* Node.js instalado (Versión 18 LTS o superior).
* Servidor local de bases de datos activo (XAMPP con módulos Apache y MySQL encendidos).

### Paso 1: Configuración de la Base de Datos
1. Iniciar los servicios de Apache y MySQL desde el panel de control de XAMPP.
2. Acceder al administrador gráfico en http://localhost/phpmyadmin.
3. Crear una nueva base de datos con el nombre exacto: skyship_express_db.
4. Importar primero el archivo esquema.sql para crear la estructura de tablas.
5. Importar luego el archivo semilla.sql para poblar la base de datos con los registros y usuarios de prueba.

### Paso 2: Configuración del Backend
1. Abrir la terminal y posicionarse en la carpeta /Backend.
2. Instalar los módulos del servidor ejecutando:
   npm install
3. Verificar la existencia del archivo .env en la raíz de la carpeta /Backend con los siguientes parámetros de conexión:
   PORT=4000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=
   DB_NAME=skyship_express_db
4. Configuración Crítica de Google API: Se debe colocar el archivo credenciales.json (que contiene la clave privada de la Service Account de Google Cloud) en la raíz de la carpeta /Backend. Este archivo se encuentra omitido del repositorio público por estrictas políticas de seguridad.
5. Iniciar el servidor de desarrollo:
   npm run dev

### Paso 3: Configuración del Frontend
1. Abrir una nueva pestaña en la terminal y posicionarse en la carpeta /Frontend.
2. Instalar las dependencias de la interfaz ejecutando:
   npm install
3. Levantar el entorno local de Vite:
   npm run dev
4. Abrir el navegador web e ingresar a la dirección local provista por la consola (generalmente http://localhost:5173).

---

## 4. Decisiones Técnicas Relevantes

### Identidad Visual y Estética Profesional Personalizada
Se tomó la decisión estratégica de prescindir del uso directo de frameworks utilitarios comunes o plantillas prefabricadas de IA. Con el fin de evitar la monotonía visual del software genérico, se diseñó una experiencia de usuario (UX) basada en la tipografía Inter y una paleta de colores exclusiva de alta gama:
* Teal (#14B8A6) como color de acción principal.
* Terracota (#D97706) para acentos orgánicos.
* Gris Carbón (#1F2937) para alta legibilidad tipográfica en sustitución del negro puro.
* Blanco Lino (#FDFCFB) en fondos para disminuir la fatiga visual del usuario.

### Sistema de Validación Dual de Datos
Para garantizar la integridad de la base de datos y optimizar el consumo de ancho de banda, las restricciones de entrada se ejecutan en dos filtros independientes:
1. En Frontend: Implementación de expresiones regulares (RegEx) que validan los campos antes de disparar la petición HTTP. El sistema bloquea de forma inmediata caracteres numéricos en campos de texto alfabético y restringe letras o espacios en las casillas de números telefónicos.
2. En Backend: Revalidación obligatoria en los controladores del servidor antes de permitir cualquier escritura en MySQL o en la hoja de cálculo remota.

### Sincronización Simultánea Multiplataforma
El módulo de atención al cliente escribe de manera paralela en la base de datos relacional local y en el documento en la nube de Google Sheets. Esto permite que el personal administrativo o de soporte consuma los datos de los clientes en tiempo real desde una interfaz familiar de hojas de cálculo, sin requerir accesos técnicos a sistemas de bases de datos.

---

## 5. Credenciales de Prueba

Utilice los siguientes perfiles precargados en el código semilla para evaluar los diferentes flujos de trabajo, vistas protegidas y paneles de administración:

| Rol de Usuario | Correo Electrónico | Contraseña | Alcance y Permisos en el Sistema |
| :--- | :--- | :--- | :--- |
| Administrador General | admin@skyship.com | admin123 | Acceso total al Dashboard, actualización de estados de guías de envío y visualización de consultas globales. |
| Cliente Demo (Juan) | juan@correo.com | juan123 | Acceso al panel de usuario, simulación de creación de nuevas guías y consulta de historial propio. |
| Cliente Demo (Ana) | ana@correo.com | ana123 | Acceso al panel de usuario y validación de aislamiento de datos (solo ve sus propios envíos). |

---
Documentación desarrollada para la entrega del proyecto práctico de Programación Web.
