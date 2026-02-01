import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router";
import Welcome from './components/Welcome';
import Signup from './components/Signup';
import Login from './components/Login';
import Account from './components/Account';

const App = () => {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/signup" element={<Signup />}/>
      <Route path="/login" element={<Login />}/>
      <Route path="/account" element={<Account />}/>
    </Routes>
  </BrowserRouter>
  )
}

export default App