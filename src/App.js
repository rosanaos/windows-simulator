import { BrowserRouter, Routes, Route } from "react-router-dom";
import ExplorerFolders from "./components/fileexplorer/ExplorerFolders";
import FetchingDataHandler from "./hooks/FetchingData";
import WindowsBar from "./components/windowsBar";

function App() {
  const {files, loading} = FetchingDataHandler()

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
        <WindowsBar />
      </BrowserRouter>
      )}
  </div>
  );
}

export default App;
