package dev.ginit.ceroweb;

import cero.core.Cero;
import cero.core.Cors;
import cero.http.Server;
import cero.http.StaticFiles;

public final class App {

    private static final int PUERTO_POR_DEFECTO = 8080;

    private App() {
    }

    public static void main(String[] args) throws InterruptedException {
        int puerto = args.length > 0 ? Integer.parseInt(args[0]) : PUERTO_POR_DEFECTO;

        Server servidor = Cero.app()
                .port(puerto)
                .loadConfig()
                .use(Cors.allowing("http://localhost:5180", "http://127.0.0.1:5180"))
                .controllers(ModulosController.class, DescargaController.class,
                             InstaladorController.class)
                .fallback(StaticFiles.fromClasspath("front").spa()
                        .cacheControl("public, max-age=31536000, immutable"))
                .start();

        servidor.await();
    }
}
