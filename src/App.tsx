import React, { useState, useEffect } from "react";
import ConvertApi from "convertapi-js";

interface ConvertApiFile {
  FileName: string;
  FileExt: string;
  FileSize: number;
  FileId: string;
  Url: string;
}

function App() {
  const [file, setFile] = useState<File | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const [result, setResult] = useState<ConvertApiFile | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const API_KEY = (import.meta as any).env.VITE_CONVERTAPI_SECRET as string;
  let convertApi = ConvertApi.auth(API_KEY); 


  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files ? e.target.files[0] : null;

  
    setFile(selectedFile);
    setResult(null);
    setError(null);

   
    if (originalImageUrl) {
      URL.revokeObjectURL(originalImageUrl);
      setOriginalImageUrl(null);
    }

    if (selectedFile) {
      setOriginalImageUrl(URL.createObjectURL(selectedFile));
    }
  };


  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first.");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null); 

    try {
      let params = convertApi.createParams();
      params.add("File", file);

   
      let response = await convertApi.convert("png", "svg", params);

      if (response.dto.Files && response.dto.Files.length > 0) {
        setResult(response.dto.Files[0]);
      } else {
        setError("Conversion completed, but no files were returned.");
      }

      console.log("API Response:", response);
    } catch (error) {
      console.error("Conversion Error:", error);
      setError(
        error instanceof Error
          ? error.message
          : "An unknown error occurred during conversion."
      );
    } finally {
      setLoading(false);
    }
  };

  // Cleanup 
  
  useEffect(() => {
    return () => {
      if (originalImageUrl) {
        URL.revokeObjectURL(originalImageUrl);
      }
    };
  }, [originalImageUrl]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gray-100 text-gray-900 p-8 font-sans">
      <div className="w-full max-w-4xl bg-white shadow-xl rounded-lg p-8">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
          PNG → SVG Converter
        </h1>

        {/*  File Input  */}
        <div className="flex flex-col items-center w-full mb-6">
          <label
            htmlFor="file-upload"
            className="w-full max-w-md px-4 py-3 bg-white text-blue-600 border-2 border-dashed border-blue-400 rounded-lg cursor-pointer hover:bg-blue-50 transition-colors text-center"
          >
            {file ? `Selected: ${file.name}` : "Click to select a PNG file"}
          </label>
          <input
            id="file-upload"
            type="file"
            accept="image/png"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        {/*  Convert Button  */}
        <div className="text-center mb-6">
          <button
            onClick={handleUpload}
            disabled={loading || !file}
            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-all disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? (
              <svg
                className="animate-spin h-5 w-5 text-white inline-block"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                ></path>
              </svg>
            ) : (
              "Convert to SVG"
            )}
          </button>
        </div>

        {/*  Error Display  */}
        {error && (
          <div className="my-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg text-center">
            <strong>Error:</strong> {error}
          </div>
        )}

        {/* Image Previews */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Original Image */}
          <div className="flex flex-col items-center">
            <h2 className="text-xl font-semibold mb-4 text-gray-700">
              Original (PNG)
            </h2>
            <div className="w-full h-80 p-4 border border-gray-300 rounded-lg bg-gray-50 flex items-center justify-center">
              {originalImageUrl ? (
                <img
                  src={originalImageUrl}
                  alt="Original PNG"
                  className="max-w-full max-h-full object-contain"
                />
              ) : (
                <span className="text-gray-500">No file selected</span>
              )}
            </div>
          </div>

          {/* Converted Image */}
          <div className="flex flex-col items-center">
            <h2 className="text-xl font-semibold mb-4 text-gray-700">
              Converted (SVG)
            </h2>
            <div className="w-full h-80 p-4 border border-gray-300 rounded-lg bg-gray-50 flex items-center justify-center">
              {loading && <span className="text-gray-500">Converting...</span>}

              {result && result.Url && (
                <img
                  src={result.Url}
                  alt="Converted SVG"
                  className="max-w-full max-h-full object-contain"
                />
              )}

              {!loading && !result && !error && (
                <span className="text-gray-500">Waiting for conversion...</span>
              )}

              {!loading && !result && error && (
                <span className="text-red-500">Conversion failed</span>
              )}
            </div>
          </div>
        </div>

        {/* Download Link  */}
        {result && (
          <div className="mt-8 text-center">
            <a
              href={result.Url}
              download={result.FileName} // Add the download attribute
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition-all"
            >
              Download {result.FileName}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
