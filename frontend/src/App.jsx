// // frontend/src/App.jsx
// import React, { useEffect, useState } from "react";
// import { io } from "socket.io-client";
// import { getToken } from "./auth";
// import Sidebar from "./components/Sidebar";
// import ChatWindow from "./components/ChatWindow";
// import AuthForm from "./pages/AuthForm";

// const SOCKET_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

// export default function App() {
//   const [user, setUser] = useState(null);
//   const [socket, setSocket] = useState(null);
//   const [online, setOnline] = useState([]);
//   const [room, setRoom] = useState(null);

//   useEffect(() => {
//     const token = getToken();
//     if (!token) return;

//     try {
//       const payload = JSON.parse(atob(token.split(".")[1]));
//       setUser({
//         id: payload.id,
//         name: payload.name,
//         email: payload.email,
//       });
//     } catch (err) {
//       console.error("Invalid token", err);
//     }

//     const newSocket = io(SOCKET_URL, { auth: { token } });
//     setSocket(newSocket);
//     newSocket.on("presence:update", (list) => setOnline(list));
//     newSocket.on("message", (msg) =>
//       window.dispatchEvent(new CustomEvent("rtc:message", { detail: msg }))
//     );

//     return () => newSocket.disconnect();
//   }, []);

//   if (!getToken()) {
//     return <AuthForm onAuthSuccess={() => window.location.reload()} />;
//   }

//   return (
//     <div className="flex h-screen bg-gray-200">
//       {/* Left sidebar */}
//       <div className="w-1/3 md:w-1/4 bg-white border-r shadow-sm">
//         <Sidebar
//           socket={socket}
//           user={user}
//           online={online}
//           onSelectRoom={setRoom}
//         />
//       </div>

//       {/* Chat area */}
//       <div className="flex-1 bg-gray-100">
//         <ChatWindow socket={socket} user={user} room={room} />
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { getToken } from "./auth";
import Sidebar from "./components/Sidebar";
// import ChatWindow from "./components/ChatWindow";
import AuthForm from "./pages/AuthForm";

const SOCKET_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export default function App() {
  const [user, setUser] = useState(null);
  const [socket, setSocket] = useState(null);
  const [online, setOnline] = useState([]);
  const [room, setRoom] = useState(null);

  useEffect(() => {
    const token = getToken();
    if (!token) return;

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setUser({ id: payload.id, name: payload.name, email: payload.email });
    } catch (err) {
      console.error("Invalid token", err);
    }

    const newSocket = io(SOCKET_URL, { auth: { token } });
    setSocket(newSocket);
    newSocket.on("presence:update", (list) => setOnline(list));
    newSocket.on("message", (msg) =>
      window.dispatchEvent(new CustomEvent("rtc:message", { detail: msg }))
    );

    return () => newSocket.disconnect();
  }, []);

  if (!getToken()) {
    return <AuthForm onAuthSuccess={() => window.location.reload()} />;
  }

  return (
    <div className="">
      {/* Sidebar */}
      <div>
        <Sidebar socket={socket} user={user} online={online} onSelectRoom={setRoom} />
      </div>

      {/* Chat Area
      <div className="flex-1 bg-[#e5ddd5]">
        <ChatWindow socket={socket} user={user} room={room} />
      </div> */}
    </div>
  );
}
