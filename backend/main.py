import os, sys
os.environ.setdefault('TF_ENABLE_ONEDNN_OPTS', '0')

if sys.platform == 'win32':
    import logging
    import asyncio
    from asyncio.proactor_events import BaseProactorEventLoop
    from asyncio import trsock, exceptions

    _orig_start_serving = BaseProactorEventLoop._start_serving

    def _safe_start_serving(self, protocol_factory, sock,
                            sslcontext=None, server=None, backlog=100,
                            ssl_handshake_timeout=None,
                            ssl_shutdown_timeout=None):
        def loop(f=None):
            try:
                if f is not None:
                    try:
                        conn, addr = f.result()
                    except OSError as exc:
                        if getattr(exc, 'winerror', None) in (64, 121, 1236) and not self.is_closed() and sock.fileno() != -1:
                            # Transient client reset during accept; re-arm accept without closing server socket
                            f = self._proactor.accept(sock)
                            self._accept_futures[sock.fileno()] = f
                            f.add_done_callback(loop)
                            return
                        raise
                    if self._debug:
                        logging.getLogger('asyncio').debug("%r got a new connection from %r: %r", server, addr, conn)
                    protocol = protocol_factory()
                    if sslcontext is not None:
                        self._make_ssl_transport(
                            conn, protocol, sslcontext, server_side=True,
                            extra={'peername': addr}, server=server,
                            ssl_handshake_timeout=ssl_handshake_timeout,
                            ssl_shutdown_timeout=ssl_shutdown_timeout)
                    else:
                        self._make_socket_transport(
                            conn, protocol,
                            extra={'peername': addr}, server=server)
                if self.is_closed():
                    return
                f = self._proactor.accept(sock)
            except OSError as exc:
                if sock.fileno() != -1:
                    self.call_exception_handler({
                        'message': 'Accept failed on a socket',
                        'exception': exc,
                        'socket': trsock.TransportSocket(sock),
                    })
                    sock.close()
                elif self._debug:
                    logging.getLogger('asyncio').debug("Accept failed on socket %r", sock, exc_info=True)
            except exceptions.CancelledError:
                sock.close()
            else:
                self._accept_futures[sock.fileno()] = f
                f.add_done_callback(loop)

        self.call_soon(loop)

    BaseProactorEventLoop._start_serving = _safe_start_serving

from neuroinsight.api import create_app
app = create_app()

