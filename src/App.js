import { BrowserRouter, Routes, Route } from "react-router-dom";
import FetchingDataHandler from "./hooks/FetchingData";
import ExplorerFolders from "./components/fileexplorer/ExplorerFolders";
import WindowsBar from "./components/windowsBar/windowsBar";
import WeatherApp from "./components/weatherapp/WeatherApp";

function App() {
  const { files, loading } = FetchingDataHandler();

  return (
    <div>
      {loading ? (
        <h1>Loading...</h1>
      ) : (
        <BrowserRouter>
          <div>
            <Routes>
              <Route path="/" element={null} />
              <Route
                path="/fileexplorer/*"
                element={<ExplorerFolders folders={files} />}
              />
              <Route path="/weatherapp" element={<WeatherApp />} />
            </Routes>
          </div>
          <WindowsBar />
        </BrowserRouter>
      )}
    </div>
  );
}

export default App;
