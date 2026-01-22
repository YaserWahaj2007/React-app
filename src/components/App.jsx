import react, { useState } from "react";

function App(){
   
   const[inputText, setInputText] = useState("")
  const[items, setItems] = useState([])

   function handleChange(event){
    const newValue = event.target.value
    setInputText(newValue)
   }

   function addItem(){
    setItems((prevItems) => {
      return [...prevItems, inputText]
    })

    setInputText("")
   }


  return <div className="center">
      <h1>Make Your List</h1><br/>
      <input placeholder="Add to List" value={inputText} onChange={handleChange}/><br/>
      <button type="submit" onClick={addItem}>Add</button>
      
    <ul>
      {items.map( todoItem => <li>{todoItem}</li>)}
   </ul>
  
  </div>
}

export default App;