package dev.ginit.ceroweb;

import cero.core.Body;
import cero.core.Get;
import cero.core.Post;
import cero.core.Result;
import cero.core.Route;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

@Route("/api")
public class ModulosController {

    public record Modulo(String nombre, String necesita, int clases, int kb, String hace) {
    }

    public record Seleccion(List<String> modulos) {
    }

    private static final Map<String, Modulo> CATALOGO = new LinkedHashMap<>();

    static {
        registrar(new Modulo("cero-http", null, 43, 129,
                "Servidor HTTP/1.1 y HTTP/2 con un hilo virtual por conexión. TLS recargable, sesiones "
                        + "enchufables, multipart, gzip, estáticos con rangos y WebSocket."));
        registrar(new Modulo("cero-core", "cero-http", 71, 190,
                "Rutas, inyección, JSON, validación declarativa, seguridad, métricas, caché, "
                        + "eventos, tareas, OpenAPI, idiomas, trazado W3C, salud y zonas que se repintan solas."));
        registrar(new Modulo("cero-view", "cero-core", 9, 38,
                "Plantillas compiladas con herencia, bucles e inclusión. El escapado HTML es el "
                        + "comportamiento por defecto, no una opción que se olvida."));
        registrar(new Modulo("cero-data", "cero-core", 16, 48,
                "JDBC directo sin ORM: pool, transacciones, repositorios y sesiones en tabla."));
        registrar(new Modulo("cero-adapter-servlet", "cero-core", 4, 13,
                "Desplegar la misma aplicación dentro de Tomcat 10.1+, para migrar sin salto."));
        registrar(new Modulo("cero-launcher", null, 1, 9,
                "Empaqueta aplicación y framework en un jar ejecutable con java -jar."));
    }

    private static void registrar(Modulo m) {
        CATALOGO.put(m.nombre(), m);
    }

    @Get("/modulos")
    public Object catalogo() {
        return CATALOGO.values();
    }

    @Post("/seleccion")
    public Object resolver(@Body Seleccion peticion) {
        List<String> pedidos = peticion == null || peticion.modulos() == null
                ? List.of() : peticion.modulos();

        List<String> desconocidos = pedidos.stream().filter(n -> !CATALOGO.containsKey(n)).toList();
        if (!desconocidos.isEmpty()) {
            return Result.json(Map.of(
                    "error", "módulo desconocido",
                    "modulos", desconocidos,
                    "disponibles", CATALOGO.keySet())).status(422);
        }

        Set<String> resueltos = new LinkedHashSet<>();
        for (String nombre : pedidos) {
            arrastrar(nombre, resueltos);
        }

        int kb = resueltos.stream().mapToInt(n -> CATALOGO.get(n).kb()).sum();
        int clases = resueltos.stream().mapToInt(n -> CATALOGO.get(n).clases()).sum();

        Map<String, Object> salida = new LinkedHashMap<>();
        salida.put("pedidos", pedidos);
        salida.put("resueltos", resueltos);
        salida.put("arrastrados", resueltos.stream().filter(n -> !pedidos.contains(n)).toList());
        salida.put("kb", kb);
        salida.put("clases", clases);
        salida.put("pom", pom(resueltos));
        return salida;
    }

    static boolean existe(String nombre) {
        return CATALOGO.containsKey(nombre);
    }

    static int cuantos() {
        return CATALOGO.size();
    }

    static String pomDe(java.util.Collection<String> modulos) {
        return pom(new LinkedHashSet<>(modulos));
    }

    static void arrastrar(String nombre, Set<String> dentro) {
        Modulo m = CATALOGO.get(nombre);
        if (m == null || dentro.contains(nombre)) {
            return;
        }
        if (m.necesita() != null) {
            arrastrar(m.necesita(), dentro);
        }
        dentro.add(nombre);
    }

    private static String pom(Set<String> resueltos) {
        List<String> declarables = new ArrayList<>();
        for (String nombre : resueltos) {
            boolean loArrastraOtro = resueltos.stream()
                    .anyMatch(otro -> nombre.equals(CATALOGO.get(otro).necesita()));
            if (!loArrastraOtro) {
                declarables.add(nombre);
            }
        }
        StringBuilder sb = new StringBuilder();
        for (String nombre : declarables) {
            sb.append("<dependency>\n")
              .append("    <groupId>dev.ginit.cero</groupId>\n")
              .append("    <artifactId>").append(nombre).append("</artifactId>\n")
              .append("    <version>").append(Version.ACTUAL).append("</version>\n")
              .append("</dependency>\n");
        }
        return sb.toString().trim();
    }
}
