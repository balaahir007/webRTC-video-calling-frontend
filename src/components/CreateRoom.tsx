import { useContext } from "react";
import { SocketContext } from "../Context/SocketContext";

const CreateRoom: React.FC = () => {
  const { socket } = useContext(SocketContext);

  const initRoom = () => {
    console.log("Creating room...");
    socket.emit("create-room");
  };
  return (
      <button
    onClick={initRoom}
    className="bg-blue-600 text-white px-4 py-2 rounded-2xl shadow-md 
               hover:bg-blue-700 hover:shadow-lg transition-all duration-300"
  >
    🚀 Start a New Meeting
  </button>
  );
};
export default CreateRoom;
