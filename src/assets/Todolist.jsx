import React from 'react'

function Todolist(prop) {
    return (
        <>
        <ul>
            <li >
                {
                    prop.t
                }
            </li>
            <i class="fa-solid fa-trash" onClick={()=>
                prop.deletetodo(prop.index)
                }></i>
        </ul>
        </>
    )
}

export default Todolist
