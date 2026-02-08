import { useState } from "react";
import { Chatbot } from "supersimpledev";
import "./ChatInput.css";
import dayjs from "dayjs";

export function ChatInput({ chatMessages, setChatMessages }) {
  const [inputText, setInputText] = useState("");
  const [isLoading, setisLoading] = useState(false);

  function saveInputText(event) {
    setInputText(event.target.value);
  }
  function handleKeyDown(event) {
    if (event.key === "Enter") sendMessage();
    if (event.key === "Escape") setInputText("");
  }

  async function sendMessage() {
    if (isLoading || inputText === "") return;
    setisLoading(true);
    setInputText("");
    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: "user",
        id: crypto.randomUUID(),
        time: dayjs().valueOf(),
      },
    ];
    setChatMessages([
      ...newChatMessages,
      {
        message: (
          <img
            className="LoadingSymbol"
            src="https://supersimple.dev/images/loading-spinner.gif"
          ></img>
        ),
        sender: "robot",
        id: crypto.randomUUID(),
      },
    ]);
    const response = await Chatbot.getResponseAsync(inputText);
    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: "robot",
        id: crypto.randomUUID(),
        time: dayjs().valueOf(),
      },
    ]);

    setInputText("");
    setisLoading(false);
  }
  function clearButton() {
    setChatMessages([]);
  }
  return (
    <div className="chat-input-container">
      <input
        value={inputText}
        onChange={saveInputText}
        onKeyDown={handleKeyDown}
        placeholder="Send a message to ChatBot"
        size="30"
        className="chat-input"
      ></input>
      <button onClick={sendMessage} className="send-button">
        Send
      </button>
      <button className="Clear-button" onClick={clearButton}>
        {" "}
        Clear
      </button>
    </div>
  );
}
