import React, { useState, useEffect } from "react";
import * as ImageTracer from "imagetracerjs";

// ... (Keep all your helper constants and functions)
const presets = [
  "default",
  "posterized1",
  "posterized2",
  "posterized3",
  "curvy",
  "sharp",
  "detailed",
  "smoothed",
  "grayscale",
  "fixedpalette",
  "randomsampling1",
  "randomsampling2",
  "artistic1",
  "artistic2",
  "artistic3",
  "artistic4",
  "custom",
];
const updateSlider =
  (set: Function) => (e: React.ChangeEvent<HTMLInputElement>) => {
    set(e.target.value);
  };
const updateToggle =
  (set: Function) => (e: React.ChangeEvent<HTMLInputElement>) => {
    set(e.target.checked);
  };
const updateSelect =
  (set: Function) => (e: React.ChangeEvent<HTMLSelectElement>) => {
    set(e.target.value);
  };
const scaletres = (tres: number) => {
  if (tres < 10) return tres / 100;
  if (tres <= 20) return (tres - 10) / 20;
  if (tres <= 30) return (tres - 20) / 10;
  if (tres <= 40) return (tres - 30) / 5;
  return tres - 40;
};
const colorsamplingModes: { [key: number]: string } = {
  0: "disabled",
  1: "random sample",
  2: "deterministic sample",
};
const layeringModes: { [key: number]: string } = {
  0: "sequential",
  1: "parallel",
};
// ...

// Renamed from App
const PortraitVectorConverter = () => {
  const [selectedPreset, setPreset] = useState("default");
  const [selectedFile, setFile] = useState<string | undefined>(undefined);

  // ... (Keep all your other useState hooks)
  const [ltres, setLtres] = useState(1);
  const [qtres, setQtres] = useState(1);
  // ... (etc.)
  const [blurdelta, setBlurdelta] = useState(20);

  const newFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(URL.createObjectURL(e.target.files[0]));
    }
  };

  const options = {
    ltres: scaletres(ltres),
    qtres: scaletres(qtres),
    // ... (all other options)
    blurdelta,
  };

  // Tailwind'd JSX
  return (
    <div className="container mx-auto p-8 pt-24 font-sans">
      <h1 className="text-3xl font-bold mb-2 text-center text-gray-800">
        Portrait Vector Tracer
      </h1>
      <h2 className="text-xl mb-6 text-center text-gray-600">
        Upload an image and play around with the settings
      </h2>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Settings Panel */}
        <div className="w-full md:w-1/3 lg:w-1/4 p-6 bg-white rounded-lg shadow-xl">
          <h3 className="text-2xl font-semibold mb-4">Settings</h3>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Upload Image
            </label>
            <input
              type="file"
              onChange={newFile}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
              placeholder="input"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Preset
            </label>
            <select
              value={selectedPreset}
              onChange={updateSelect(setPreset)}
              className="w-full p-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              title="preset"
            >
              {presets.map((preset) => (
                <option value={preset} key={preset}>
                  {preset}
                </option>
              ))}
            </select>
          </div>

          <h4 className="text-lg font-semibold mt-6 mb-2">Custom Options</h4>
          <div className="sliders space-y-4">
            {/* ... (Keep all your sliders here) ... */}
            {/* Example of one slider with Tailwind */}
            <p>
              ltres: {scaletres(ltres).toFixed(2)}
              <input
                type="range"
                min="1"
                max="60"
                value={ltres}
                onChange={updateSlider(setLtres)}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                placeholder="input"
              />
            </p>
            <p>
              qtres: {scaletres(qtres).toFixed(2)}
              <input
                type="range"
                min="1"
                max="60"
                value={qtres}
                onChange={updateSlider(setQtres)}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                placeholder="input"
              />
            </p>
            {/* ... (Apply this to all other sliders) ... */}
          </div>
        </div>

        {/* Image Panel */}
        <div className="w-full md:w-2/3 lg:w-3/4 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-4 rounded-lg shadow-xl flex flex-col items-center">
            <h3 className="text-xl font-semibold mb-4">Original</h3>
            <div className="w-full h-96 flex items-center justify-center border border-gray-200 rounded-md bg-gray-50">
              {selectedFile ? (
                <img
                  src={selectedFile}
                  alt="Uploaded"
                  className="max-w-full max-h-full object-contain"
                />
              ) : (
                <span className="text-gray-500">Please upload an image</span>
              )}
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-xl flex flex-col items-center">
            <h3 className="text-xl font-semibold mb-4">Vector Result</h3>
            <div className="w-full h-96 flex items-center justify-center border border-gray-200 rounded-md bg-gray-50 overflow-auto">
              {selectedFile && (
                <VectorPreview
                  file={selectedFile}
                  options={
                    selectedPreset !== "custom" ? selectedPreset : options
                  }
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- VectorPreview Component ---
// BUG FIX: Wrapped logic in useEffect to prevent infinite loops
// and only re-trace when the file or options change.

const VectorPreview: React.FC<{ file: string; options: any }> = ({
  file,
  options,
}) => {
  const [loading, setLoading] = useState(true);
  const [svg, setSvg] = useState("");

  useEffect(() => {
    setLoading(true); // Set loading true when tracing starts

    var canvas = document.createElement("canvas");
    var context = canvas.getContext("2d");
    var img = new Image(); // Use new Image()
    img.crossOrigin = "Anonymous"; // Handle potential CORS

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      context?.drawImage(img, 0, 0);
      try {
        const data = context?.getImageData(0, 0, img.width, img.height);
        if (data) {
          const svgString = ImageTracer.imagedataToSVG(data, options);
          setSvg(svgString);
          console.log("Image traced");
        }
      } catch (error) {
        console.error("Tracing error:", error);
      } finally {
        setLoading(false); // Set loading false when done
      }
    };

    img.onerror = () => {
      console.error("Failed to load image for tracing.");
      setLoading(false);
    };

    img.src = file;

    // Cleanup function in case component unmounts
    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [file, options]); // Dependency array: re-run ONLY if file or options change

  if (loading) {
    return <p className="text-gray-500">Tracing...</p>;
  }

  return (
    <div
      className="max-w-full max-h-full"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
};

export default PortraitVectorConverter;

// Removed the old `render(<App />, rootElement);`
