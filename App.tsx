import React, { useState } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { swapScreenContent } from './services/geminiService';
import { ImageFile, AppStatus } from './types';
import { Wand2, Download, RefreshCw, AlertCircle, MonitorPlay, FileImage, Image as ImageIcon } from 'lucide-react';

const App: React.FC = () => {
  const [baseImage, setBaseImage] = useState<ImageFile | null>(null);
  const [slideImage, setSlideImage] = useState<ImageFile | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!baseImage || !slideImage) return;

    setStatus(AppStatus.PROCESSING);
    setErrorMessage(null);

    try {
      const resultUrl = await swapScreenContent(
        baseImage.base64,
        baseImage.mimeType,
        slideImage.base64,
        slideImage.mimeType
      );
      setGeneratedImage(resultUrl);
      setStatus(AppStatus.SUCCESS);
    } catch (error) {
      console.error(error);
      setStatus(AppStatus.ERROR);
      setErrorMessage("Failed to process the image. Please try again or use a smaller image.");
    }
  };

  const handleReset = () => {
    setBaseImage(null);
    setSlideImage(null);
    setGeneratedImage(null);
    setStatus(AppStatus.IDLE);
    setErrorMessage(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <MonitorPlay className="text-white w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">Screen<span className="text-indigo-600">Swap</span> AI</h1>
          </div>
          <div className="text-sm text-gray-500 hidden sm:block">
            Powered by Gemini 2.5 Flash
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="flex flex-col gap-8">
          
          {/* Instructions */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">How it works</h2>
            <p className="text-gray-600 max-w-2xl">
              Upload a photo of a room with a screen (TV, projector) and the image you want to put on that screen. 
              Our AI will realistically replace the screen content while maintaining perspective and lighting.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            
            {/* Input Section */}
            <div className="flex flex-col gap-6">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-2 mb-6">
                  <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm">1</div>
                  <h3 className="font-semibold text-gray-900">Upload Base Photo</h3>
                </div>
                <ImageUploader 
                  id="base-image"
                  label=""
                  subLabel="The room/environment with a screen"
                  image={baseImage} 
                  onImageSelected={setBaseImage} 
                />
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                 <div className="flex items-center gap-2 mb-6">
                  <div className="h-8 w-8 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 font-bold text-sm">2</div>
                  <h3 className="font-semibold text-gray-900">Upload New Slide</h3>
                </div>
                <ImageUploader 
                  id="slide-image"
                  label="" 
                  subLabel="The content to put on the screen"
                  image={slideImage} 
                  onImageSelected={setSlideImage} 
                />
              </div>

              {/* Action Button */}
              <button
                onClick={handleGenerate}
                disabled={!baseImage || !slideImage || status === AppStatus.PROCESSING}
                className={`
                  w-full py-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-all
                  ${!baseImage || !slideImage 
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                    : status === AppStatus.PROCESSING 
                      ? 'bg-indigo-400 text-white cursor-wait'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white hover:shadow-xl hover:-translate-y-0.5'
                  }
                `}
              >
                {status === AppStatus.PROCESSING ? (
                  <>
                    <RefreshCw className="animate-spin" /> Processing...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5" /> Generate Screen Swap
                  </>
                )}
              </button>

               {errorMessage && (
                <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-3 text-sm">
                  <AlertCircle size={20} />
                  {errorMessage}
                </div>
              )}
            </div>

            {/* Output Section */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 lg:min-h-[600px] flex flex-col">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <FileImage size={20} className="text-indigo-600" />
                Result
              </h3>
              
              <div className="flex-grow flex items-center justify-center bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 overflow-hidden relative min-h-[400px]">
                {status === AppStatus.PROCESSING && (
                  <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center">
                    <div className="relative">
                      <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
                    </div>
                    <p className="mt-4 text-gray-600 font-medium animate-pulse">Analyzing perspective & lighting...</p>
                  </div>
                )}

                {generatedImage ? (
                  <img 
                    src={generatedImage} 
                    alt="Generated Result" 
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="text-center text-gray-400 p-8">
                    <div className="bg-white p-4 rounded-full shadow-sm inline-block mb-3">
                      <ImageIcon size={32} className="text-gray-300" />
                    </div>
                    <p>The generated image will appear here</p>
                  </div>
                )}
              </div>

              {generatedImage && (
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                   <a 
                    href={generatedImage} 
                    download="screen-swap-result.png"
                    className="flex-1 bg-gray-900 text-white py-3 rounded-xl font-medium hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
                  >
                    <Download size={18} /> Download Image
                  </a>
                   <button 
                    onClick={handleReset}
                    className="px-6 py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-100 transition-colors"
                  >
                    Start Over
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default App;