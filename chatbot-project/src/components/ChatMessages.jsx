// import { useState, useRef } from "react";
import { ChatMessage } from "./ChatMessage";
import { useAutoScroll } from "./useAutoScroll";
import "./ChatMessages.css";
//it manages what messages are send
function ChatMessages({ chatMessages }) {
  // useEffect lets us run a function after update of change have occure to the component
  const chatMessagesRef = useAutoScroll([chatMessages]);
  return (
    <div className="chat-messages-container" ref={chatMessagesRef}>
      {chatMessages.map((chatMessage) => {
        return (
          <>
            <ChatMessage
              message={chatMessage.message}
              sender={chatMessage.sender}
              key={chatMessage.id}
            />
          </>
        );
      })}
    </div>
  );
}

//we dont use curly bracket when we export like this'
//
export default ChatMessages;
