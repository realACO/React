import Robotdp from "../assets/robot.png";
import Userdp from "../assets/PHOTO.jpeg";
import dayjs from "dayjs";
import "./ChatMessage.css";
export function ChatMessage({ message, sender, time }) {
  console.log(Robotdp);
  return (
    <div
      className={
        sender === "robot" ? "chat-message-robot" : "chat-message-user"
      }
    >
      {sender === "robot" && (
        <img src={Robotdp} className="chat-message-profile"></img>
      )}
      <div className="chat-message-text">
        {message}
        <div className="chattime">{dayjs(time).format("h:mm a")}</div>
      </div>

      {sender === "user" && (
        <img src={Userdp} className="chat-message-profile"></img>
      )}
    </div>
  );
}
