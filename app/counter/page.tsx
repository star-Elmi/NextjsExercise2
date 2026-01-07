"use client" 

import React from 'react'

const page = () => {

    const [count , setCount] = React.useState(0);

    
  return (
    <div>
      {/* <h1>Counter Page</h1> */}
      <p>Count: {count}</p>
      <button className='bg-green-500 w-fit ' onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  )
}

export default page