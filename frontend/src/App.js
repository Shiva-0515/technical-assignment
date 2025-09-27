import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';
import './App.css';

function App() {
  return (
    <div className='app-container'>
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
        Pipeline Overview
      </h2>
      <PipelineToolbar />
      <PipelineUI />
      <SubmitButton />
    </div>
  );
}

export default App;
