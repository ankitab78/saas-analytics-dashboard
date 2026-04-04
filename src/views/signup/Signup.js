/* eslint-disable prettier/prettier */
import React, { useState } from "react";
import {
  CCard,
  CCardBody,
  CButton,
  CFormInput,
} from "@coreui/react";

import { auth } from "../../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";

const Signup = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Account created successfully 🎉");

      // 👉 login page pe bhej do
      window.location.hash = "/login";

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <CCard className="p-4" style={{ width: "350px" }}>
        <CCardBody>

          <h3 className="mb-4 text-center">Signup</h3>

          <CFormInput
            type="email"
            placeholder="Enter Email"
            className="mb-3"
            onChange={(e) => setEmail(e.target.value.trim())}
          />

          <CFormInput
            type="password"
            placeholder="Enter Password"
            className="mb-4"
            onChange={(e) => setPassword(e.target.value.trim())}
          />

          <CButton color="success" className="w-100" onClick={handleSignup}>
            Create Account
          </CButton>

        </CCardBody>
      </CCard>
    </div>
  );
};

export default Signup;
