import { useState } from "react";

import axios from "axios";
import { API_URL } from "../config";
import "./AdminLogin.css";

import {
  useNavigate
} from "react-router-dom";

import {
  signInWithPopup
} from "firebase/auth";

import {
  auth,
  provider
} from "../firebase";

const AdminLogin = () => {

  const [formData, setFormData] =
    useState({

      email: "",

      password: "",

    });

  const navigate =
    useNavigate();

  /* INPUT CHANGE */

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value,

    });

  };

  /* ADMIN LOGIN */

  const handleSubmit =
    async (e) => {

    e.preventDefault();

    try {

      const response =
        await axios.post(

          `${API_URL}/api/admin/login`,

          formData

        );

      console.log(
        response.data
      );

      /* SAVE ADMIN */

      localStorage.setItem(

        "adminUser",

        JSON.stringify({

          email:
            formData.email,

        })

      );

      alert(
        "Login Success"
      );

      navigate(
        "/admin-dashboard"
      );

    } catch (error) {

      console.log(error);

      alert(
        "Invalid Credentials"
      );

    }

  };

  /* GOOGLE LOGIN */

  const handleGoogleLogin =
    async () => {

    try {

      const result =
        await signInWithPopup(
          auth,
          provider
        );

      const user =
        result.user;

      console.log(user);

      /* SAVE USER TO DATABASE */

      await axios.post(

        `${API_URL}/api/save-user`,

        {

          name:
            user.displayName,

          email:
            user.email,

          image:
            user.photoURL,

          googleId:
            user.uid,

        }

      );

      alert(
        "Google Login Success"
      );

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <section className="admin-page">

      <div className="overlay">

        <div className="admin-card">

          {/* LEFT */}

          <div className="admin-left">

            <h1>
              ನಮ್ಮ ಹೊಯ್ಸಳ
            </h1>

            <p>

              Welcome to the
              Hoysala Admin Portal.

              Manage your business,
              printing services,
              photography,
              and digital products
              securely.

            </p>

          </div>

          {/* RIGHT */}

          <div className="admin-right">

            <form
              onSubmit={
                handleSubmit
              }
            >

              <h2>
                Admin Login
              </h2>

              {/* Email */}

              <div className="input-box">

                <input

                  type="email"

                  name="email"

                  placeholder=
                  "Enter Email"

                  value={
                    formData.email
                  }

                  onChange={
                    handleChange
                  }

                  required

                />

              </div>

              {/* Password */}

              <div className="input-box">

                <input

                  type="password"

                  name="password"

                  placeholder=
                  "Enter Password"

                  value={
                    formData.password
                  }

                  onChange={
                    handleChange
                  }

                  required

                />

              </div>

              {/* Login Button */}

              <button type="submit">

                Login

              </button>

              {/* Google Login */}

              <button

                type="button"

                onClick={
                  handleGoogleLogin
                }

                style={{
                  marginTop: "15px",
                  background:
                    "#ffffff",
                  color: "#111",
                }}

              >

                Continue With Google

              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
};

export default AdminLogin;