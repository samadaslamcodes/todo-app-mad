// import { useState } from "react";

// import { useState } from "react"

//  function App(){

  
//   function addTodo(event){
//     event.preventDefault();
    

//     // usestate me mein value kabhi bhi is tarha change ni krskata jese :  text ="bla";

//     // jab bhi apko change krni hoto isko is tarha change kro jese : setText('samad')

//     console.log(text)

//     // agar todo ka andar push krana haito hum krenga 

//     todo.push(text) 
//         //  but line 21 me hum  isline me hum react me is tarha push ni kraskata hain state kam ni kregi 
        
//         setTodo([...todo])
//         // isline me ye hua ke app settodo me ek array ko push kraha call krdo phir usko spread operator me jo todo pehle
//         //  rakhawa wo lado aur text lado phir
//         console.log(todo);
//     setText("")

//   }

 

//  const deleteTodo = (index)=>{
//   console.log(index);
//   todo.splice(index, 1)
//   setTodo([...todo])
//  }

//  const editedTodo = (index)=>{
//   console.log(index);
//   const samad = prompt("enter update val")
//   todo[index] = samad;
//   setTodo([...todo])
//   // todo[index].text = samad;

//   setTodo([...todo])

//  }


//   return(
// <>

// <h1>Todo-App by Abdul Samad </h1>
// <form onSubmit={addTodo}>
//   <input type="text" placeholder="enter text here" onChange={(event)=> setText(event.target.value)} value={text} />
//   <button type>addTodo</button>
// </form>
// <ul>
//   {todo.map((item,index)=>{
//     return <li key={index}>{item}
//    <button onClick={()=>deleteTodo(index)}>delete</button>
//    <button onClick={()=>editedTodo(index)}>edit</button>
//     </li>
//   })}
// </ul>
// </>

//   )
//  }
//  export default App

import { useState } from "react"


function App(){

   const [text, setText]= useState("")

  const [todo,setTodo]= useState([])


  function addTodos(event){
    event.preventDefault();

    console.log(text)

    todo.push(text)

    setTodo([...todo])

    console.log(todo);

    setText('')
    

  }
   function deleteTodo(index) {
    const updatedTodos = todo.filter((_, i) => i !== index)
    setTodo(updatedTodos)
  }

  return(
    <>
   <h1>Todo by samad aslam</h1>
   <form onSubmit={addTodos}>
   <input type="text" placeholder="Enter your text here " onChange={(event)=> setText(event.target.value)} value={text} />
   <button> Add todo</button>
   </form>
   <ul>
    {todo.map((item,index)=>{
      return <li key={index}>{item}
    <button onClick={() => deleteTodo(index)}>Delete</button>
     
      </li>
    })}
    
   </ul>

    </>

  )
}
export default App