
import './HomePage.css';
import InputToDoList from './InputToDoList';
import Nav from './Nav';
import { useState } from "react"
export default function HomePage() {
    const [todosCount, setToDoCount] = useState(0);
    const [toDoCompleted, setToDoCompleted] = useState(0);
    return (
        <div>
            <Nav todosCount={todosCount} toDoCompleted={toDoCompleted}  />
            <InputToDoList  setToDoCount={setToDoCount} setToDoCompleted={setToDoCompleted} />
        </div>
    );
}