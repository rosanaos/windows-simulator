import { useState, useEffect } from "react";

export default function Clock() {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const hours = now.getHours().toString().padStart(2, "0");
      const minutes = now.getMinutes().toString().padStart(2, "0");

      setDate(`${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`);
      setTime(`${hours}:${minutes}`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ textAlign: "center", margin: "0.5rem" }}>
      <div>{date}</div>
      <div>{time}</div>
    </div>
  );
}
