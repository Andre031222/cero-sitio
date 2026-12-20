export const CASOS = {
  api: {
    t: { es: 'Una API', en: 'An API' }, corto: { es: 'una API', en: 'an API' }, nav: { es: 'API', en: 'API' }, ruta: 'GET /tareas/{id}',
    d: { es: 'El servidor de tu app o tu web', en: 'The server behind your app or site' },
    que: {
      es: 'Tu aplicación pide datos y Cero responde: tareas, productos, usuarios. Tú escribes qué devolver; Cero se ocupa de la red.',
      en: 'Your app asks for data and Cero answers: tasks, products, users. You write what to return; Cero handles the network.',
    },
    sirve: {
      es: ['El backend de una app móvil', 'El panel de un negocio', 'Conectar dos sistemas'],
      en: ['The backend of a mobile app', 'A business dashboard', 'Connecting two systems'],
    },
    trae: {
      es: ['Rutas con variables', 'Validación que explica el error', 'Sesiones y protección CSRF', 'HTTP/1.1 y HTTP/2'],
      en: ['Routes with variables', 'Validation that explains the error', 'Sessions and CSRF protection', 'HTTP/1.1 and HTTP/2'],
    },
  },
  ia: {
    t: { es: 'Un chat con IA', en: 'An AI chat' }, corto: { es: 'un chat con IA', en: 'an AI chat' }, nav: { es: 'IA', en: 'AI' }, ruta: 'GET /chat',
    d: { es: 'Respuestas que aparecen palabra a palabra', en: 'Answers that appear word by word' },
    que: {
      es: 'El modelo escribe y la persona lo lee en ese momento, sin esperar al final. Si cierra la página, el servidor se entera y deja de gastar.',
      en: 'The model writes and the person reads along, without waiting for the end. If they close the page, the server knows and stops spending.',
    },
    sirve: {
      es: ['Un asistente en tu web', 'Resúmenes de documentos largos', 'Mostrar el avance de una tarea'],
      en: ['An assistant on your site', 'Summaries of long documents', 'Showing the progress of a task'],
    },
    trae: {
      es: ['Envío por partes (SSE)', 'Latido para que no se corte', 'Aviso cuando el cliente se va'],
      en: ['Sending in parts (SSE)', 'A heartbeat so it stays open', 'Notice when the client leaves'],
    },
    solo: ['java', 'php'],
  },
  pagos: {
    t: { es: 'Pagos', en: 'Payments' }, corto: { es: 'pagos', en: 'payments' }, nav: { es: 'Pagos', en: 'Payments' }, ruta: 'POST /pagos',
    d: { es: 'Cobrar una sola vez, pase lo que pase', en: 'Charge once, whatever happens' },
    que: {
      es: 'Se corta la red, la persona pulsa otra vez… y no se le cobra dos veces. Y un aviso falso del banco no entra: cada uno viene firmado.',
      en: 'The network drops, the person taps again… and is not charged twice. And a fake notice from the bank never gets in: each one is signed.',
    },
    sirve: {
      es: ['Una tienda en línea', 'Suscripciones', 'Avisos de Stripe, Culqi o Mercado Pago'],
      en: ['An online shop', 'Subscriptions', 'Notices from Stripe or your bank'],
    },
    trae: {
      es: ['Clave que evita el cobro doble', 'Firma HMAC de cada aviso', 'Los avisos repetidos no cuentan', '34 pruebas de pagos'],
      en: ['A key that prevents double charges', 'An HMAC signature on every notice', 'Repeated notices do not count', '34 payment tests'],
    },
  },
  rt: {
    t: { es: 'Tiempo real', en: 'Real time' }, corto: { es: 'tiempo real', en: 'real time' }, nav: { es: 'Tiempo real', en: 'Real time' }, ruta: 'GET /ws',
    d: { es: 'Los dos lados hablan a la vez', en: 'Both sides talk at once' },
    que: {
      es: 'Una conexión que queda abierta: lo que pasa en una pantalla se ve en las demás al instante, sin recargar.',
      en: 'A connection that stays open: what happens on one screen shows on the others instantly, with no reload.',
    },
    sirve: {
      es: ['Chat entre personas', 'Tableros que se actualizan solos', 'Juegos sencillos en línea'],
      en: ['Chat between people', 'Boards that update themselves', 'Simple online games'],
    },
    trae: {
      es: ['WebSocket del RFC 6455', 'Ping para detectar caídas', 'Rechazo de páginas ajenas'],
      en: ['WebSocket, RFC 6455', 'Ping to detect drops', 'Rejection of foreign pages'],
    },
    solo: ['java', 'php'],
  },
}

export const loTiene = (caso, len) => !CASOS[caso].solo || CASOS[caso].solo.includes(len)

export const LEN = {
  java:{nom:"Java",arch:"App.java",dir:"ejemplos/java",inst:"cd java && mvn -q install -DskipTests",estado:1,req:"196/196",kw:["import", "void"],
    codigo:"import cero.core.Cero;\nimport cero.core.Result;\n\nvoid main() {\n    Cero.app()\n            .get(\"/\", c -> Map.of(\"hola\", \"mundo\"))\n            .get(\"/saludo/{nombre}\", c -> Map.of(\"saludo\", \"hola, \" + c.variable(\"nombre\")))\n            .post(\"/eco\", c -> Result.json(c.json()))\n            .listen();\n}"},
  rust:{nom:"Rust",arch:"main.rs",dir:"ejemplos/rust",inst:"cargo add cero-http --git https://github.com/Andre031222/Cero",estado:1,req:"190/190",kw:["use", "fn"],
    codigo:"use cero_http::{json, servidor};\nuse std::io;\n\nfn main() -> io::Result<()> {\n    servidor()\n        .get(\"/\", |_| json!({\"hola\": \"mundo\"}))\n        .get(\"/saludo/{nombre}\", |c| json!({\"saludo\": format!(\"hola, {}\", c.variable(\"nombre\"))}))\n        .post(\"/eco\", |c| c.cuerpo_json())\n        .escuchar()\n}"},
  cpp:{nom:"C++",arch:"main.cpp",dir:"ejemplos/c++",inst:"FetchContent_Declare(cero GIT_REPOSITORY https://github.com/Andre031222/Cero GIT_TAG main SOURCE_SUBDIR c++)",estado:1,req:"188/188",kw:["using", "namespace", "int", "return", "const"],
    codigo:"#include \"cero/servidor.hpp\"\n\nusing namespace cero;\n\nint main() {\n    return Servidor{}\n        .get(\"/\", [](const Contexto&) { return Objeto{{\"hola\", \"mundo\"}}; })\n        .get(\"/saludo/{nombre}\",\n             [](const Contexto& c) { return Objeto{{\"saludo\", \"hola, \" + c.variable(\"nombre\")}}; })\n        .post(\"/eco\", [](const Contexto& c) { return c.cuerpo_json(); })\n        .escuchar();\n}"},
  py:{nom:"Python",arch:"app.py",dir:"ejemplos/python",inst:"pip install \"git+https://github.com/Andre031222/Cero#subdirectory=python\"",estado:1,req:"190/190",kw:["from", "import", "lambda"],
    codigo:"from cero import json, servidor\n\nservidor() \\\n    .get(\"/\", lambda p: {\"hola\": \"mundo\"}) \\\n    .get(\"/saludo/{nombre}\", lambda p: {\"saludo\": \"hola, \" + p.variable(\"nombre\")}) \\\n    .post(\"/eco\", lambda p: json(p.json())) \\\n    .escuchar()"},
  php:{nom:"PHP",arch:"app.php",dir:"ejemplos/php",inst:"git clone --depth 1 --filter=blob:none --sparse https://github.com/Andre031222/Cero vendor/cero && git -C vendor/cero sparse-checkout set php",estado:1,req:"191/191",kw:["require", "use", "function", "fn", "string"],
    codigo:"<?php\n\nrequire __DIR__ . '/../../php/cero.php';\n\nuse Cero\\Peticion;\nuse function Cero\\{json, servidor};\n\nservidor()\n    ->get('/', fn() => ['hola' => 'mundo'])\n    ->get('/saludo/{nombre}', fn(string $nombre) => ['saludo' => \"hola, $nombre\"])\n    ->post('/eco', fn(Peticion $p) => json($p->json()))\n    ->escuchar();"},
  go:{nom:"Go",arch:"main.go",dir:"ejemplos/go",inst:"go get github.com/Andre031222/Cero/go",estado:1,req:"149/196",kw:["package", "import", "func", "return", "any"],
    codigo:"package main\n\nimport cero \"github.com/Andre031222/Cero/go\"\n\nfunc main() {\n\tcero.Servidor().\n\t\tGet(\"/\", func(*cero.Peticion) any { return map[string]string{\"hola\": \"mundo\"} }).\n\t\tGet(\"/saludo/{nombre}\", func(p *cero.Peticion) any {\n\t\t\treturn map[string]string{\"saludo\": \"hola, \" + p.Variable(\"nombre\")}\n\t\t}).\n\t\tPost(\"/eco\", func(p *cero.Peticion) any { return cero.JSON[any](p) }).\n\t\tEscuchar()\n}"},
  cs:{nom:"C#",arch:"Program.cs",dir:"ejemplos/csharp",inst:"dotnet add reference ../Cero/csharp/Cero/Cero.csproj",estado:1,req:"154/196",kw:["using", "new"],
    codigo:"using Cero;\n\nnew Servidor()\n    .Get(\"/\", _ => new { hola = \"mundo\" })\n    .Get(\"/saludo/{nombre}\", c => new { saludo = $\"hola, {c.Variable(\"nombre\")}\" })\n    .Post(\"/eco\", c => c.Json())\n    .Escuchar();"},
  ts:{nom:"TypeScript",marca:"TS",arch:"app.ts",dir:"ejemplos/typescript",inst:"git clone --depth 1 --filter=blob:none --sparse https://github.com/Andre031222/Cero && git -C Cero sparse-checkout set typescript && node Cero/typescript/empaquetar.ts && npm install ./Cero/typescript",estado:1,req:"153/196",kw:["import", "from"],
    codigo:"import { json, servidor } from \"cero\"\n\nservidor()\n  .get(\"/\", () => ({ hola: \"mundo\" }))\n  .get(\"/saludo/{nombre}\", (p) => ({ saludo: `hola, ${p.variable(\"nombre\")}` }))\n  .post(\"/eco\", (p) => json(p.json()))\n  .escuchar()"}
}

export const TERM = [
  ["p","$ curl 127.0.0.1:8080/"],["e",'{"hola":"mundo"}'],
  ["p","$ curl 127.0.0.1:8080/saludo/mundo"],["e",'{"saludo":"hola, mundo"}'],
  ["p","$ curl -d '{\"a\":1}' 127.0.0.1:8080/eco"],["e",'{"a":1}'],
  ["p","$ curl -s -o /dev/null -w '%{http_code}\\n' -d 'no' 127.0.0.1:8080/eco"],["v","400"]
]

export const DEMO = {
  api:{tit:"GET /tareas/42",pie:{es:"Ruteo, conversión de variables y errores con forma, todos con número en el contrato.",en:"Routing, variable conversion and shaped errors, each numbered in the contract."},l:[
    [">","GET /tareas/42 HTTP/1.1",""],["<","200 OK · application/json","o"],["<",'{"id":42,"hecha":false}',"g"],
    [">","GET /tareas/abc HTTP/1.1",""],["<",{es:"400 · la variable no convierte   RUT-015",en:"400 · variable does not convert   RUT-015"},"x"],
    [">","DELETE /salud HTTP/1.1",""],["<",{es:"405 · hay ruta, no ese verbo     RUT-009",en:"405 · route exists, verb doesn't  RUT-009"},"y"]]},
  ia:{tit:"GET /chat · text/event-stream",pie:{es:"Si el cliente cierra, el manejador se entera y deja de generar tokens.",en:"When the client hangs up, the handler finds out and stops generating tokens."},l:[
    [">","GET /chat?q=hola",""],["<","200 · text/event-stream","o"],["<","data: Hola","g"],["<","data: , soy","g"],["<","data:  un modelo","g"],["<","data:  que responde","g"],["<",": latido","g"],["×",{es:"cliente se fue → cancelado",en:"client left → cancelled"},"y"]]},
  pagos:{tit:"POST /pagos",pie:{es:"Cada aviso llega firmado y cada cobro lleva su clave: repetirlo devuelve la misma respuesta.",en:"Every notice arrives signed and every charge carries its key: repeating it returns the same answer."},l:[
    [">","POST /pagos  Idempotency-Key: 7f3a…",""],["<",{es:"201 · cobrado 150.00",en:"201 · charged 150.00"},"o"],
    [">","POST /pagos  Idempotency-Key: 7f3a…",""],["<",{es:"201 · repetida, no se cobra",en:"201 · replayed, not charged"},"y"],
    [">",{es:"POST /pagos  firma alterada",en:"POST /pagos  tampered signature"},""],["<",{es:"401 · HMAC no coincide",en:"401 · HMAC mismatch"},"x"]]},
  rt:{tit:"GET /ws · Upgrade: websocket",pie:{es:"Máscara, fragmentos, ping y rechazo por Origin, verificados por el juez.",en:"Masking, fragments, ping and Origin rejection, checked by the judge."},l:[
    [">","GET /ws  Upgrade: websocket",""],["<","101 Switching Protocols","o"],[">",{es:"texto «hola»",en:"text «hello»"},""],["<",{es:"texto «eco: hola»",en:"text «echo: hello»"},"g"],[">","ping",""],["<","pong","g"],
    [">","Origin: https://ajeno.example",""],["<","403 Forbidden","x"]]}
};

export const REQS = [
  ["HTTP-001",{es:"El destino en origin-form DEBE aceptarse.",en:"An origin-form target MUST be accepted."}],
  ["HTTP-007",{es:"Los métodos son sensibles a mayúsculas: get NO DEBE tratarse como GET.",en:"Methods are case-sensitive: get MUST NOT be treated as GET."}],
  ["HTTP-012",{es:"El espacio alrededor del valor DEBE ignorarse.",en:"Whitespace around a header value MUST be ignored."}],
  ["HTTP-018",{es:"Un Content-Length negativo NO DEBE admitirse.",en:"A negative Content-Length MUST NOT be accepted."}],
  ["H2-002",{es:"SETTINGS sobre un flujo distinto de 0 NO DEBE admitirse.",en:"SETTINGS on a stream other than 0 MUST NOT be accepted."}],
  ["H2-008",{es:"CONTINUATION sin un HEADERS delante NO DEBE admitirse.",en:"CONTINUATION without a preceding HEADERS MUST NOT be accepted."}],
  ["H2-029",{es:"Los flujos DEBEN atenderse en paralelo, no en fila.",en:"Streams MUST be served in parallel, not in a queue."}],
  ["SEG-001",{es:"Toda respuesta DEBE llevar X-Content-Type-Options: nosniff.",en:"Every response MUST carry X-Content-Type-Options: nosniff."}],
  ["SEG-013",{es:"Un preflight de origen ajeno DEBE responder 403.",en:"A preflight from a foreign origin MUST get 403."}],
  ["RUT-009",{es:"Sin ruta y con ruta pero sin el verbo DEBEN distinguirse: 404 y 405.",en:"No route and route-without-verb MUST be told apart: 404 and 405."}],
  ["RUT-015",{es:"Una variable que no convierte DEBE responder 400, no 500.",en:"A variable that fails to convert MUST get 400, not 500."}],
  ["SES-004",{es:"Invalidar una sesión DEBE dejarla inutilizable.",en:"Invalidating a session MUST leave it unusable."}],
  ["OBS-015",{es:"DEBE informarse la latencia por ruta, con percentiles.",en:"Per-route latency MUST be reported, with percentiles."}],
  ["OBS-021",{es:"Un usuario no identificado DEBE aparecer con una marca explícita.",en:"An unidentified user MUST appear with an explicit marker."}]
];

export const NODOS = [
  { l: 'java', x: 50.0, y: 14.0, d: '0.0s', pk: true },
  { l: 'rust', x: 75.5, y: 24.5, d: '0.6s', pk: true },
  { l: 'cpp', x: 86.0, y: 50.0, d: '1.2s', pk: true },
  { l: 'cs', x: 75.5, y: 75.5, d: '1.8s', pk: true },
  { l: 'py', x: 50.0, y: 86.0, d: '2.4s', pk: true },
  { l: 'ts', x: 24.5, y: 75.5, d: '3.0s', pk: true },
  { l: 'php', x: 14.0, y: 50.0, d: '3.6s', pk: true },
  { l: 'go', x: 24.5, y: 24.5, d: '4.2s', pk: true },
]

export const STDLIB = [
  ['java', 'JDK 25'], ['rust', 'std'], ['cpp', 'C++23 + POSIX'], ['py', 'stdlib'], ['php', 'PHP 8.5 CLI'], ['go', 'std'],
  ['cs', '.NET'], ['ts', 'Node 26'],
]

export const LOGOS = {
  java: { claro: ['/logos/java.svg', 612, 793, '176 180 260 436'] },
  rust: { claro: ['/logos/rust.svg', 106, 106, '0 0 106 106'], oscuro: ['/logos/rust-oscuro.svg', 108.669, 108.729, '0 0 108.669 108.729'] },
  cpp: { claro: ['/logos/cpp.svg', 306, 344.35, '0 0 306 344.35'] },
  py: { claro: ['/logos/py.svg', 111.161, 134.668, '0 0 111.161 134.668'] },
  php: { claro: ['/logos/php.svg', 711.20123, 383.5975, '0 0 711.20123 383.5975'] },
  go: { claro: ['/logos/go.svg', 207, 78, '0 0 207 78'] },
}

export const ATRIBUCIONES = [
  ['java', 'Duke · OpenJDK', 'atJava', 'github.com/openjdk/duke'],
  ['rust', 'Rust', 'atRust', 'github.com/rust-lang/rust-artwork'],
  ['cpp', 'C++', 'atCpp', 'github.com/isocpp/logos'],
  ['py', 'Python', 'atPy', 'python.org/community/logos'],
  ['php', 'PHP', 'atPhp', 'php.net/download-logos.php'],
  ['go', 'Go', 'atGo', 'go.dev/brand'],
]

export const REPO = 'https://github.com/Andre031222/Cero'

export const tr = (x, idioma) => (typeof x === 'string' ? x : x[idioma])
