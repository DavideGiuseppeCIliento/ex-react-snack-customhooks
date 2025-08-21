import { useState } from "react";

export default function useSwitch(initialValue = false) {
  const [isOn, setIsOn] = useState(initialValue);
  function toggle() {
    if (isOn === false) {
      setIsOn(true);
    } else {
      setIsOn(false);
    }
  }

  return [isOn, toggle];
}
