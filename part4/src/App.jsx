import { Canvas } from '@react-three/fiber';
import Three from './component/three/Three';
import './App.css';

function App() {
  return (
    <div id="three-canvas-container">
      <Canvas>
        {/* <ambientLight intensity={0.5} /> */}
        {/* <directionalLight position={[5, 5, 5]} /> */}
        <Three />
      </Canvas>
    </div>
  );
}

export default App;
