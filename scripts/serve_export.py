"""Serve the static export locally at /portfolio/ for QA.

Usage:
    python scripts/serve_export.py --port 4173 --root out --base /portfolio
"""

from __future__ import annotations

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path


class BasePathHandler(SimpleHTTPRequestHandler):
    base_path = "/portfolio"

    def _strip_base(self) -> None:
        base = self.base_path.rstrip("/")
        path = self.path.split("?", 1)[0]
        if path == base:
            self.path = "/" + ("?" + self.path.split("?", 1)[1] if "?" in self.path else "")
        elif path.startswith(base + "/"):
            self.path = self.path[len(base):]

    def do_GET(self) -> None:  # noqa: N802
        self._strip_base()
        super().do_GET()

    def do_HEAD(self) -> None:  # noqa: N802
        self._strip_base()
        super().do_HEAD()

    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--port", type=int, default=4173)
    parser.add_argument("--root", default="out")
    parser.add_argument("--base", default="/portfolio")
    args = parser.parse_args()

    root = Path(args.root).resolve()
    if not (root / "index.html").exists():
        raise SystemExit(f"No index.html in {root}. Run `npm run build` first.")

    BasePathHandler.base_path = args.base
    handler = partial(BasePathHandler, directory=str(root))
    server = ThreadingHTTPServer(("127.0.0.1", args.port), handler)
    print(f"Serving {root} at http://127.0.0.1:{args.port}{args.base}/")
    print("Press Ctrl+C to stop.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")


if __name__ == "__main__":
    main()
