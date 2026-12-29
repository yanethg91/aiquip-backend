"""Servidor estático con fallback SPA para pruebas QA del frontend aiQuip."""
import http.server
import os
import socketserver
import sys

ROOT = sys.argv[1] if len(sys.argv) > 1 else "."
PORT = int(sys.argv[2]) if len(sys.argv) > 2 else 9911


class SPAHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        path = self.translate_path(self.path)
        if not os.path.exists(path) and not os.path.isdir(path):
            # Fallback SPA: rutas del router de Angular -> index.html
            self.path = "/index.html"
        return super().do_GET()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()


socketserver.ThreadingTCPServer.allow_reuse_address = True
os.chdir(ROOT)
httpd = socketserver.ThreadingTCPServer(("0.0.0.0", PORT), SPAHandler)
print(f"SPA server en http://localhost:{PORT}", flush=True)
httpd.serve_forever()
