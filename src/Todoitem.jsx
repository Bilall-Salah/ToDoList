import { useState } from "react";

export default function TodoItem({ item, setToDoCompleted, setToDoCount }) {
  const [visible, setVisible] = useState(true);
  const [bgColor, setBgColor] = useState("white"); // لون الخلفية
  const [textColor, setTextColor] = useState("black"); // لون النص

  function handleClick() {
    setVisible(false);
    setToDoCount(prev => prev - 1);
  }

  function handleClick2() {
    if (bgColor !== "#95b5f0ff") { // إذا لم يكن أزرق
      setBgColor("#95b5f0ff"); // تغيير الخلفية للأزرق
      setTextColor("white"); // تغيير النص للأبيض
      setToDoCompleted(prev => prev + 1); // زيادة العداد مرة واحدة
    }
  }

  if (!visible) return null;

  return (
      <div className="card" style={{
          position: "relative",
           backgroundColor: bgColor,
          color: textColor,
          
     }}>
      {item }
          <button className="button1"
              onClick={handleClick}
          style={{backgroundColor:bgColor,}}>
        ✕
      </button>
      <button
        className="button2"
        onClick={handleClick2}
        style={{ 
          cursor: "pointer",
          position: "absolute",
          right: "10px",
          top: "7px",
          backgroundColor:bgColor,
          border: "none",
          fontSize: "20px",
        }}
      >
        ✔️
      </button>
    </div>
  );
}
