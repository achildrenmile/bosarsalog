import { io, Socket } from 'socket.io-client';

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket) {
    // Read the token on every (re)connect, it may have been renewed since
    socket = io('/', { auth: cb => cb({ token: localStorage.getItem('token') }) });
  }
  return socket;
}

export function disconnectSocket(): void {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}
