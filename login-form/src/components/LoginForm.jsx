import { useState } from "react";
import Paragraph from "./Paragraph";
import Button from "./Button";
import TextBox from "./TextBox";
function LoginForm() {
  const [buttonPressed, setButtonPressed] = useState(false);
  function clickhandler() {
    setButtonPressed(!buttonPressed);
  }

  return (
    <>
      <Paragraph></Paragraph>
      <TextBox
        buttonPressed={buttonPressed}
        clickhandler={clickhandler}
      ></TextBox>
      <Button></Button>
    </>
  );
}
export default LoginForm;
