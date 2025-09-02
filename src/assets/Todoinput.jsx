import React, { useState } from 'react'

function Todoinput({addtodo}) {
    const [inputtask ,setinputtask]=useState("")
    return (
        <>
        <input type="text" placeholder='Enter text' value={inputtask} onChange={(e)=>setinputtask(e.target.value)}/>
        <button onClick={()=>{addtodo(inputtask);setinputtask("")}}>Add</button>
        </>
    )
}

export default Todoinput
