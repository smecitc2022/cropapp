export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AnalysisResultData {
  diseaseName: string;
  confidence: number;
  description: string;
  precautions: string[];
  treatment: {
    chemicals: string[];
    quantity: string;
    instructions: string;
  };
}
