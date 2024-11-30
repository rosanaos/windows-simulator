import { BrowserRouter, Routes, Route } from "react-router-dom";
import ExplorerFolders from "./components/fileexplorer/ExplorerFolders";
import FetchingDataHandler from "./hooks/FetchingData";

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
      </BrowserRouter>
      )}
  </div>
  );
}

export default App;
