import { memo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import usercontext from './usecontext';
import { useContext } from 'react';

const Home = () => {
   
   
  return (
   <Link to='/users'>users</Link>
  );
};

export default memo(Home);