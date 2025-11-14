// frontend // src // components // ChatMessage.jsx

import React from "react";

export default function ChatMessage({ msg }) {
  const isMe = msg.from === "me";

  return (
    <div
      className={`flex ${
        isMe ? "justify-end" : "justify-start"
      } mb-2`}
    >
      <div
        className={`max-w-xs p-2 rounded-lg text-sm ${
          isMe
            ? "bg-teal-600 text-white rounded-br-none"
            : "bg-gray-200 text-gray-800 rounded-bl-none"
        }`}
      >
        {msg.text}
      </div>
    </div>
  );
}
