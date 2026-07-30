import type { Server as HttpServer } from 'node:http';
import { Server } from 'socket.io';

export const createSocketServer = (server: HttpServer) => {
  return new Server(server, {
    cors: {
      origin: true,
      credentials: true
    }
  });
};
