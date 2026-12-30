import { memo } from 'react';

import { Link, useParams } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

const Userdetails = () => {
   

   const location=useLocation()
  return (
    <>
    <div>
      <h2>Userdetail</h2>
      <h1>{location.pathname}</h1>
      {/* <h1>{location.search.name}</h1> */}
       <div> {location.state.name}</div>
     <div> {location.state.email}</div>
    
    </div>
    <Link to={'/users'}>back</Link>
    
    
</>
  );
};

export default memo(Userdetails);