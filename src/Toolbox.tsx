import { Canvas, FabricImage } from 'fabric';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

type ToolboxProps = {
  canvas: Canvas;
};


const Toolbox = ({ canvas }: ToolboxProps) => {
  function fileHandler(e : React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = async (ev) => {
      const result = ev.target?.result as string | null;
      if (!result) return;
      const image = await FabricImage.fromURL(result);
      image.scale(0.5);
      canvas.add(image);
      canvas.centerObject(image);
      canvas.setActiveObject(image);
    };

    reader.readAsDataURL(file);
    e.currentTarget.value = '';
  }

  return (
    <div className="toolbox">
      <button title="Add image">
        <FontAwesomeIcon icon="image" />
        <input
          type="file"
          accept=".png, .jpg, .jpeg"
          onChange={fileHandler} />
      </button>
    </div>
  );
};

export default Toolbox;