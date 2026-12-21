# El sitio de Cero

`cero.ginit.dev`, la web del framework, servida por el propio framework.

El backend es una aplicación Cero en Java que sirve la API bajo `/api` y, para todo lo demás, el
frontend en React compilado con Vite. Los dos van dentro del mismo jar: no hay nginx delante para
juntarlos ni dos despliegues que puedan desincronizarse. Es la primera aplicación que sufre
cualquier regresión del framework.

El contenido describe Cero `0.9.0` tal como lo describe el [README del framework](../README.md): un
contrato de 196 requisitos implementado en ocho lenguajes: Java, Rust, C++, Python (con TLS y ALPN) y PHP (completas), y Go, C# y
TypeScript (HTTP/1.1, HTTP/2, seguridad, ruteo, observabilidad y pagos; `149`, `154` y `153` requisitos citados en pruebas). Las cifras de requisitos y de ataques viven en
`frontend/src/cifras.js`. El código de la portada es el de `ejemplos/` en la rama principal. La
documentación de módulos, guía y referencia es de la implementación en Java.

## Estructura

```text
Soft_Cero-Web/
├── construir                 front, framework, backend y un solo jar
├── backend/                  la aplicación Cero que sirve la API y el front
│   ├── pom.xml               depende de dev.ginit.cero:cero-core (cero.version)
│   └── src/main/
│       ├── java/dev/ginit/ceroweb/
│       │   ├── App.java                 arranque, CORS de desarrollo y spa() para el front
│       │   ├── ModulosController.java   /api/modulos y /api/seleccion
│       │   ├── DescargaController.java  /api/jar y /api/zip
│       │   ├── InstaladorController.java /instalar y /instalar.ps1
│       │   └── Version.java             la versión que anuncia la API
│       └── resources/front/  aquí escribe Vite; generado, no se versiona
└── frontend/                 React y Vite
    ├── index.html            título, descripción y favicons
    └── src/
        ├── main.jsx          rutas
        ├── idioma.js         textos de interfaz en castellano e inglés
        ├── version.js        la versión que anuncia el front
        ├── portada/          la portada: entrada, barra, héroe, juez y secciones
        │   ├── datos.js      lenguajes, órdenes de instalar, estado de cada uno
        │   └── estado.js     la etiqueta de estado de cada lenguaje
        ├── contenido/        Empezar, Guía, Módulos, Referencia y Acerca de, en HTML
        │   └── en/           la traducción
        └── paginas/          Portada, Contenido y Descargas
```

## Desarrollo

Dos procesos: el backend en el **8181** y Vite en el **5180**, que hace de proxy de `/api`.

```bash
cd backend
mvn -q -DskipTests package
mvn -q dependency:build-classpath -Dmdep.outputFile=target/cp.txt
java -cp "target/classes:$(cat target/cp.txt)" dev.ginit.ceroweb.App 8181

cd frontend
npm install
npm run dev            # http://localhost:5180
```

- **El 5180 y no el 5173:** en esta máquina el 5173 lo usa otro proyecto. Vite arranca con
  `strictPort`, así que si el 5180 está ocupado se para en vez de irse a otro puerto que el CORS del
  backend no conoce.
- **El 8181 y no el 8080:** el 8080 lo suele tener otro proceso, y el proxy recibiría un 200 con el
  HTML de otra aplicación. En producción sigue siendo el 8080.
- Para apuntar a otra API: `CERO_API=http://127.0.0.1:9000 npm run dev`.
- El backend abre CORS solo para `localhost:5180` y `127.0.0.1:5180`.

Sin backend, la portada y las páginas de contenido se ven igual; solo Descargas necesita la API.

## Producción: un solo jar

```bash
(cd .. && ./cero dist)   # el paquete que baja el instalador, una vez por versión
./construir
java -jar cero-sitio.jar 8080
```

`./construir` compila el front, instala el framework en el repositorio local de Maven, empaqueta
el backend y lo junta todo con `cero-launcher`. El orden no es reversible: Vite escribe dentro de
los recursos del backend, así que el front va primero.
El backend se empaqueta con `clean`: Vite cambia el nombre de su bundle en cada compilación y,
sin limpiar, Maven dejaba los viejos dentro del jar.

Busca el framework en la carpeta de arriba. Si está en otro sitio:
`CERO_FRAMEWORK=/ruta/al/framework ./construir`.

## Subir de versión

Son tres sitios:

| Archivo | Qué gobierna |
|---|---|
| `backend/pom.xml` (`cero.version`) | el framework sobre el que corre el sitio y los jar que ofrece descargar |
| `backend/src/main/java/dev/ginit/ceroweb/Version.java` | la API: el paquete del instalador y su ruta |
| `frontend/src/version.js` | el front: las coordenadas de Maven de Descargas |

Los ejemplos de `pom.xml` de `frontend/src/contenido/*.html` se tocan a mano, porque no todos
hablan de la versión actual. `./construir` se para si el paquete del framework no es el de
`Version.ACTUAL`.

## Las cifras

Toda cifra del sitio sale del README del framework, que dice cómo se mide cada una. Al cambiar el
estado del framework hay que revisar:

- `frontend/src/idioma.js`: lema, antetítulo, bajada y textos del juez y de la seguridad;
- `frontend/src/portada/datos.js` y `Heroe.jsx`: órdenes de instalar, requisitos por lenguaje y
  contadores;
- `frontend/src/portada/Secciones.jsx`: las cifras bajo el juez;
- `frontend/src/contenido/empezar.html` y `acerca.html`, y sus pares en `en/`;
- `frontend/index.html`: título y descripción.

La memoria en reposo de Empezar es una sola medición en un Mac con arm64, y la página lo dice.

## Elegir módulos y descargar los jar

La página de descargas resuelve en el servidor. `/api/seleccion` recibe los módulos marcados,
añade lo que arrastra cada uno, suma el peso real y devuelve el `pom.xml` sin lo redundante. Un
módulo mal escrito devuelve 422 diciendo cuál. El grafo de dependencias vive en
`ModulosController`; al añadir un módulo al framework hay que registrarlo ahí.

| Ruta | Qué da |
|---|---|
| `GET /api/jar?modulo=cero-core` | un jar suelto |
| `GET /api/zip?modulos=cero-view,cero-data` | un zip con la selección resuelta y un `LEEME.txt` |

Los jar viajan dentro del jar del sitio, en `/artefactos`, puestos ahí por
`maven-dependency-plugin` al empaquetar. El nombre del módulo se valida contra el catálogo antes
de construir una ruta.

## El contenido

Las páginas de contenido son HTML en `frontend/src/contenido/`, cargadas con `?raw` al entrar en
su ruta. `Contenido.jsx` las rinde con `dangerouslySetInnerHTML`: el HTML vive en el repositorio y
se compila dentro del bundle, no viene de un usuario ni de la red.

El sitio es bilingüe: el castellano en la raíz y el inglés bajo `/en`, con el mismo nombre de ruta
(`/en/guia`). Los índices de cada página saltan con JavaScript, sin fragmentos `#` en la URL.

## Sin comentarios en el código

Como en el framework, el código del sitio no lleva comentarios. Lo que haga falta explicar va en
este archivo.

## Diseño

- Blanco puro en claro y negro puro en oscuro, líneas de un píxel y esquinas rectas; abre en claro hasta que
  se elige uno. Acentos en **dorado** (`--ac`) y **azul** (`--cy`), solo donde algo pasa. La portada vive en
  `frontend/src/viva.css` y las páginas interiores en `frontend/src/interior.css`.
- Las animaciones en lienzo pasan por `frontend/src/portada/lienzo.js`, que las detiene fuera de pantalla.
- Ocho lenguajes y el juez tienen voz propia (ElevenLabs): `frontend/public/voz/`, con los tiempos de
  cada palabra en `frontend/src/portada/palabras.json`.
- Sin desenfoque ni cristal esmerilado, y sin etiquetas en forma de pastilla.
- La entrada animada sale en cada visita. Un clic o una tecla la acelera cinco veces y calla la voz.
- Los favicon son el isotipo real, en PNG a cada tamaño (`frontend/public/marca/`).
- Los logotipos de los lenguajes están en `frontend/public/logos/`, sin modificar, con sus
  atribuciones en el pie.

## Licencia

Apache 2.0. Ver [LICENSE](LICENSE) y [NOTICE](NOTICE), igual que
[el framework](https://github.com/Andre031222/Cero).
