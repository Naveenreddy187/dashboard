import React from "react";

import ReactDOM from "react-dom/client";

import { BrowserRouter } from "react-router-dom";

import App from "./App";

import "./index.css";

import { AuthProvider } from "./context/AuthContext";

import { TaskProvider } from "./context/TaskContext";

import { NoteProvider } from "./context/NoteContext";

import { ThemeProvider } from "./context/ThemeContext";
import { ProfileProvider } from "./context/ProfileContext";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <TaskProvider>
            <NoteProvider>
              <ProfileProvider>
              <App />
              </ProfileProvider>
            </NoteProvider>
          </TaskProvider>
        </AuthProvider>
        
      </ThemeProvider>
    </BrowserRouter>
  </React.StrictMode>
  
);