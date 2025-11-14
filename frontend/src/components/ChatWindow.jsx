// // // frontend // src // components // ChatWindow.jsx

// export default function ChatWindow({ socket, room, user }) {
//   const [messages, setMessages] = useState([]);
//   const [input, setInput] = useState("");
//   const endRef = useRef(null);

//   useEffect(() => {
//     const listener = (e) => {
//       const msg = e.detail;
//       if (msg.room === room?.id) setMessages((m) => [...m, msg]);
//     };
//     window.addEventListener("rtc:message", listener);
//     return () => window.removeEventListener("rtc:message", listener);
//   }, [room]);

//   useEffect(() => {
//     endRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const sendMessage = () => {
//     if (!input.trim() || !socket || !room) return;
//     const msg = {
//       id: Date.now(),
//       room: room.id,
//       user_id: user.id,
//       text: input.trim(),
//       time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
//     };
//     socket.emit("message", msg);
//     setMessages([...messages, msg]);
//     setInput("");
//   };

//   return (
//     <div className="flex flex-col h-full">
//       {/* Header */}
//       <div className="bg-[#075E54] text-white flex items-center px-4 py-3 shadow">
//         {room ? (
//           <>
//             <img
//               src={`https://api.dicebear.com/7.x/initials/svg?seed=${room.name}`}
//               alt="chat"
//               className="w-10 h-10 rounded-full mr-3"
//             />
//             <div>
//               <h2 className="font-semibold text-lg">{room.name}</h2>
//               <p className="text-sm text-gray-200">online</p>
//             </div>
//           </>
//         ) : (
//           <h2 className="text-gray-100">Select a chat to start messaging</h2>
//         )}
//       </div>

//       {/* Chat messages */}
//       <div className="flex-1 overflow-y-auto bg-[#e5ddd5] px-6 py-4 space-y-2">
//         {messages.map((m) => (
//           <div
//             key={m.id}
//             className={`flex ${
//               m.user_id === user.id ? "justify-end" : "justify-start"
//             }`}
//           >
//             <div
//               className={`rounded-lg px-4 py-2 text-sm max-w-xs break-words shadow ${
//                 m.user_id === user.id
//                   ? "bg-[#dcf8c6] text-gray-800"
//                   : "bg-white text-gray-900"
//               }`}
//             >
//               <p>{m.text}</p>
//               <span className="text-[10px] text-gray-500 float-right">
//                 {m.time}
//               </span>
//             </div>
//           </div>
//         ))}
//         <div ref={endRef}></div>
//       </div>

//       {/* Message input */}
//       <div className="bg-[#f0f0f0] px-4 py-3 flex items-center gap-3 border-t">
//         <input
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//           placeholder="Type a message"
//           className="flex-1 bg-white border border-gray-300 rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-[#128C7E] outline-none"
//         />
//         <button
//           onClick={sendMessage}
//           className="bg-[#128C7E] text-white font-semibold px-4 py-2 rounded-full hover:bg-[#0d6e60] transition"
//         >
//           Send
//         </button>
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useRef, useState } from "react";

export default function ChatWindow({ socket, room, user }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const endRef = useRef(null);

  useEffect(() => {
    const listener = (e) => {
      const msg = e.detail;
      if (msg.room === room?.id) setMessages((m) => [...m, msg]);
    };
    window.addEventListener("rtc:message", listener);
    return () => window.removeEventListener("rtc:message", listener);
  }, [room]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim() || !socket || !room) return;
    const msg = {
      id: Date.now(),
      room: room.id,
      user_id: user.id,
      text: input.trim(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    socket.emit("message", msg);
    setMessages([...messages, msg]);
    setInput("");
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-[#075E54] text-white flex items-center px-4 py-3 shadow">
        {room ? (
          <>
            <img
              src={`https://api.dicebear.com/7.x/initials/svg?seed=${room.name}`}
              alt="chat"
              className="w-10 h-10 rounded-full mr-3"
            />
            <div>
              <h2 className="font-semibold text-lg">{room.name}</h2>
              <p className="text-sm text-gray-200">online</p>
            </div>
          </>
        ) : (
          <h2 className="text-gray-100">Select a chat to start messaging</h2>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto bg-[#e5ddd5] px-6 py-4 space-y-3">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.user_id === user.id ? "justify-end" : "justify-start"}`}>
            <div
              className={`rounded-lg px-4 py-2 text-sm max-w-xs break-words shadow ${
                m.user_id === user.id
                  ? "bg-[#dcf8c6] text-gray-800"
                  : "bg-white text-gray-900"
              }`}
            >
              <p>{m.text}</p>
              <span className="text-[10px] text-gray-500 float-right ml-2">
                {m.time}
              </span>
            </div>
          </div>
        ))}
        <div ref={endRef}></div>
      </div>

      {/* Input */}
      <div className="bg-[#f0f0f0] px-4 py-3 flex items-center gap-3 border-t">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Type a message"
          className="flex-1 bg-white border border-gray-300 rounded-full px-4 py-2 text-sm focus:ring-2 focus:ring-[#128C7E] outline-none"
        />
        <button
          onClick={sendMessage}
          className="bg-[#128C7E] text-white font-semibold px-4 py-2 rounded-full hover:bg-[#0d6e60] transition"
        >
          Send
        </button>
      </div>
    </div>
  );
}
