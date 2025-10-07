import { useState } from "react"
export default function TodoItem({ item }) {
    const [visible, setVisible] = useState(true);
    function handleClick() { setVisible(false) }
    if (!visible) return null;
    return (
        <h3 className="card">{item} <button onClick={handleClick}>✕</button></h3>
    );
}