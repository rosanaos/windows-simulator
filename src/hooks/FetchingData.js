import { useState, useEffect } from "react";
import _ from "lodash";

export default function FetchingDataHandler() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/backend-data")
      .then((res) => res.json())
      .then((data) => {
        if (!_.isEqual(data, files)) setFiles(data);
        setLoading(false);
      });
  }, [files]);

  return {
    files,
    loading,
  };
}
