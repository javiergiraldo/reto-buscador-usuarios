# Reto 4: Buscador de Usuarios de GitHub Avanzado con Paginación y Lucide Icons

## Descripción

Un buscador de usuarios de GitHub interactivo que permite a los usuarios ingresar un término de búsqueda y visualizar los resultados de la API de GitHub. Se implementa paginación para manejar grandes cantidades de resultados, estados de carga y error, y se utilizan los iconos de Lucide para una interfaz de usuario moderna y clara.

## Objetivo

Demostración del uso avanzado de `useState` para la gestión de múltiples estados (término de búsqueda, entrada, usuarios, carga, error, página). Se utiliza `useEffect` para realizar la llamada a la API de GitHub cada vez que cambia el término de búsqueda. Además, se implementa lógica para la paginación de los resultados y se integran los iconos de Lucide para mejorar la presentación visual. Se aplican estilos con Tailwind CSS para una interfaz responsiva y atractiva.

## Funcionalidades

* **Búsqueda de usuarios:** Permite buscar usuarios de GitHub mediante un término de búsqueda.
* **Sugerencias en tiempo real:** (Implícito por la búsqueda al cambiar el input).
* **Estado de carga:** Muestra un indicador de carga mientras se realiza la petición a la API.
* **Manejo de errores:** Muestra un mensaje de error si la petición a la API falla.
* **Visualización de resultados:** Muestra una lista de usuarios con su avatar y nombre de usuario, con enlace a su perfil de GitHub.
* **Paginación:** Permite navegar a través de los resultados en páginas de 6 usuarios por página.
* **Interfaz intuitiva:** Utiliza iconos de Lucide para mejorar la comprensión de las acciones y la información.
* **Diseño responsivo:** Adaptado para diferentes tamaños de pantalla utilizando las utilidades de Tailwind CSS.

## Tecnologías Utilizadas

* React
* Tailwind CSS
* Lucide React (para los iconos)

## Cómo Ejecutar localmente

Para probar este reto:

1.  Clona el repositorio.
2.  Navega a la carpeta del reto (`reto-buscador-usuarios`).
3.  Ejecuta `npm install`.
4.  Ejecuta `npm run dev`.

## Captura de Pantalla

Puedes ver una imagen del reto en funcionamiento en la siguiente ruta:

```markdown
![Captura de pantalla del buscador de usuarios avanzado](src/assets/buscadorUsuarios.png)