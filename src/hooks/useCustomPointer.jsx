// hooks/useCustomPointer.js
import { useState, useEffect } from "react";

export default function useCustomPointer(content) {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", onMove);

    // nascondi cursore nativo finché l'hook è montato
    const prevCursor = document.body.style.cursor;
    document.body.style.cursor = "none";

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.body.style.cursor = prevCursor || "default";
    };
  }, []);

  const style = {
    position: "fixed",
    left: pos.x,
    top: pos.y,
    transform: "translate(-50%, -50%)",
    pointerEvents: "none",
    fontSize: "2rem",
    zIndex: 9999,
  };

  return <div style={style}>{content}</div>;
}
