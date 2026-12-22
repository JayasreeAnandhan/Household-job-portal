

import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Loading from "./components/Loading";
import Header from "./components/Header";
import Home from "./components/Home";
import Aboutus from "./components/Aboutus";
import Instructions from "./components/Instructions";
import Workers from "./components/Workers";
import Register from "./components/Register";
import Login from "./components/Login";

import {
  Cook,
  HouseMaid,
  Babysitter,
  HomeNurse,
  Driver,
  Gardener
} from "./components/cook";

import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return <Loading onFinish={() => setLoading(false)} />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/home" />} />

        <Route path="/home" element={
          <>
            <Header />
            <Home />
            <Aboutus />
            <Instructions />
            <Workers />
            <Footer />
          </>
        } />

        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route path="/Workers" element={<><Header /><Workers /><Footer /></>} />
        <Route path="/cook" element={<><Header /><Cook /><Footer /></>} />
        <Route path="/housemaid" element={<><Header /><HouseMaid /><Footer /></>} />
        <Route path="/babysitter" element={<><Header /><Babysitter /><Footer /></>} />
        <Route path="/homenurse" element={<><Header /><HomeNurse /><Footer /></>} />
        <Route path="/driver" element={<><Header /><Driver /><Footer /></>} />
        <Route path="/gardener" element={<><Header /><Gardener /><Footer /></>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
