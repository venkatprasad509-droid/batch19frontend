
import React from "react";
import "./App.css";
import { Routes,Route }  from 'react-router-dom';
import Home from "./Home";
import Users from "./Users";
import Welcome from "./welcome";
import Userdetails from './Userdetails'
import Usercontext from "./usecontext";
function App() {
  const data="usercontext data";
  return (
    <>
<Usercontext.Provider value={data}>
    <Routes>
      <Route path="/" element={<Welcome />}></Route>
<Route path="/home" element={<Home />}></Route>
<Route path="/users" element={<Users />}></Route>
<Route path="/users/2" element={<Userdetails />}></Route>
</Routes>

</Usercontext.Provider>
   

    
    
    </>
  
    
  );
}

export default App;
