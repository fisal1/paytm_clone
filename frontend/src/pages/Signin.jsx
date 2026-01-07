import { Button } from "../components/Button";
import { ButtonWarning } from "../components/ButtonWarning";
import { Heading } from "../components/Heading";
import { InputBox } from "../components/InputBox";
import { SubHeading } from "../components/SubHeading";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const Signin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSignin() {
    try {
      const res = await axios.post(
        "http://localhost:3000/api/v1/user/signin",
        {
          email,
          password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      localStorage.setItem("token", res.data.token);

      // ✅ 2. Redirect
      navigate("/dashboard");
    } catch (err) {
      console.log("ERROR 👉", err);
      console.log("RESPONSE 👉", err.response);
      alert(err.response?.data?.message || "Signup failed");
    }
  }
  return (
    <div className="bg-slate-300 h-screen flex justify-center">
      <div className="flex flex-col justify-center">
        <div className="rounded-lg bg-white w-80 text-center p-2 h-max px-4">
          <Heading label={"Sign Up"}></Heading>
          <SubHeading
            label={"Enter your credential to access your account"}
          ></SubHeading>
          <InputBox
            placeholder={"mohdfisal@gmail.com"}
            label={"Email"}
            onChange={(e) => setEmail(e.target.value)}
          ></InputBox>
          <InputBox
            placeholder={""}
            label={"Password"}
            onChange={(e) => setPassword(e.target.value)}
          ></InputBox>

          <div>
            <Button label={"Sign In"} onClick={handleSignin}></Button>
          </div>
          <ButtonWarning
            label={"Don't have an account"}
            buttonText={"Sign Up"}
            exlink={"/signup"}
          />
        </div>
      </div>
    </div>
  );
};
