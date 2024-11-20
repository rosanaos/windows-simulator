import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ExplorerFolders from "./components/Pages/ExplorerFolders";

function App() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false)
  console.log(files)

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => {
        setFiles(data[0]["folders"])
        setLoading(false);
      })
  }, []);

  return (
    <div>
      {loading ? (<h1>Loading...</h1>) : (
      <BrowserRouter>
        <div>
          <h1>File Explorer</h1>
          <Routes>
            <Route path="/*" element={<ExplorerFolders folders={files} />} />
          </Routes>
        </div>
      </BrowserRouter>
      )}
  </div>
  );
}

export default App;
