import React, { createContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import SocketIoClient from "socket.io-client";

const ws_server = "http://localhost:8000";

// Context type = Socket or null
export const SocketContext = createContext<any | null>(null);

// Initialize socket
const socket = SocketIoClient(ws_server);

interface SocketProviderProps {
  children: React.ReactNode;
}

export const SocketProvider: React.FC<SocketProviderProps> = ({ children }) => {
  const navigate = useNavigate();
  useEffect(() => {
    const enterRoom = ({ roomId }: { roomId: string }) => {
      if(!roomId) return;  
      navigate(`/room/${roomId}`);
    };
    socket.on('room-created',enterRoom )
  }, []);
  return (
    <SocketContext.Provider value={{ socket }}>
      {children}
    </SocketContext.Provider>
  );
};
