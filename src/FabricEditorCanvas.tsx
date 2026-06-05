import { forwardRef } from 'react';

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
const EditorCanvas = forwardRef<HTMLCanvasElement, {}>((props, ref) => {
  return (
    <div className="canvasbox">
      <canvas ref={ref} width="1000" height="500"></canvas>
    </div>
  );
});

export default EditorCanvas;