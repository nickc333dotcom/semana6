## Reflexión sobre el uso de Custom Hooks


Se desarrolló un custom hook genérico llamado useFetch, el cual abstrae la lógica de carga de datos, manejo de estados de carga y control de errores. Esto permitió reutilizar la misma lógica para distintos endpoints de la API sin duplicar código.

despues, se crearon hooks más específicos como usePosts y usePostDetail, los cuales utilizan internamente useFetch para cargar los posts y el detalle de cada post respectivamente.

El uso de custom hooks mejora en gran medida la organización del código, facilita el mantenimiento, aumenta la legibilidad y promueve buenas prácticas en el desarrollo con React, especialmente en aplicaciones que consumen APIs.
