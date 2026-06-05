/* eslint-disable @typescript-eslint/no-unused-vars */
import Toolbox from './Toolbox';
import FabricEditorCanvas from './FabricEditorCanvas';
import './App.css';
import { useRef, useEffect, useState } from 'react';
import { Canvas } from 'fabric';

function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [canvas, setCanvas] = useState<Canvas | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvasInstance = new Canvas(canvasRef.current, {
      width: 1000,
      height: 500,
    });
    canvasInstance.backgroundColor = "#ffffff";
    canvasInstance.renderAll(); //색깔 강제 렌더링
    setCanvas(canvasInstance);

    return () => {
      //setCanvas(null);
      canvasInstance.dispose();
    };
  }, [canvasRef, setCanvas]);

  return (
    <div className="editor">
      {canvas && <Toolbox canvas={canvas} />}
      <FabricEditorCanvas ref={canvasRef} />
    </div>
  );
}

export default App;