import { useEffect,useState } from "react";

const Change = (props) => {
const[count,setCount]=useState(0)
const handleclick=()=>{
    setCount(count+1)

}

useEffect(()=>{
    console.log("count updated")
},[count])
  return (
    <>
 <h1>{count}</h1>
<button onClick={handleclick}>click</button>
<button>click</button>
    </>
  );
};

export default Change;