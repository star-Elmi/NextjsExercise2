import React from 'react'

const page = async () => {
    const data = await fetch('https://jsonplaceholder.typicode.com/users/1')
    const result = await data.json()
  return (
    


    
    <div>page</div>
  )
}

export default page
