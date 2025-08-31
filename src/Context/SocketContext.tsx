import React, { createContext } from "react";
import { io, Socket } from "socket.io-client";

const ws_server = "http://localhost:8000";

// Context type = Socket or null
export const SocketContext = createContext<Socket | null>(null);

// Initialize socket
const socket: Socket = io(ws_server);

interface SocketProviderProps {
  children: React.ReactNode;
}

export const SocketProvider: React.FC<SocketProviderProps> = ({ children }) => {
  return (
    <SocketContext.Provider value={socket}>
      {children}
    </SocketContext.Provider>
  );
};
