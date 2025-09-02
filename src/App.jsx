 
import { useState } from 'react'
import './App.css'
import Todoinput from './assets/Todoinput'
import Todolist from './assets/Todolist'

function App() {
  const[todos,setTodos]=useState([])
  function addtodo(inputtask){
    setTodos([...todos,inputtask])
  }
  function deletetodo(index){

    let newtodo=[...todos]
    newtodo.splice(index,1)
    setTodos(newtodo)
  }
  return (
    <>
    <h1>ToDo App</h1>
    <Todoinput addtodo={addtodo}></Todoinput>
    {
      todos.map((t,i)=>{
        return(
          <Todolist t={t} key={i} deletetodo={deletetodo} index={i}></Todolist>
        )
      })
    }
    </>
  )
}

export default App
