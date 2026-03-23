import React from "react";
import Navbar from "./Navbar";
import Header from "./Header";
import Video from "./Video";
import { FaLinkedin } from "react-icons/fa";
const App = () => {
  return (
    <div>
      <Header />
      <Video />
      <FaLinkedin />
    </div>
  );
};

export default App;
