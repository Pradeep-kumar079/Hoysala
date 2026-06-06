import { useState } from "react";

import axios from "axios";

import "./Navbar.css";

import {
  signInWithPopup,
  signOut,
} from "firebase/auth";

import {
  auth,
  provider,
} from "../firebase";

const Navbar = () => {

  const [user, setUser] =
    useState(null);

  /* GOOGLE LOGIN */

  const handleGoogleLogin =
    async () => {

    try {

      const result =
        await signInWithPopup(
          auth,
          provider
        );

      const loggedUser =
        result.user;

      /* SAVE USER STATE */

      setUser(loggedUser);

      console.log(loggedUser);

      /* SAVE USER TO DATABASE */

      await axios.post(
        "http://localhost:5000/api/save-user",
        {

          name:
            loggedUser.displayName,

          email:
            loggedUser.email,

          image:
            loggedUser.photoURL,

          googleId:
            loggedUser.uid,

        }
      );

      console.log(
        "User saved to MongoDB"
      );

    } catch (error) {

      console.log(error);

    }

  };

  /* LOGOUT */

  const handleLogout =
    async () => {

    await signOut(auth);

    setUser(null);

  };

  return (

    <nav className="navbar">

      <div className="nav-container">

        {/* LOGO */}

        <div className="logo">

          ನಮ್ಮ ಹೊಯ್ಸಳ

        </div>

        {/* NAVIGATION */}

        <ul className="nav-links">

          <li>Home</li>

          <li>About</li>

          <li>Services</li>

          <li>Contact</li>

          {/* USER */}

          {user ? (

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >

              {/* USER IMAGE */}

              <img

                src={
                  user.photoURL
                }

                alt="profile"

                style={{

                  width: "40px",

                  height: "40px",

                  borderRadius: "50%",

                  objectFit:
                    "cover",

                }}

              />

              {/* USER NAME */}

              <span
                style={{
                  color: "white",
                  fontWeight: "600",
                }}
              >

                {
                  user.displayName
                }

              </span>

              {/* LOGOUT */}

              <button

                className="login-btn"

                onClick={
                  handleLogout
                }

              >

                Logout

              </button>

            </div>

          ) : (

            <button

              className="login-btn"

              onClick={
                handleGoogleLogin
              }

            >

              Login with Google

            </button>

          )}

        </ul>

      </div>

    </nav>
  );
};

export default Navbar;