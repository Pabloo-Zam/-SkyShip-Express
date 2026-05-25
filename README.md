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
* **Seguridad:** Configuración de políticas de intercambio de recursos de origen cruzado (CORS) y manejo de variables de entorno protegidas.

---

## 2. Arquitectura del Sistema

El sistema implementa un flujo de datos controlado donde las peticiones HTTP comunican de forma segura la interfaz con la lógica de negocio.

* **Capa de Persistencia Local:** MySQL se encarga de almacenar la información estructurada de los usuarios, roles asignados, mensajes de contacto y las guías de envíos.
* **Capa de Trazabilidad:** Monitoreo activo mediante Sentry en la capa del cliente para centralizar reportes de fallas o interrupciones en los servicios de la API.

---

## 3. Cómo Ejecutar el Proyecto
Abrir en el navegador el enlace https://skyshipapp.click/inicio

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
2. En Backend: Revalidación obligatoria en los controladores del servidor antes de permitir cualquier escritura en MySQL.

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
