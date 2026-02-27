import { AnalysisResultData } from '../types';
import { motion } from 'motion/react';
import { AlertTriangle, CheckCircle2, FlaskConical, Info, ShieldCheck } from 'lucide-react';

interface AnalysisResultProps {
  data: AnalysisResultData;
}

export default function AnalysisResult({ data }: AnalysisResultProps) {
  const isHealthy = data.diseaseName.toLowerCase().includes('healthy') || data.confidence < 0.3;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-4xl mx-auto mt-8 space-y-6"
    >
      {/* Header Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className={`p-6 border-b ${isHealthy ? 'bg-emerald-50 border-emerald-100' : 'bg-rose-50 border-rose-100'}`}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                {isHealthy ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                ) : (
                  <AlertTriangle className="w-6 h-6 text-rose-600" />
                )}
                <h2 className={`text-2xl font-bold ${isHealthy ? 'text-emerald-900' : 'text-rose-900'}`}>
                  {data.diseaseName}
                </h2>
              </div>
              <p className={`text-sm ${isHealthy ? 'text-emerald-700' : 'text-rose-700'}`}>
                Confidence Score: {(data.confidence * 100).toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2 mb-3">
            <Info className="w-5 h-5 text-blue-500" />
            Description
          </h3>
          <p className="text-slate-600 leading-relaxed">{data.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Precautions */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2 mb-4">
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
            Precautions & Prevention
          </h3>
          <ul className="space-y-3">
            {data.precautions.map((precaution, index) => (
              <li key={index} className="flex items-start gap-3 text-slate-600">
                <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2" />
                <span className="leading-relaxed">{precaution}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Treatment */}
        {!isHealthy && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h3 className="text-lg font-semibold text-slate-900 flex items-center gap-2 mb-4">
              <FlaskConical className="w-5 h-5 text-indigo-500" />
              Recommended Treatment
            </h3>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-slate-900 mb-2">Recommended Chemicals</h4>
                <div className="flex flex-wrap gap-2">
                  {data.treatment.chemicals.map((chemical, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-50 text-indigo-700 border border-indigo-100"
                    >
                      {chemical}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-slate-900 mb-1">Quantity / Dosage</h4>
                <p className="text-slate-600 text-sm bg-slate-50 p-3 rounded-lg border border-slate-100">
                  {data.treatment.quantity}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-medium text-slate-900 mb-1">Application Instructions</h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {data.treatment.instructions}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
