import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ResultDisplay } from './components/ResultDisplay';
import { PersonIcon, TshirtIcon, PlusIcon, ArrowDownIcon, ShieldIcon } from './components/Icons';
import { generateTryOnImage } from './services/geminiService';
import { fileToBase64, Base64Image } from './utils/fileUtils';

const App: React.FC = () => {
  const [personImage, setPersonImage] = useState<Base64Image | null>(null);
  const [personPreview, setPersonPreview] = useState<string | null>(null);
  const [outfitImage, setOutfitImage] = useState<Base64Image | null>(null);
  const [outfitPreview, setOutfitPreview] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = useCallback(async (
    file: File | null,
    setImage: React.Dispatch<React.SetStateAction<Base64Image | null>>,
    setPreview: React.Dispatch<React.SetStateAction<string | null>>,
    currentPreview: string | null
  ) => {
    if (currentPreview) URL.revokeObjectURL(currentPreview);

    if (file) {
      try {
        const base64Image = await fileToBase64(file);
        setImage(base64Image);
        setPreview(URL.createObjectURL(file));
      } catch (uploadError) {
        setError("Failed to read image file. Please try a different one.");
        setImage(null);
        setPreview(null);
      }
    } else {
      setImage(null);
      setPreview(null);
    }
  }, []);

  const handlePersonUpload = (file: File | null) => handleImageUpload(file, setPersonImage, setPersonPreview, personPreview);
  const handleOutfitUpload = (file: File | null) => handleImageUpload(file, setOutfitImage, setOutfitPreview, outfitPreview);

  useEffect(() => {
    return () => {
      if (personPreview) URL.revokeObjectURL(personPreview);
      if (outfitPreview) URL.revokeObjectURL(outfitPreview);
    };
  }, [personPreview, outfitPreview]);

  const handleTryOn = useCallback(async () => {
    if (!personImage || !outfitImage) {
      setError('Please upload both your photo and an outfit photo.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImage(null);

    try {
      const resultImage = await generateTryOnImage(personImage, outfitImage);
      setGeneratedImage(`data:image/png;base64,${resultImage}`);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'An unknown error occurred.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [personImage, outfitImage]);

  const isButtonDisabled = !personImage || !outfitImage || isLoading;

  return (
    <div className="min-h-screen">
      <Header />
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-8 py-8 sm:py-10">
        <main className="flex flex-col items-center">
          <p className="text-center text-lg text-slate-400 max-w-2xl mx-auto mb-10">
            Upload your photo and an outfit to see the magic. Our AI will create a preview of you in the new style.
          </p>

          <div className="w-full bg-slate-900/50 rounded-3xl p-6 md:p-8 border border-slate-800/80 backdrop-blur-lg shadow-2xl shadow-purple-900/20">
              <div className="flex flex-col items-center gap-6">
                  <div className="w-full flex flex-col md:flex-row items-center justify-center gap-6">
                      <ImageUploader
                          onImageUpload={handlePersonUpload}
                          title="Your Photo"
                          icon={<PersonIcon className="w-8 h-8 mx-auto mb-2 text-sky-400/80"/>}
                          borderColor="border-sky-500/50"
                          imagePreview={personPreview}
                      />
                      <div className="text-slate-700">
                          <PlusIcon className="w-8 h-8" />
                      </div>
                      <ImageUploader
                          onImageUpload={handleOutfitUpload}
                          title="Outfit Photo"
                          icon={<TshirtIcon className="w-8 h-8 mx-auto mb-2 text-pink-400/80" />}
                          borderColor="border-pink-500/50"
                          imagePreview={outfitPreview}
                      />
                  </div>

                  <div className="text-slate-700">
                      <ArrowDownIcon className="w-8 h-8" />
                  </div>

                  <div className="w-full max-w-xl">
                      <ResultDisplay
                          title="AI Generated Result"
                          generatedImage={generatedImage}
                          isLoading={isLoading}
                          error={error}
                      />
                  </div>
              </div>
          </div>

          <div className="mt-10 flex flex-col items-center gap-4 w-full max-w-sm">
              <button
                onClick={handleTryOn}
                disabled={isButtonDisabled}
                className="w-full px-8 py-4 bg-slate-800 text-slate-400 font-semibold rounded-lg transition-colors duration-300 ease-in-out enabled:bg-indigo-600 enabled:text-white enabled:hover:bg-indigo-700 enabled:shadow-lg enabled:shadow-indigo-500/30 disabled:cursor-not-allowed"
              >
                {isLoading ? 'Generating...' : 'Try It On'}
              </button>
          </div>
        </main>
        <footer className="w-full text-center mt-6">
          <p className="flex items-center justify-center gap-2 text-xs text-slate-500">
              <ShieldIcon className="w-3 h-3" />
              Your images are processed securely and are not stored.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;