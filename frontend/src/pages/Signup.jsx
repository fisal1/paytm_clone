import { Button } from "../components/Button";
import { ButtonWarning } from "../components/ButtonWarning";
import { Heading } from "../components/Heading";
import { InputBox } from "../components/InputBox";
import { SubHeading } from "../components/SubHeading";
import { useState } from "react";
import axios from "axios";

export const Signup = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSignup() {
    try {
      const res = await axios.post(
        "http://localhost:3000/api/v1/user/signup",
        {
          firstName,
          lastName,
          email,
          password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      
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
            label={"Enter your information to create an account"}
          ></SubHeading>
          <InputBox
            label="First Name"
            placeholder="Mohd"
            onChange={(e) => setFirstName(e.target.value)}
          />

          <InputBox
            label="Last Name"
            placeholder="Fisal"
            onChange={(e) => setLastName(e.target.value)}
          />

          <InputBox
            label="Email"
            placeholder="mohdfisal@gmail.com"
            onChange={(e) => setEmail(e.target.value)}
          />

          <InputBox
            label="Password"
            placeholder="••••••"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="pt-4">
            <Button label="Sign Up" onClick={handleSignup} />
          </div>

          <ButtonWarning
            label="Already have an account?"
            buttonText="Login"
            exlink="/signin"
          />
        </div>
      </div>
    </div>
  );
};
