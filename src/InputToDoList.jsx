import { useState } from "react"
import TodoItem from "./Todoitem";

export default function InputToDoList({ setToDoCount, setToDoCompleted }) {
    const [ToDo, setToDo] = useState("");
    const [toDos, setToDos] = useState([]);
    const [message, setMessage] = useState("");
  

    function handleClick(e) {
        e.preventDefault();
        if (ToDo == "") {
            setMessage("⚠️ Please write something before adding!")
            return;
        }
        setToDos([...toDos, ToDo])
        setToDo("");
        setToDoCount(prev => prev + 1);
        setMessage(" Thank you for adding!")
        setTimeout(() => {
            setMessage(""); 
        }, 2000);
    }

    return (
        <div>
            <div className="InputContainer">
                <div className="inb">
                    <input
                        onChange={(e) => setToDo(e.target.value)}
                        className="input"
                        type="text"
                        placeholder="Write Your To Do List Here."
                        value={ToDo}
                    />
                    <button onClick={handleClick} className="button">Add</button>
                    <br />
                </div>
                <div className="message">
                    <p>{message}</p>
                </div>
            </div>

            {toDos.map((item) =>
                <TodoItem
                    setToDoCount={setToDoCount}
                    setToDoCompleted={setToDoCompleted}
                    item={item}
                    key={item}
                />
            )}
        </div>
    );
}

