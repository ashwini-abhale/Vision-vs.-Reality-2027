from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import webbrowser

APP_DIR = Path(__file__).resolve().parent / "reality-check"
HOST, PORT = "127.0.0.1", 8000


def main():
    if not (APP_DIR / "index.html").is_file():
        print("index.html not found. Run structure.py and paste in the code first.")
        return

    handler = partial(SimpleHTTPRequestHandler, directory=str(APP_DIR))

    try:
        server = ThreadingHTTPServer((HOST, PORT), handler)
    except OSError:
        print(f"Could not start on port {PORT}. Close the other program using it, or change PORT.")
        return

    url = f"http://{HOST}:{PORT}"
    print(f"Running at {url} (press Ctrl+C to stop)")
    webbrowser.open(url)

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()