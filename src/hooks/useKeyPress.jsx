import { useEffect, useState } from "react";

export default function useKeyPress(targetKey) {
  const [press, setPress] = useState(false);

  function handleKeyDown(e) {
    if (e.key === targetKey) {
      setPress(true);
    }
  }

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return press;
}
