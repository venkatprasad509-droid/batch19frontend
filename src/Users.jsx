import { memo } from 'react';
import { data, Link } from 'react-router-dom';
import usercontext from './usecontext';
import { useContext } from 'react';

const Users = () => {
 
  
  return (
    <>
   <Link to='/users/2' state={{name:"user2",email:"user2@gmail.com"}}>single user</Link>
    </>
  );
};

export default memo(Users);