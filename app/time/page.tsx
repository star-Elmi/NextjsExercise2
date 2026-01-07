import React from 'react'

const Timepage = () => {
    const now = new Date().toLocaleTimeString();
    return (
        <div>
            <p>Current Server Time : {now}</p>
        </div>
    )
}

export default Timepage