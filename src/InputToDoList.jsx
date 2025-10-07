import { useState } from "react"
import TodoItem from "./Todoitem";
export default function InputToDoList() {
    const [ToDo, setToDo] = useState("");
    const [toDos, setToDos] = useState([]);
    function handleClick(e) {
        e.preventDefault();
        setToDos([...toDos, ToDo])
        setToDo("");
    }
    return (
        <div >
            <div className="InputContainer">
               <input onChange={(e)=>setToDo(e.target.value)} className="input" type="text" placeholder="Write Your To Do List Here." value={ToDo} />
               <button onClick={handleClick} className="button">Add</button>
                <br /> 
            </div>
            
            {toDos.map((item) =>
                <TodoItem item={item} key={item} /> 
            )}

        </div>
    );
}