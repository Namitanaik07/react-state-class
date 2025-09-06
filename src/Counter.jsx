import { useState } from "react";

export default function Counter(){
    let [count, setCount] = useState(0);
    console.log("count"+  count);
    //console.log(setCount);
    console.log("component rendered");
    let incCounter = () => {
       setCount((currCount)=> {return currCount+1});
       setCount((currCount)=> {return currCount+1});
       setCount((currCount)=> {return currCount+1});
        //setCount(count+1);// setCount is async so call back function can be used
    };
   

    return (
        <div>
            <h2>Counter={count}</h2>
            <button onClick={incCounter}>Click me Hahha</button>
        </div>
    );
}