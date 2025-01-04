import "./../../styles/NavegationBar.css";
import { Link } from "react-router-dom";
import { addObject, removeObject } from "../../hooks/ManipulateData";
import { ReactComponent as Arrow } from "./../../images/arrow.svg";
import { ReactComponent as New } from "./../../images/new.svg";
import { ReactComponent as Remove } from "./../../images/remove.svg";
import { useState } from "react";

export default function NavegationBar({ currentFolderName, objSelect }) {
  const [showToNameObject, setShowToNameObject] = useState(false);
  const handleClickToShowNameObject = () => {
    setShowToNameObject(!showToNameObject);
  };

  const previusFolder =
    currentFolderName.split("/").slice(0, -1) != ""
      ? currentFolderName
          .split("/")
          .slice(0, -1)
          .reduce((acc, cur) => {
            return acc + "/" + cur;
          })
      : "";

  return (
    <div className="navegation">
      <div className="nav-utilities">
        <Link to="/fileexplorer" className="icons">
          <Arrow className="arrow-up" />
        </Link>
        <Link to={`/fileexplorer/${previusFolder}`} className="icons">
          <Arrow className="arrow-left" />
        </Link>
        <div className="path">{`C:/${currentFolderName}`}</div>
        {showToNameObject && (
          <NameObject
            currentFolderName={currentFolderName}
            handleClickToShowNameObject={() => handleClickToShowNameObject()}
          />
        )}
      </div>
      <div className="utilities">
        <div
          onClick={() => handleClickToShowNameObject()}
          className="icon-click"
        >
          <New className="smaller-icon" />
          New
        </div>
        <div
          onClick={() =>
            objSelect ? removeObject(currentFolderName, objSelect) : ""
          }
          className="icon-click"
        >
          <Remove className="smaller-icon" />
          Remove
        </div>
      </div>
    </div>
  );
}

function NameObject({ currentFolderName, handleClickToShowNameObject }) {
  const [inputValue, setInputValue] = useState(""); // Estado para armazenar o valor do input

  const handleSubmit = () => {
    if (inputValue.trim()) {
      addObject(currentFolderName, inputValue);
      setInputValue("");
      handleClickToShowNameObject();
    } else {
      alert("Por favor, insira um nome válido.");
    }
  };

  return (
    <div className="nameObject">
      <div>Coloque o nome pretendido</div>
      <input
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)} // Atualiza o estado ao digitar
      />
      <div className="buttons-nameObject">
        <div onClick={handleSubmit}>Submeter</div>
        <div onClick={handleClickToShowNameObject}>Cancelar</div>
      </div>
    </div>
  );
}
