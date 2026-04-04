/* eslint-disable prettier/prettier */
import React, { useState } from "react";
import {
  CCard,
  CCardBody,
  CButton,
  CFormInput,
} from "@coreui/react";

import { auth } from "../../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 🔐 LOGIN FUNCTION
  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please enter email & password");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      window.location.hash = "/dashboard";
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <CCard className="p-4 shadow-lg" style={{ width: "350px" }}>
        <CCardBody>

          <h3 className="mb-4 text-center">Login</h3>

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

          <CButton color="primary" className="w-100 mb-2" onClick={handleLogin}>
            Login
          </CButton>

          {/* 🔗 Signup Redirect */}
          <p style={{ textAlign: "center", marginTop: "10px" }}>
            Don't have an account?{" "}
            <span
              style={{ color: "blue", cursor: "pointer" }}
              onClick={() => window.location.hash = "/signup"}
            >
              Signup
            </span>
          </p>

        </CCardBody>
      </CCard>
    </div>
  );
};

export default Login;
