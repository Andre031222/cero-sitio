export const CASOS = {
  api:{n:"01",t:{es:"Una API",en:"An API"},corto:{es:"una API",en:"an API"},nav:{es:"API",en:"API"},d:{es:"HTTP/1.1 y HTTP/2, ruteo, validación y errores con forma.",en:"HTTP/1.1 and HTTP/2, routing, validation and shaped errors."},ruta:"GET /tareas/{id}"},
  ia:{n:"02",t:{es:"Streaming para IA",en:"AI streaming"},corto:{es:"streaming para IA",en:"AI streaming"},nav:{es:"IA",en:"AI"},d:{es:"Token a token por SSE, con latido y cancelación.",en:"Token by token over SSE, with heartbeat and cancellation."},ruta:"GET /chat"},
  pagos:{n:"03",t:{es:"Pagos",en:"Payments"},corto:{es:"pagos",en:"payments"},nav:{es:"Pagos",en:"Payments"},d:{es:"Idempotencia, HMAC, decimales exactos y auditoría.",en:"Idempotency, HMAC, exact decimals and audit."},ruta:"POST /pagos"},
  rt:{n:"04",t:{es:"Tiempo real",en:"Real time"},corto:{es:"tiempo real",en:"real time"},nav:{es:"Tiempo real",en:"Real time"},d:{es:"WebSocket del RFC 6455: máscara, ping y Origin.",en:"RFC 6455 WebSocket: masking, ping and Origin."},ruta:"GET /ws"}
};

export const LEN = {
  java:{nom:"Java",arch:"App.java",inst:"curl -fsSL cero.ginit.dev/instalar | sh",estado:1,req:"182/182",kw:["public","static","void","return","new","for","if","var","String","final"],
    api:'Cero.app()\n    .routes(r -> r\n        .get("/tareas/{id}", ctx -> Tareas.una(ctx.param("id")))\n        .post("/tareas", ctx -> Tareas.crear(ctx.body())))\n    .port(8080)\n    .start();\n\n// sin Tomcat, sin contenedor',
    ia:'Cero.app()\n    .routes(r -> r.get("/chat", ctx -> ctx.sse(emisor -> {\n        for (String token : modelo.responde(ctx.query("q"))) {\n            if (emisor.cancelado()) return;\n            emisor.data(token);\n        }\n    })))\n    .port(8080)\n    .start();',
    pagos:'Cero.app()\n    .routes(r -> r.post("/pagos", ctx -> {\n        var monto = Monto.exacto(ctx.json("monto"));\n        return Pagos.cobrar(ctx.header("Idempotency-Key"), monto);\n    }))\n    .port(8080)\n    .start();\n\n// BigDecimal, nunca double',
    rt:'Cero.app()\n    .routes(r -> r.ws("/ws", canal -> canal\n        .origen("https://app.local")\n        .alTexto(msg -> canal.enviar("eco: " + msg))))\n    .port(8080)\n    .start();'},
  rust:{nom:"Rust",arch:"main.rs",inst:"cargo add cero-http --git https://github.com/Andre031222/Cero",estado:1,req:"182/182",kw:["fn","let","mut","for","in","if","break","return","use","move"],
    api:'fn main() {\n    let mut app = Cero::new();\n    app.get("/tareas/{id}", |req| tareas::una(req.param("id")));\n    app.post("/tareas", |req| tareas::crear(req.body()));\n    app.run(8080);\n}\n\n// sin tokio, sin runtime externo',
    ia:'fn main() {\n    let mut app = Cero::new();\n    app.get("/chat", |req| sse(move |emisor| {\n        for token in modelo::responde(req.query("q")) {\n            if emisor.cancelado() { break; }\n            emisor.data(token);\n        }\n    }));\n    app.run(8080);\n}',
    pagos:'fn main() {\n    let mut app = Cero::new();\n    app.post("/pagos", |req| {\n        let monto = Decimal::exacto(req.json("monto")?)?;\n        pagos::cobrar(req.header("Idempotency-Key"), monto)\n    });\n    app.run(8080);\n}',
    rt:'fn main() {\n    let mut app = Cero::new();\n    app.ws("/ws", |canal| canal\n        .origen("https://app.local")\n        .al_texto(|msg| format!("eco: {msg}")));\n    app.run(8080);\n}'},
  cpp:{nom:"C++",arch:"main.cpp",inst:"cmake -S . -B build && cmake --build build && ./build/hola",estado:1,req:"175/175",kw:["int","auto","return","for","if","const","break"],
    api:'int main() {\n    cero::Servidor app;\n    app.get("/tareas/{id}", [](auto& req) {\n        return tareas::una(req.param("id"));\n    });\n    app.correr(8080);\n}\n\n// sin asio: POSIX y nada más',
    ia:'int main() {\n    cero::Servidor app;\n    app.get("/chat", [](auto& req) {\n        return cero::sse([&](auto& emisor) {\n            for (const auto& token : modelo::responde(req.query("q"))) {\n                if (emisor.cancelado()) break;\n                emisor.data(token);\n            }\n        });\n    });\n    app.correr(8080);\n}',
    pagos:'int main() {\n    cero::Servidor app;\n    app.post("/pagos", [](auto& req) {\n        auto monto = cero::Decimal::exacto(req.json("monto"));\n        return pagos::cobrar(req.header("Idempotency-Key"), monto);\n    });\n    app.correr(8080);\n}',
    rt:'int main() {\n    cero::Servidor app;\n    app.ws("/ws", [](auto& canal) {\n        canal.origen("https://app.local");\n        canal.al_texto([&](auto msg) { canal.enviar("eco: " + msg); });\n    });\n    app.correr(8080);\n}'},
  py:{nom:"Python",arch:"app.py",inst:"pip install \"git+https://github.com/Andre031222/Cero#subdirectory=python\"",estado:3,kw:["from","import","def","return","for","in","if","break","async","await"],
    api:'from cero import Cero\n\napp = Cero()\n\n@app.get("/tareas/{id}")\ndef una(req):\n    return tareas.una(req.param("id"))\n\napp.run(8080)\n\n# solo la biblioteca estándar',
    ia:'from cero import Cero, sse\n\napp = Cero()\n\n@app.get("/chat")\ndef chat(req):\n    def emitir(emisor):\n        for token in modelo.responde(req.query("q")):\n            if emisor.cancelado: break\n            emisor.data(token)\n    return sse(emitir)\n\napp.run(8080)',
    pagos:'from cero import Cero\nfrom decimal import Decimal\n\napp = Cero()\n\n@app.post("/pagos")\ndef cobrar(req):\n    monto = Decimal(req.json("monto"))\n    return pagos.cobrar(req.header("Idempotency-Key"), monto)\n\napp.run(8080)',
    rt:'from cero import Cero\n\napp = Cero()\n\n@app.ws("/ws", origen="https://app.local")\ndef eco(canal, msg):\n    canal.enviar("eco: " + msg)\n\napp.run(8080)'},
  php:{nom:"PHP",arch:"index.php",inst:"composer require cero/cero",estado:4,kw:["use","new","fn","function","return","foreach","as","if","break"],
    api:'<?php\nuse Cero\\Cero;\n\n$app = new Cero();\n$app->get("/tareas/{id}", fn($req) => Tareas::una($req->param("id")));\n$app->post("/tareas", fn($req) => Tareas::crear($req->body()));\n$app->run(8080);\n\n// sin extensiones de terceros',
    ia:'<?php\nuse Cero\\Cero;\n\n$app = new Cero();\n$app->get("/chat", fn($req) => Cero::sse(function ($emisor) use ($req) {\n    foreach (Modelo::responde($req->query("q")) as $token) {\n        if ($emisor->cancelado()) break;\n        $emisor->data($token);\n    }\n}));\n$app->run(8080);',
    pagos:'<?php\nuse Cero\\Cero;\nuse Cero\\Decimal;\n\n$app = new Cero();\n$app->post("/pagos", function ($req) {\n    $monto = Decimal::exacto($req->json("monto"));\n    return Pagos::cobrar($req->header("Idempotency-Key"), $monto);\n});\n$app->run(8080);',
    rt:'<?php\nuse Cero\\Cero;\n\n$app = new Cero();\n$app->ws("/ws", fn($canal, $msg) => $canal->enviar("eco: " . $msg),\n    origen: "https://app.local");\n$app->run(8080);'}
};

export const TERM = {
  api:[["p","$ curl -i localhost:8080/tareas/42"],["v","HTTP/1.1 200 OK"],["","content-type: application/json"],["","x-content-type-options: nosniff"],["",""],["e",'{"id":42,"hecha":false}']],
  ia:[["p","$ curl -N localhost:8080/chat?q=hola"],["v","HTTP/1.1 200 OK"],["","content-type: text/event-stream"],["",""],["e","data: Hola"],["e","data: , soy un modelo"],["e","data: que responde"],["c",": latido"]],
  pagos:[["p","$ curl -X POST localhost:8080/pagos \\"],["p",'    -H "Idempotency-Key: 7f3a" -d \'{"monto":"150.00"}\''],["v","HTTP/1.1 201 Created"],["e",'{"cobrado":"150.00"}'],["",""],["p","$ !!"],["v","HTTP/1.1 201 Created"],["c",{es:"misma respuesta, ningún segundo cobro",en:"same response, no second charge"}]],
  rt:[["p","$ websocat ws://localhost:8080/ws"],["c","101 Switching Protocols"],["e","> hola"],["v","< eco: hola"],["e","> ping"],["v","< pong"]]
};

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
  { l: 'java', x: 50, y: 16, d: '0s', pk: true },
  { l: 'rust', x: 82.3, y: 39.5, d: '.9s', pk: true },
  { l: 'cpp', x: 70, y: 77.5, d: '1.8s', pk: true },
  { l: 'py', x: 30, y: 77.5, d: '2.7s', pk: 'tenue' },
  { l: 'php', x: 17.7, y: 39.5, d: '0s', pk: false },
]

export const CARRILES = [
  { l: 'java', d: '0s', pq: 'GET / HTTP/1.1', res: '182/182' },
  { l: 'rust', d: '.5s', pq: 'PRI * HTTP/2.0', res: '182/182' },
  { l: 'cpp', d: '1s', pq: 'HEADERS :path', res: '175/175' },
  { l: 'py', d: '1.6s', pq: 'GET / HTTP/1.1', tenue: true, va: 'enMarcha' },
  { l: 'php', d: '0s', va: 'previsto' },
]

export const STDLIB = [
  ['java', 'JDK 25'], ['rust', 'std'], ['cpp', 'C++23 + POSIX'], ['py', 'stdlib'], ['php', null],
]

export const LOGOS = {
  java: { claro: ['/logos/java.svg', 612, 793, '176 180 260 436'] },
  rust: { claro: ['/logos/rust.svg', 106, 106, '0 0 106 106'], oscuro: ['/logos/rust-oscuro.svg', 108.669, 108.729, '0 0 108.669 108.729'] },
  cpp: { claro: ['/logos/cpp.svg', 306, 344.35, '0 0 306 344.35'] },
  py: { claro: ['/logos/py.svg', 111.161, 134.668, '0 0 111.161 134.668'] },
  php: { claro: ['/logos/php.svg', 711.20123, 383.5975, '0 0 711.20123 383.5975'] },
}

export const ATRIBUCIONES = [
  ['java', 'Duke · OpenJDK', 'atJava', 'github.com/openjdk/duke'],
  ['rust', 'Rust', 'atRust', 'github.com/rust-lang/rust-artwork'],
  ['cpp', 'C++', 'atCpp', 'github.com/isocpp/logos'],
  ['py', 'Python', 'atPy', 'python.org/community/logos'],
  ['php', 'PHP', 'atPhp', 'php.net/download-logos.php'],
]

export const REPO = 'https://github.com/Andre031222/Cero'

export const tr = (x, idioma) => (typeof x === 'string' ? x : x[idioma])
