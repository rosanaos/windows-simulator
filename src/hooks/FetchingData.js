import { useState, useEffect } from "react";

export default function FetchingDataHandler() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => {
        setFiles(data[0]["folders"])
        setLoading(false);
      })
  }, []);

    return {
        files,
        loading,
    }
}