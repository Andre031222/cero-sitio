export const CASOS = {
  api:{n:"01",t:{es:"Una API",en:"An API"},corto:{es:"una API",en:"an API"},nav:{es:"API",en:"API"},d:{es:"HTTP/1.1 y HTTP/2, ruteo, validación y errores con forma.",en:"HTTP/1.1 and HTTP/2, routing, validation and shaped errors."},ruta:"GET /tareas/{id}"},
  ia:{n:"02",t:{es:"Streaming para IA",en:"AI streaming"},corto:{es:"streaming para IA",en:"AI streaming"},nav:{es:"IA",en:"AI"},d:{es:"Token a token por SSE, con latido y cancelación.",en:"Token by token over SSE, with heartbeat and cancellation."},ruta:"GET /chat"},
  pagos:{n:"03",t:{es:"Pagos",en:"Payments"},corto:{es:"pagos",en:"payments"},nav:{es:"Pagos",en:"Payments"},d:{es:"Idempotencia, HMAC, decimales exactos y auditoría.",en:"Idempotency, HMAC, exact decimals and audit."},ruta:"POST /pagos"},
  rt:{n:"04",t:{es:"Tiempo real",en:"Real time"},corto:{es:"tiempo real",en:"real time"},nav:{es:"Tiempo real",en:"Real time"},d:{es:"WebSocket del RFC 6455: máscara, ping y Origin.",en:"RFC 6455 WebSocket: masking, ping and Origin."},ruta:"GET /ws"}
};

export const LEN = {
  java:{nom:"Java",arch:"App.java",dir:"ejemplos/java",inst:"cd java && mvn -q install -DskipTests",estado:1,req:"183/183",kw:["import", "void"],
    codigo:"import cero.core.Cero;\nimport cero.core.Result;\n\nvoid main() {\n    Cero.app()\n            .get(\"/\", c -> Map.of(\"hola\", \"mundo\"))\n            .get(\"/saludo/{nombre}\", c -> Map.of(\"saludo\", \"hola, \" + c.variable(\"nombre\")))\n            .post(\"/eco\", c -> Result.json(c.json()))\n            .listen();\n}"},
  rust:{nom:"Rust",arch:"main.rs",dir:"ejemplos/rust",inst:"cargo add cero-http --git https://github.com/Andre031222/Cero",estado:1,req:"183/183",kw:["use", "fn"],
    codigo:"use cero_http::{json, servidor};\nuse std::io;\n\nfn main() -> io::Result<()> {\n    servidor()\n        .get(\"/\", |_| json!({\"hola\": \"mundo\"}))\n        .get(\"/saludo/{nombre}\", |c| json!({\"saludo\": format!(\"hola, {}\", c.variable(\"nombre\"))}))\n        .post(\"/eco\", |c| c.cuerpo_json())\n        .escuchar()\n}"},
  cpp:{nom:"C++",arch:"main.cpp",dir:"ejemplos/c++",inst:"FetchContent_Declare(cero GIT_REPOSITORY https://github.com/Andre031222/Cero GIT_TAG main SOURCE_SUBDIR c++)",estado:1,req:"176/176",kw:["using", "namespace", "int", "return", "const"],
    codigo:"#include \"cero/servidor.hpp\"\n\nusing namespace cero;\n\nint main() {\n    return Servidor{}\n        .get(\"/\", [](const Contexto&) { return Objeto{{\"hola\", \"mundo\"}}; })\n        .get(\"/saludo/{nombre}\",\n             [](const Contexto& c) { return Objeto{{\"saludo\", \"hola, \" + c.variable(\"nombre\")}}; })\n        .post(\"/eco\", [](const Contexto& c) { return c.cuerpo_json(); })\n        .escuchar();\n}"},
  py:{nom:"Python",arch:"app.py",dir:"ejemplos/python",inst:"pip install \"git+https://github.com/Andre031222/Cero#subdirectory=python\"",estado:3,kw:["import", "from", "def", "lambda", "return", "if"],
    codigo:"import os\n\nfrom cero.respuesta import en_json\nfrom cero.ruta import Router\nfrom cero.servidor import Servidor\n\n\ndef main():\n    router = Router()\n    router.get(\"/\", lambda p: {\"hola\": \"mundo\"})\n    router.get(\"/saludo/{nombre}\", lambda p: {\"saludo\": \"hola, \" + p.variables[\"nombre\"]})\n    router.post(\"/eco\", lambda p: en_json(p.json()))\n    Servidor(router).escuchar(int(os.environ.get(\"PUERTO\", 8080)))\n\n\nif __name__ == \"__main__\":\n    main()"},
  php:{nom:"PHP",arch:"app.php",dir:"ejemplos/php",inst:"git clone --depth 1 --filter=blob:none --sparse https://github.com/Andre031222/Cero vendor/cero && git -C vendor/cero sparse-checkout set php",estado:1,req:"178/178",kw:["require", "use", "function", "fn", "string"],
    codigo:"<?php\n\nrequire __DIR__ . '/../../php/cero.php';\n\nuse Cero\\Peticion;\nuse function Cero\\{json, servidor};\n\nservidor()\n    ->get('/', fn() => ['hola' => 'mundo'])\n    ->get('/saludo/{nombre}', fn(string $nombre) => ['saludo' => \"hola, $nombre\"])\n    ->post('/eco', fn(Peticion $p) => json($p->json()))\n    ->escuchar();"},
  go:{nom:"Go",arch:"main.go",dir:"ejemplos/go",inst:"go get github.com/Andre031222/Cero/go",estado:3,kw:["package", "import", "func", "return", "any"],
    codigo:"package main\n\nimport cero \"github.com/Andre031222/Cero/go\"\n\nfunc main() {\n\tcero.Servidor().\n\t\tGet(\"/\", func(*cero.Peticion) any { return map[string]string{\"hola\": \"mundo\"} }).\n\t\tGet(\"/saludo/{nombre}\", func(p *cero.Peticion) any {\n\t\t\treturn map[string]string{\"saludo\": \"hola, \" + p.Variable(\"nombre\")}\n\t\t}).\n\t\tPost(\"/eco\", func(p *cero.Peticion) any { return cero.JSON[any](p) }).\n\t\tEscuchar()\n}"}
}

export const TERM = [
  ["p","$ curl 127.0.0.1:8080/"],["e",'{"hola":"mundo"}'],
  ["p","$ curl 127.0.0.1:8080/saludo/ana"],["e",'{"saludo":"hola, ana"}'],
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
  pagos:{tit:"POST /pagos",pie:{es:"Decimales exactos, firma HMAC y rastro de auditoría por cada operación.",en:"Exact decimals, HMAC signature and an audit trail for every operation."},l:[
    [">","POST /pagos  Idempotency-Key: 7f3a…",""],["<",{es:"201 · cobrado 150.00",en:"201 · charged 150.00"},"o"],
    [">","POST /pagos  Idempotency-Key: 7f3a…",""],["<",{es:"201 · repetida, no se cobra",en:"201 · replayed, not charged"},"y"],
    [">",{es:"POST /pagos  firma alterada",en:"POST /pagos  tampered signature"},""],["<",{es:"401 · HMAC no coincide",en:"401 · HMAC mismatch"},"x"],["·",{es:"auditoría: 3 entradas",en:"audit: 3 entries"},"g"]]},
  rt:{tit:"GET /ws · Upgrade: websocket",pie:{es:"Máscara, fragmentos, ping y rechazo por Origin, verificados por el juez.",en:"Masking, fragments, ping and Origin rejection, checked by the judge."},l:[
    [">","GET /ws  Upgrade: websocket",""],["<","101 Switching Protocols","o"],[">",{es:"texto «hola»",en:"text «hello»"},""],["<",{es:"texto «eco: hola»",en:"text «echo: hello»"},"g"],[">","ping",""],["<","pong","g"],
    [">","Origin: https://ajeno.example",""],["<","403 Forbidden","x"]]},
  cs:{nom:"C#",arch:"Program.cs",dir:"ejemplos/csharp",inst:"dotnet add reference ../Cero/csharp/Cero/Cero.csproj",estado:3,kw:["using", "new"],
    codigo:"using Cero;\n\nnew Servidor()\n    .Get(\"/\", _ => new { hola = \"mundo\" })\n    .Get(\"/saludo/{nombre}\", c => new { saludo = $\"hola, {c.Variable(\"nombre\")}\" })\n    .Post(\"/eco\", c => c.Json())\n    .Escuchar();"},
  ts:{nom:"TypeScript",marca:"TS",arch:"app.ts",dir:"ejemplos/typescript",inst:"git clone --depth 1 --filter=blob:none --sparse https://github.com/Andre031222/Cero && git -C Cero sparse-checkout set typescript && node Cero/typescript/empaquetar.ts && npm install ./Cero/typescript",estado:3,kw:["import", "from"],
    codigo:"import { json, servidor } from \"cero\"\n\nservidor()\n  .get(\"/\", () => ({ hola: \"mundo\" }))\n  .get(\"/saludo/{nombre}\", (p) => ({ saludo: `hola, ${p.variable(\"nombre\")}` }))\n  .post(\"/eco\", (p) => json(p.json()))\n  .escuchar()"}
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
  { l: 'cs', x: 75.5, y: 75.5, d: '1.8s', pk: 'tenue' },
  { l: 'py', x: 50.0, y: 86.0, d: '2.4s', pk: 'tenue' },
  { l: 'ts', x: 24.5, y: 75.5, d: '3.0s', pk: 'tenue' },
  { l: 'php', x: 14.0, y: 50.0, d: '3.6s', pk: true },
  { l: 'go', x: 24.5, y: 24.5, d: '4.2s', pk: 'tenue' },
]

export const CARRILES = [
  { l: 'java', d: '0s', pq: 'GET / HTTP/1.1', res: '183/183' },
  { l: 'rust', d: '.5s', pq: 'PRI * HTTP/2.0', res: '183/183' },
  { l: 'cpp', d: '1s', pq: 'HEADERS :path', res: '176/176' },
  { l: 'py', d: '1.6s', pq: 'GET / HTTP/1.1', tenue: true, va: 'enMarcha' },
  { l: 'php', d: '2.1s', pq: 'PRI * HTTP/2.0', res: '178/178' },
  { l: 'go', d: '2.6s', pq: 'GET / HTTP/1.1', tenue: true, va: 'enMarcha' },
  { l: 'cs', d: '3.1s', pq: 'GET / HTTP/1.1', tenue: true, va: 'enMarcha' },
  { l: 'ts', d: '3.6s', pq: 'GET / HTTP/1.1', tenue: true, va: 'enMarcha' },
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
