// //frontend // src //components // Sidebar.jsx
// import React, { useEffect, useState } from "react";
// import API from "../api";

// export default function Sidebar({ socket, user, online, onSelectRoom }) {
//   const [users, setUsers] = useState([]);
//   const [search, setSearch] = useState("");

//   useEffect(() => {
//     API.get("/users").then((r) => setUsers(r.data)).catch(() => {});
//   }, []);

//   const handleChatSelect = (other) => {
//     const u1 = user?.id;
//     const u2 = other.id;
//     if (!u1 || !u2) return;

//     const roomId = u1 < u2 ? `user:${u1}:${u2}` : `user:${u2}:${u1}`;
//     onSelectRoom({ id: roomId, name: other.name || other.email });
//     socket?.emit("join", roomId);
//   };

//   const filtered = users.filter((u) =>
//     (u.name || u.email).toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="flex flex-col h-full">
//       {/* Header */}
//       <div className="bg-[#075E54] text-white flex items-center justify-between px-4 py-3">
//         <div className="flex items-center gap-3">
//           <img
//             src={`https://api.dicebear.com/7.x/initials/svg?seed=${user?.name || "User"}`}
//             alt="profile"
//             className="w-10 h-10 rounded-full border border-white"
//           />
//           <span className="font-semibold text-lg">{user?.name || "Loading..."}</span>
//         </div>

//         <button
//           onClick={() => {
//             localStorage.removeItem("token");
//             window.location.reload();
//           }}
//           className="text-sm bg-white text-[#075E54] font-medium px-3 py-1 rounded-md hover:bg-gray-100"
//         >
//           Logout
//         </button>
//       </div>

//       {/* Search */}
//       <div className="p-3 bg-[#f6f6f6] border-b">
//         <input
//           type="text"
//           placeholder="Search or start new chat"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="w-full bg-white border border-gray-300 rounded-full p-2 text-sm focus:ring-2 focus:ring-[#128C7E] outline-none"
//         />
//       </div>

//       {/* Chat List */}
//       <div className="flex-1 overflow-y-auto bg-white">
//         {filtered.map((u) => (
//           <div
//             key={u.id}
//             onClick={() => handleChatSelect(u)}
//             className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 cursor-pointer border-b border-gray-100 transition"
//           >
//             <img
//               src={`https://api.dicebear.com/7.x/initials/svg?seed=${u.name || u.email}`}
//               alt="avatar"
//               className="w-10 h-10 rounded-full"
//             />
//             <div className="flex-1">
//               <div className="flex justify-between">
//                 <h4 className="font-medium text-gray-800">
//                   {u.name || u.email}
//                 </h4>
//                 <span
//                   className={`text-xs ${
//                     online.includes(u.id) ? "text-green-500" : "text-gray-400"
//                   }`}
//                 >
//                   {online.includes(u.id) ? "online" : "offline"}
//                 </span>
//               </div>
//               <p className="text-xs text-gray-500 truncate">
//                 Tap to chat with {u.name || "user"}
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }


// import React, { useEffect, useState } from "react";
// import API from "../api";

// export default function Sidebar({ socket, user, online, onSelectRoom }) {
//   const [users, setUsers] = useState([]);
//   const [search, setSearch] = useState("");

//   useEffect(() => {
//     API.get("/users").then((r) => setUsers(r.data)).catch(() => {});
//   }, []);

//   const handleChatSelect = (other) => {
//     const u1 = user?.id;
//     const u2 = other.id;
//     if (!u1 || !u2) return;
//     const roomId = u1 < u2 ? `user:${u1}:${u2}` : `user:${u2}:${u1}`;
//     onSelectRoom({ id: roomId, name: other.name || other.email });
//     socket?.emit("join", roomId);
//   };

//   const filtered = users.filter((u) =>
//     (u.name || u.email).toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="flex flex-col h-full">
//       {/* Profile Header */}
//       <div className="bg-[#075E54] text-white flex items-center justify-between px-4 py-3 shadow">
//         <div className="flex items-center gap-3">
//           <img
//             src={`https://api.dicebear.com/7.x/initials/svg?seed=${user?.name || "User"}`}
//             alt="profile"
//             className="w-10 h-10 rounded-full border border-white"
//           />
//           <span className="font-semibold text-lg">{user?.name || "Loading..."}</span>
//         </div>
//         <button
//           onClick={() => {
//             localStorage.removeItem("token");
//             window.location.reload();
//           }}
//           className="bg-white text-[#075E54] px-3 py-1 rounded-md text-sm font-medium hover:bg-gray-100"
//         >
//           Sign out
//         </button>
//       </div>

//       {/* Search Bar */}
//       <div className="p-3 bg-[#f6f6f6] border-b border-gray-300">
//         <input
//           type="text"
//           placeholder="Search or start new chat"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="w-full bg-white border border-gray-300 rounded-full px-3 py-2 text-sm focus:ring-2 focus:ring-[#128C7E] outline-none"
//         />
//       </div>

//       {/* Chat List */}
//       <div className="flex-1 overflow-y-auto bg-white">
//         {filtered.map((u) => (
//           <div
//             key={u.id}
//             onClick={() => handleChatSelect(u)}
//             className="flex items-center gap-3 px-4 py-3 hover:bg-[#ebebeb] cursor-pointer border-b border-gray-200"
//           >
//             <img
//               src={`https://api.dicebear.com/7.x/initials/svg?seed=${u.name || u.email}`}
//               alt="avatar"
//               className="w-12 h-12 rounded-full"
//             />
//             <div className="flex-1">
//               <div className="flex justify-between items-center">
//                 <h4 className="font-medium text-gray-900">{u.name || u.email}</h4>
//                 <span
//                   className={`text-xs ${
//                     online.includes(u.id) ? "text-green-500" : "text-gray-400"
//                   }`}
//                 >
//                   {online.includes(u.id) ? "online" : "offline"}
//                 </span>
//               </div>
//               <p className="text-sm text-gray-500 truncate">
//                 Last Message: Hello there 👋
//               </p>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

import React, { useState } from 'react';
import { Search, UserPlus } from 'lucide-react';

const Sidebar = () => {
  const [selectedChat, setSelectedChat] = useState('badro medjahdi');
  const [message, setMessage] = useState('');

  const contacts = [
    { name: 'nasro nasronasro', lastMessage: 'Last Message: 18h', time: '18:14', avatar: null },
    { name: 'Marouane Benbbk', lastMessage: 'Last Message: wee islam', time: '00:33', avatar: null },
    { name: 'abdou habouche', lastMessage: 'Last Message: we islam c...', time: '17:08', avatar: null },
    { name: 'Bourzam Raid', lastMessage: 'Last Message: NebBik rbk', time: '17:01', avatar: null },
    { name: 'ZAKARIA Belhadi', lastMessage: 'Last Message: aya bien', time: '14:31', avatar: null },
    { name: 'raid bourzam', lastMessage: 'Last Message: aya thala', time: '01:26', avatar: null },
    { name: 'badro medjahdi', lastMessage: 'Last Message: bien hmdih', time: '01:25', avatar: null, active: true },
    { name: 'zaki belhadi', lastMessage: 'Last Message: drda', time: '04:00', avatar: null },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Left Sidebar */}
      <div className="w-72 bg-white border-r border-gray-200 flex flex-col">
        {/* User Header */}
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-300 overflow-hidden">
                <img 
                  src="https://via.placeholder.com/40" 
                  alt="User" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <button className="text-sm font-semibold text-gray-900 hover:text-gray-700">
                  Messages
                </button>
              </div>
            </div>
            <button className="px-4 py-1.5 bg-teal-600 text-white text-sm rounded-md hover:bg-teal-700 transition-colors">
              Sign out
            </button>
          </div>
          <p className="text-xs text-gray-600">
            You logged in as <span className="text-teal-600 font-medium">Islem Medjahdi</span>
          </p>
        </div>

        {/* Add Friend Button */}
        <button className="mx-4 mt-4 flex items-center gap-2 text-teal-600 hover:text-teal-700 text-sm font-medium">
          <UserPlus size={18} />
          Add a new friend
        </button>

        {/* Search */}
        <div className="px-4 py-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search"
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Contacts List */}
        <div className="flex-1 overflow-y-auto">
          {contacts.map((contact, index) => (
            <div
              key={index}
              onClick={() => setSelectedChat(contact.name)}
              className={`px-4 py-3 cursor-pointer transition-colors ${
                contact.active ? 'bg-teal-50 border-l-4 border-teal-600' : 'hover:bg-gray-50'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gray-300 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className={`text-sm font-semibold truncate ${
                      contact.active ? 'text-teal-700' : 'text-gray-900'
                    }`}>
                      {contact.name}
                    </h3>
                    <span className="text-xs text-gray-500 ml-2">{contact.time}</span>
                  </div>
                  <p className="text-xs text-teal-600 truncate">{contact.lastMessage}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Chat Header */}
        <div className="bg-teal-600 text-white px-6 py-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20" />
            <div>
              <h2 className="font-semibold">badro medjahdi</h2>
              <p className="text-xs text-teal-100">badro@caar.dz</p>
            </div>
          </div>
        </div>

        {/* Messages Area */}
        <div className="flex-1 bg-gray-100 p-6 overflow-y-auto">
          <div className="max-w-4xl">
            {/* Incoming Message */}
            <div className="mb-4">
              <div className="inline-block bg-white rounded-lg px-4 py-2 shadow-sm">
                <p className="text-sm text-gray-800">Salam islem cv</p>
              </div>
            </div>

            {/* Outgoing Messages */}
            <div className="flex flex-col items-end gap-2 mb-4">
              <div className="bg-teal-600 text-white rounded-lg px-4 py-2 shadow-sm max-w-md">
                <p className="text-sm">cv hmdlh khoya w nta</p>
              </div>
              <div className="bg-teal-600 text-white rounded-lg px-4 py-2 shadow-sm max-w-md">
                <p className="text-sm">bien hmdih</p>
              </div>
            </div>
          </div>
        </div>

        {/* Message Input */}
        <div className="bg-white border-t border-gray-200 p-4">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter a Message"
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
            <button className="px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors font-medium text-sm">
              Send
            </button>
          </div>
          <div className="mt-2 text-right">
            <span className="text-xs text-gray-500">366 / 768</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;