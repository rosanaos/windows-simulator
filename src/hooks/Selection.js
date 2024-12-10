import { useState } from "react";

export default function Selection() {
  const [select, setSelect] = useState("");

  const hadleSelectChanges = (selecting) => {
    setSelect(selecting);
  };

  return {
    select,
    hadleSelectChanges,
  };
}
