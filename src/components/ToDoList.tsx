import { useEffect, useState } from "react"

function ToDoList(){

    const [todos, setTodos] = useState<string[]>(["Alma", "Körte"])

    const [text, setText] = useState("Szilva")

    const [size, setSize] = useState(100)

    const addToTodos = () => {
        if(text.length > 0){
            setTodos(prev => [text, ...prev])
            setText("")
        }
    }

    useEffect(()=>{
        setSize(text.length + 1)
    },[text])
    return(<>
        <input style={{width: size + "rem"}} type="text" value={text} onChange={(e)=>setText(e.target.value)}/>
        <button onClick={addToTodos}>+</button>
        <ul>
            { todos.map(todo => <li>{todo}</li>) }
        </ul>
    </>)
}

export default ToDoList