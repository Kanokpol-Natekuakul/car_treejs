import React from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import { Route, Routes } from "react-router-dom";

const App = () => {
  return <div className="text-zinc-100 bg-zinc-950">
    <Navbar/>
    <main className="min-h-screen">
      <Routes>
        <Route path="/" element={<HomePage/>}/>
      </Routes>
    </main>
    <Footer/>
  </div>;
};

export default App;
