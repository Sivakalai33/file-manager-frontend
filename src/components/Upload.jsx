
import { useState } from 'react';
import { uploadFile } from '../services/api';

function Upload({ refresh }) {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    if (!file) return alert("Select file");

    await uploadFile(file);
    alert("Uploaded");
    setFile(null);
    refresh();
  };

  return (
    <div className="card">
      <h2>Upload File</h2>

      <input type="file" onChange={(e) => setFile(e.target.files[0])} />

      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}

export default Upload;