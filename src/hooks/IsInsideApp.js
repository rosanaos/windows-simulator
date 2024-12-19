import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; // Usar useNavigate para navegação

export default function IsInsideApp() {
  const [insideApp, setInsideApp] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    navigate(insideApp);
  }, [insideApp]);

  const setAndNavigate = (path) => {
    setInsideApp(path);
  };

  return { insideApp, setAndNavigate };
}
