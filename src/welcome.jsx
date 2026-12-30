import { memo, useCallback, useState } from 'react';
import { useMemo } from 'react';
import { useRef } from 'react';
import usercontext from './usecontext';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import './home.css';
import img from '../src/Media.jpg';
import img1 from '../src/Screenshot (17).png'
import { FaAtom } from "react-icons/fa";
import { BsCompass } from "react-icons/bs";
import axios from 'axios';
import { useEffect } from 'react';
const Welcome = () => {
  const[users,setUsers]=useState([])
useEffect(()=>{
  const fetchdata=async()=>{
    try{
      const response=await axios.get('http://localhost:5000/crud/getusers')
      console.log(response)
      console.log(response.data)
      setUsers(response.data)

    }
    catch(err){
      console.log(err)
    }
  }
  fetchdata()

},[])

  return (
    <>
   {users.map((item,index)=>(
    <div key={index}>
      {item.name}
       {item.email}
    </div>
   ))}

    </>
  );
};

export default memo(Welcome);