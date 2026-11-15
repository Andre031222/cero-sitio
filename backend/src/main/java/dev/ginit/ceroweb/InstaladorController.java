package dev.ginit.ceroweb;

import cero.core.Get;
import cero.core.Result;
import cero.core.Route;
import cero.http.HttpException;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;

@Route("/")
public class InstaladorController {

    static final String VERSION = Version.ACTUAL;
    private static final String PAQUETE = Version.PAQUETE;

    @Get("/version")
    public Object version() {
        return Result.text(VERSION).header("Cache-Control", "no-cache");
    }

    @Get("/instalar")
    public Object instalarSh() {
        return guion("/instalador/instalar.sh", "text/x-shellscript; charset=utf-8");
    }

    @Get("/instalar.ps1")
    public Object instalarPs1() {
        return guion("/instalador/instalar.ps1", "text/plain; charset=utf-8");
    }

    @Get(Version.RUTA_PAQUETE)
    public Object paquete() {
        return Result.download(leerBytes("/instalador/" + PAQUETE), PAQUETE, "application/gzip");
    }

    @Get(Version.RUTA_PAQUETE + ".sha256")
    public Object huella() {
        return Result.text(new String(leerBytes("/instalador/" + PAQUETE + ".sha256"),
                StandardCharsets.UTF_8));
    }

    private static Object guion(String recurso, String tipo) {
        return Result.text(new String(leerBytes(recurso), StandardCharsets.UTF_8))
                .header("Content-Type", tipo)
                .header("Cache-Control", "no-cache");
    }

    private static byte[] leerBytes(String recurso) {
        try (InputStream entrada = InstaladorController.class.getResourceAsStream(recurso)) {
            if (entrada == null) {
                throw new HttpException(503, "el instalador no está empaquetado: " + recurso);
            }
            return entrada.readAllBytes();
        } catch (IOException cause) {
            throw new HttpException(500, "no se pudo leer " + recurso, cause);
        }
    }
}
