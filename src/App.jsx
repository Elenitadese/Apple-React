import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./assets/css/styles.css";

import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";
import Alert from "./Components/Main/Alert";
import Section1 from "./Components/Main/Section1";
import Section2 from "./Components/Main/Section2";
import Section3 from "./Components/Main/Section3";
import Section4 from "./Components/Main/Section4";
import Section5 from "./Components/Main/Section5";
import Section6 from "./Components/Main/Section6";
import AppleYoutube from "./Components/Appleyoutube/AppleYoutube";

function App() {
  return (
    <Router>
      <Header />
      <Alert />

      <Routes>
        {/* Home */}
        <Route
          path="/"
          element={
            <>
              <Section1 />
              <Section2 />
              <Section3 />
              <Section4 />
              <Section5 />
              <Section6 />
            </>
          }
        />

        {/* Other sample routes */}
        <Route path="/mac" element={<Section1 />} />
        <Route path="/iphone" element={<Section2 />} />
        <Route path="/ipad" element={<Section3 />} />
        <Route path="/watch" element={<Section4 />} />
        <Route path="/tv" element={<Section5 />} />
        <Route path="/music" element={<Section6 />} />

        {/* ✅ YouTube route */}
        <Route path="/youtube" element={<AppleYoutube />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
