
import { useEffect, useState } from 'react';
import { getFiles, deleteFile, downloadFile } from '../services/api';

function FileList() {
  const [files, setFiles] = useState([]);

  const loadFiles = async () => {
    const res = await getFiles();
    setFiles(res.data);
  };

  const handleDelete = async (id) => {
    await deleteFile(id);
    loadFiles();
  };

  useEffect(() => {
    loadFiles();
  }, []);

  return (
    <div className="card">
      <h2>Files</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Filename</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {files.map(file => (
            <tr key={file.id}>
              <td>{file.id}</td>
              <td>{file.filename}</td>
              <td>
                <a href={downloadFile(file.id)}>Download</a>
                <button onClick={() => handleDelete(file.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default FileList;