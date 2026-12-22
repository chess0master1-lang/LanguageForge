"""Local test server: python scripts/dev/serve.py <port> [directory]
Python's own http.server queues 5 connections and closes each after one file, so a page that asks for many files at once
gets some of them cut off or refused. This one keeps connections open and queues 512, like a real web host."""
import functools, http.server, sys

class Server(http.server.ThreadingHTTPServer):
    request_queue_size = 512
    daemon_threads = True

class Handler(http.server.SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    timeout = 30
    def end_headers(self):
        self.send_header('Cache-Control', 'no-cache')   # an edited file is seen on the next load
        super().end_headers()
    def log_message(self, fmt, *args):
        if len(args) > 1 and str(args[1])[:1] in '45': super().log_message(fmt, *args)

if __name__ == '__main__':
    root = sys.argv[2] if len(sys.argv) > 2 else '.'
    Server(('127.0.0.1', int(sys.argv[1])), functools.partial(Handler, directory=root)).serve_forever()
