
// import Counter from "../app/counter/page";
// import Timepage from "./time/page";

import SlowComponent from "../app/SlowComponent/page";
import { Suspense } from "react";

export default function Home() {
  return (
    <>
     {/* <h1>Counter Demo</h1>

    <Counter/> */}
      {/* <Timepage/> */}
      <p>Current Server Time : {new Date().toLocaleTimeString()}</p>
  
    <Suspense fallback={<div>Loading Slow Component...</div>}>
    
      <SlowComponent />
    </Suspense>
    </>
   

  );
}
