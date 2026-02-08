import "./TextBox.css";
export default function TextBox({ buttonPressed, clickhandler }) {
  return (
    <>
      <div>
        <input placeholder="Email" className="TextBox"></input>
      </div>
      <div>
        <input
          placeholder="Password"
          className="TextBox"
          type={buttonPressed ? "text" : "password"}
        ></input>
        <button onClick={clickhandler}>
          {buttonPressed ? "hide" : "show"}
        </button>
      </div>
    </>
  );
}
