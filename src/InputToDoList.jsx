import { useState, useEffect } from "react"; // لازم تستورد useEffect
import TodoItem from "./Todoitem";

export default function InputToDoList({ setToDoCount, setToDoCompleted }) {
  const [ToDo, setToDo] = useState("");
  const [toDos, setToDos] = useState([]);
  const [message, setMessage] = useState("");

  // ✅ استرجاع المهام المحفوظة عند أول تشغيل
  useEffect(() => {
    const savedTodos = JSON.parse(localStorage.getItem("todos"));
    if (savedTodos) {
      setToDos(savedTodos);
      setToDoCount(savedTodos.length);
    }
  }, []);

  // ✅ حفظ المهام تلقائيًا كل مرة تتغير
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(toDos));
  }, [toDos]); // <-- هنا كان عندك خطأ بسيط: كتبت (todos) بدل (toDos)

  function handleClick(e) {
    e.preventDefault();

    if (ToDo.trim() === "") {
      setMessage("⚠️ Please write something before adding!");
      return;
    }

    // ✅ إضافة مهمة جديدة
    const updatedList = [...toDos, ToDo];
    setToDos(updatedList);
    setToDo("");
    setToDoCount((prev) => prev + 1);

    setMessage("✅ Thank you for adding!");
    setTimeout(() => setMessage(""), 2000);
  }

  return (
    <div>
      <div className="InputContainer">
        <div className="inb">
          <input
            onChange={(e) => setToDo(e.target.value)}
            className="input"
            type="text"
            placeholder="Write your To Do here..."
            value={ToDo}
          />
          <button onClick={handleClick} className="button">
            Add
          </button>
          <br />
        </div>
        <div className="message">
          <p>{message}</p>
        </div>
      </div>

      {toDos.map((item, index) => (
        <TodoItem
          key={index}
          item={item}
          setToDoCount={setToDoCount}
          setToDoCompleted={setToDoCompleted}
        />
      ))}
    </div>
  );
}
