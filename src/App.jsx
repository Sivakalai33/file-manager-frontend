
import Upload from './components/Upload';
import FileList from './components/FileList';
import './App.css';

function App() {

  return (
    <div className="container">
      <h1>File Manager</h1>

      <Upload refresh={() => window.location.reload()} />
      <FileList />
    </div>
  );
}

export default App;