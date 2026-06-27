import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";

import {SignUp} from "./pages/SignUp";
import { Profile } from "./pages/Profile";
import {Login} from "./pages/Login";

export function RouterPage() {
  return (
    
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login />} />
        
      </Routes>
    
  );
}