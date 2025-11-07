import React, { useState, useEffect } from "react";
import ConvertApi from "convertapi-js";

// ... (keep the ConvertApiFile interface here)
interface ConvertApiFile {
  FileName: string;
  FileExt: string;
  FileSize: number;
  FileId: string;
  Url: string;
}

// Renamed from App to PngToSvgConverter
function PngToSvgConverter() {
  const [file, setFile] = useState<File | null>(null);
  const [originalImageUrl, setOriginalImageUrl] = useState<string | null>(null);
  const [result, setResult] = useState<ConvertApiFile | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const API_KEY = (import.meta as any).env.VITE_CONVERTAPI_SECRET as string;
  let convertApi = ConvertApi.auth(API_KEY);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // ... (This function is perfect, keep it as-is)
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
    // ... (This function is perfect, keep it as-is)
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
    // Added pt-24 for the fixed navbar and bg-gray-100 to match the App.tsx
    <div className="flex flex-col items-center justify-start bg-gray-100 text-gray-900 p-8 pt-24 font-sans">
      <div className="w-full max-w-4xl bg-white shadow-xl rounded-lg p-8">
        <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
          PNG → SVG Converter
        </h1>

        {/* ... (Keep the rest of your JSX exactly the same) ... */}
        {/* File Input  */}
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

        {/* Convert Button  */}
        <div className="text-center mb-6">
          <button
            onClick={handleUpload}
            disabled={loading || !file}
            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-all disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? (
              <svg /* ... (loading spinner) ... */>...</svg>
            ) : (
              "Convert to SVG"
            )}
          </button>
        </div>

        {/* Error Display  */}
        {error && (
          <div className="my-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg text-center">
            <strong>Error:</strong> {error}
          </div>
        )}

        {/* Image Previews */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* ... (Original Image JSX) ... */}
          {/* ... (Converted Image JSX) ... */}
        </div>

        {/* Download Link  */}
        {result && (
          <div className="mt-8 text-center">
            <a
              href={result.Url}
              download={result.FileName}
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

export default PngToSvgConverter;
