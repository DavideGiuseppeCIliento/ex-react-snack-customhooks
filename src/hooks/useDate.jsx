import { useEffect, useState } from "react";

export default function useDate() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    // Aggiorna ogni secondo
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    // Pulizia dell'intervallo quando il componente si smonta
    return () => clearInterval(timer);
  }, []);
  return time;
}
