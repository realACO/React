import { useState, useEffect } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
//these were the default images
//vite lets us import any kind of file and things on it will functin according to what file it is
import Robotdp from "./assets/robot.png";
import Userdp from "./assets/user.png";
//when we import we name the componenet wihtout a curly bracket

import "./App.css";
//to load a package from npm we use import function
//namw without / will directly look into node modules
import { Chatbot } from "supersimpledev";
import { ChatInput } from "./components/ChatInput";
//in veet we dont need to wite it jsc seperately
//in npm best pracice is to load the parts of the external library we need from node modules
//we do not need to load the modules using script tag
import ChatMessages from "./components/ChatMessages";

function App() {
  const [chatMessages, setChatMessages] =
    //since we imported useState above we dont need to write React.useState just write useState
    useState(
      JSON.parse(localStorage.getItem("messages")) || [
        {
          // message: "hello",
          // sender: "user",
          // id: "id1",
        },
      ],
    );

  useEffect(() => {
    Chatbot.addResponses({
      goodbye: "Goodbye. Have a great day!",
      "give me a unique id": function () {
        return `Sure! Heres a unique id : ${crypto.randomUUID()}`;
      },
    });
  }, []);

  useEffect(() => {
    localStorage.setItem("messages", JSON.stringify(chatMessages));
  }, [chatMessages]);
  return (
    <div className="app-container">
      {chatMessages.length === 0 && (
        <p className="WelcomeMessage">
          Welcome to the chatbot project! Send a message using text Box
        </p>
      )}
      <ChatMessages chatMessages={chatMessages} />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      ></ChatInput>
    </div>
  );
}

export default App;
