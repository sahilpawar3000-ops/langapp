import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App.jsx";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Word from "./pages/Word.jsx";
import Flashcards from "./pages/Flashcards.jsx";
import Simplifier from "./pages/Simplifier.jsx";
import VoiceBot from "./pages/VoiceBot.jsx";
import Payment from "./pages/Payment.jsx";
import RolePlay from "./pages/RolePlay.jsx";

import Layout from "./components/Layout.jsx";
import "./styles/theme.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/login" element={<Login />} />

      {/* All pages inside layout */}
      <Route
        path="/dashboard"
        element={
          <Layout>
            <Dashboard />
          </Layout>
        }
      />
      <Route
        path="/word"
        element={
          <Layout>
            <Word />
          </Layout>
        }
      />
      <Route
        path="/flashcards"
        element={
          <Layout>
            <Flashcards />
          </Layout>
        }
      />
      <Route
        path="/simplifier"
        element={
          <Layout>
            <Simplifier />
          </Layout>
        }
      />
      <Route
        path="/voicebot"
        element={
          <Layout>
            <VoiceBot />
          </Layout>
        }
      />
      <Route
        path="/payment"
        element={
          <Layout>
            <Payment />
          </Layout>
        }
      />
      <Route
        path="/roleplay"
        element={
          <Layout>
            <RolePlay />
          </Layout>
        }
      />
    </Routes>
    
  </BrowserRouter>
);
