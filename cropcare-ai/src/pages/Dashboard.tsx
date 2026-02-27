import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import ImageUploader from '../components/ImageUploader';
import AnalysisResult from '../components/AnalysisResult';
import { AnalysisResultData } from '../types';
import { GoogleGenAI, Type } from '@google/genai';
import { Loader2, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function Dashboard() {
  const { user } = useAuth();
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResultData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  const handleImageSelected = (file: File) => {
    setSelectedImage(file);
    setResult(null);
    setError(null);
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    setError(null);

    try {
      // Convert file to base64
      const base64Data = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          const base64String = (reader.result as string).split(',')[1];
          resolve(base64String);
        };
        reader.onerror = reject;
        reader.readAsDataURL(selectedImage);
      });

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: selectedImage.type,
              },
            },
            {
              text: 'Analyze this crop/plant image. Identify any diseases, provide a confidence score (0-1), a description, precautions, and treatment recommendations including chemicals, quantity, and instructions. If it is healthy, state that it is healthy.',
            },
          ],
        },
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              diseaseName: {
                type: Type.STRING,
                description: 'Name of the disease or "Healthy"',
              },
              confidence: {
                type: Type.NUMBER,
                description: 'Confidence score between 0 and 1',
              },
              description: {
                type: Type.STRING,
                description: 'Detailed description of the condition',
              },
              precautions: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'List of precautions and preventive measures',
              },
              treatment: {
                type: Type.OBJECT,
                properties: {
                  chemicals: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: 'Recommended chemicals or organic treatments',
                  },
                  quantity: {
                    type: Type.STRING,
                    description: 'Recommended quantity or dosage',
                  },
                  instructions: {
                    type: Type.STRING,
                    description: 'Application instructions',
                  },
                },
                required: ['chemicals', 'quantity', 'instructions'],
              },
            },
            required: ['diseaseName', 'confidence', 'description', 'precautions', 'treatment'],
          },
        },
      });

      const jsonStr = response.text?.trim();
      if (jsonStr) {
        let data = JSON.parse(jsonStr) as AnalysisResultData;
        
        // Enrich with database info if available
        if (!data.diseaseName.toLowerCase().includes('healthy')) {
          try {
            const dbRes = await fetch(`/api/diseases/search?q=${encodeURIComponent(data.diseaseName)}`);
            if (dbRes.ok) {
              const dbData = await dbRes.json();
              if (dbData.result) {
                // Merge DB data to enrich Gemini's response
                data = {
                  ...data,
                  precautions: Array.from(new Set([...data.precautions, ...dbData.result.prevention])),
                  treatment: {
                    ...data.treatment,
                    chemicals: Array.from(new Set([...data.treatment.chemicals, ...dbData.result.treatments.chemicals])),
                    instructions: `${data.treatment.instructions}\n\nAdditional DB Instructions: ${dbData.result.treatments.instructions}`
                  }
                };
              }
            }
          } catch (dbErr) {
            console.error('Failed to fetch from DB, using Gemini data only', dbErr);
          }
        }
        
        setResult(data);
      } else {
        throw new Error('Failed to parse response');
      }
    } catch (err) {
      console.error('Analysis error:', err);
      setError('An error occurred while analyzing the image. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">Crop Analysis Dashboard</h1>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Upload an image of your crop, leaf, or fruit. Our AI will analyze it for diseases and provide actionable insights.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 md:p-10 mb-8">
          <ImageUploader onImageSelected={handleImageSelected} isLoading={isAnalyzing} />
          
          {selectedImage && !result && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 flex justify-center"
            >
              <button
                onClick={analyzeImage}
                disabled={isAnalyzing}
                className="inline-flex items-center gap-2 px-8 py-4 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Analyzing Crop...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Analyze with AI
                  </>
                )}
              </button>
            </motion.div>
          )}

          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 p-4 bg-rose-50 text-rose-700 rounded-xl border border-rose-100 text-center"
            >
              {error}
            </motion.div>
          )}
        </div>

        {result && <AnalysisResult data={result} />}
      </div>
    </div>
  );
}
