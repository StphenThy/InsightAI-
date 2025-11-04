import React, { useState, useRef, useEffect } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TrainingPanel from '../components/TrainingPanel';
import DatasetViewer from '../components/DatasetViewer';
import { KNNModel } from '../utils/mlModels';

// Sample dataset for customer segmentation
const customerData = [
  { age: 25, spend: 2100, segment: 'Budget' },
  { age: 28, spend: 5000, segment: 'Budget' },
  { age: 25, spend: 12000, segment: 'Premium' },
  { age: 35, spend: 15500, segment: 'Premium' },
  { age: 35, spend: 2600, segment: 'Budget' },
  { age: 35, spend: 7700, segment: 'Standard' },
  { age: 45, spend: 9500, segment: 'Standard' },
];

// Training dataset for KNN
// Expanded to 900 samples for better K-nearest neighbors accuracy
const generateTrainingData = () => {
  const features: number[][] = [];
  const labels: string[] = [];
  
  // Budget customers (300 samples)
  for (let i = 0; i < 300; i++) {
    const age = Math.floor(Math.random() * 25) + 18; // 18-42 years
    const spend = Math.floor(Math.random() * 3500) + 800; // $800-4300
    features.push([age, spend]);
    labels.push('Budget');
  }
  
  // Standard customers (350 samples)
  for (let i = 0; i < 350; i++) {
    const age = Math.floor(Math.random() * 30) + 28; // 28-57 years
    const spend = Math.floor(Math.random() * 6000) + 4500; // $4500-10500
    features.push([age, spend]);
    labels.push('Standard');
  }
  
  // Premium customers (250 samples)
  for (let i = 0; i < 250; i++) {
    const age = Math.floor(Math.random() * 35) + 25; // 25-59 years
    const spend = Math.floor(Math.random() * 10000) + 10000; // $10000-20000
    features.push([age, spend]);
    labels.push('Premium');
  }
  
  return { features, labels };
};

const trainingData = generateTrainingData();

const COLORS = {
  Budget: '#10b981',
  Standard: '#3b82f6',
  Premium: '#f59e0b',
};

interface PredictionPoint {
  age: number;
  spend: number;
  segment?: string;
}

interface ChartDataPoint {
  age: number;
  spend: number;
  segment: string;
  isPredicted?: boolean;
}

const KNNPage: React.FC = () => {
  const modelRef = useRef<KNNModel>(new KNNModel(3));
  const [showForm, setShowForm] = useState(false);
  const [isPredicting, setIsPredicting] = useState(false);
  const [inputAge, setInputAge] = useState('');
  const [inputSpend, setInputSpend] = useState('');
  const [prediction, setPrediction] = useState<string | null>(null);
  const [predictionPoint, setPredictionPoint] = useState<PredictionPoint | null>(null);

  // Training state
  const [isTraining, setIsTraining] = useState(false);
  const [currentEpoch, setCurrentEpoch] = useState(0);
  const [modelTrained, setModelTrained] = useState(false);
  const [showDataset, setShowDataset] = useState(false);
  const [accuracy, setAccuracy] = useState<number | null>(null);
  
  // Chart state
  const [hasPredicted, setHasPredicted] = useState(false);
  const [showChart, setShowChart] = useState(false);
  const [isChartLoading, setIsChartLoading] = useState(false);
  const [chartData, setChartData] = useState<ChartDataPoint[]>(customerData.map(d => ({ ...d, isPredicted: false })));

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      // No cleanup needed for KNN
    };
  }, []);

  // Train the model
  const handleStartTraining = () => {
    setIsTraining(true);
    setCurrentEpoch(0);
    setModelTrained(false);
    setAccuracy(null);
    setHasPredicted(false);
    setShowChart(false);

    // Simulate training process (KNN is fast, so we'll add a delay for UX)
    const totalSteps = 10;
    const interval = setInterval(() => {
      setCurrentEpoch((prev) => {
        if (prev >= totalSteps - 1) {
          clearInterval(interval);
          const result = modelRef.current.train(trainingData.features, trainingData.labels);
          setAccuracy(result.accuracy);
          setModelTrained(true);
          setIsTraining(false);
          return totalSteps;
        }
        return prev + 1;
      });
    }, 150);
  };

  const handlePredict = () => {
    if (!modelTrained) {
      alert('Please train the model first!');
      return;
    }

    const age = parseFloat(inputAge);
    const spend = parseFloat(inputSpend);

    if (isNaN(age) || isNaN(spend) || age < 18 || age > 100 || spend < 0) {
      alert('Please enter valid age (18-100) and spend values');
      return;
    }

    setIsPredicting(true);
    
    // Use trained KNN model for prediction
    setTimeout(() => {
      const predictedSegment = modelRef.current.predict([age, spend]) || 'Standard';
      setPrediction(predictedSegment);
      setPredictionPoint({ age, spend, segment: predictedSegment });
      setIsPredicting(false);
      
      // Generate dynamic chart data - only show customers from the predicted segment
      setIsChartLoading(true);
      
      setTimeout(() => {
        // Filter training data to only include customers from the predicted segment
        const segmentData = trainingData.features
          .map((feature, idx) => ({
            age: feature[0],
            spend: feature[1],
            segment: trainingData.labels[idx],
            isPredicted: false
          }))
          .filter(d => d.segment === predictedSegment);
        
        // Add the new prediction point
        const dynamicChartData = [
          ...segmentData,
          {
            age,
            spend,
            segment: predictedSegment,
            isPredicted: true
          }
        ];
        
        setChartData(dynamicChartData);
        setIsChartLoading(false);
        setShowChart(true);
        setHasPredicted(true);
      }, 800);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto p-10 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Interactive
            <br />
            <span className="text-gradient-primary">Analytics Dashboard</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Simulate machine learning models with live data visualization
          </p>
        </div>
      </section>

      {/* Dashboard Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-2xl p-8 shadow-sm">
            
            {/* Training Panel */}
            <TrainingPanel
              isTraining={isTraining}
              currentEpoch={currentEpoch}
              totalEpochs={10}
              currentLoss={null}
              onStartTraining={handleStartTraining}
              modelName="K-Nearest Neighbors"
              datasetSize={trainingData.features.length}
              accuracy={accuracy}
              modelTrained={modelTrained}
            />

            {/* View Dataset Button */}
            <div className="mb-6">
              <button
                onClick={() => setShowDataset(true)}
                className="bg-gray-100 text-gray-700 px-6 py-2.5 rounded-lg font-medium hover:bg-gray-200 transition-all flex items-center gap-2 border border-gray-300"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                View Training Dataset
              </button>
            </div>

            {/* Header with Title and Predict Button */}
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">
                Customer Segmentation - K-Nearest Neighbors
              </h2>
              {!showForm && (
                <button
                  onClick={() => setShowForm(true)}
                  className="bg-gradient-primary text-white px-8 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 hover:shadow-lg"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Predict Now
                </button>
              )}
            </div>

            {/* Input Form - Only shows when showForm is true */}
            {showForm && (
              <div className="bg-linear-to-br from-purple-50 to-blue-50 rounded-xl p-6 mb-8 border border-purple-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Predict Customer Segment</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Customer Age
                    </label>
                    <input
                      type="number"
                      value={inputAge}
                      onChange={(e) => setInputAge(e.target.value)}
                      placeholder="e.g., 30"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      min="18"
                      max="100"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Annual Spend ($)
                    </label>
                    <input
                      type="number"
                      value={inputSpend}
                      onChange={(e) => setInputSpend(e.target.value)}
                      placeholder="e.g., 8000"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      min="0"
                    />
                  </div>
                  <div className="flex items-end">
                    <button
                      onClick={handlePredict}
                      disabled={isPredicting || !inputAge || !inputSpend}
                      className="w-full bg-gradient-primary text-white px-6 py-2 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      {isPredicting ? 'Predicting...' : 'Predict Segment'}
                    </button>
                  </div>
                </div>

                {/* Prediction Result */}
                {prediction && (
                  <div className="mt-6 p-4 bg-white rounded-lg border-2" style={{ borderColor: COLORS[prediction as keyof typeof COLORS] }}>
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: COLORS[prediction as keyof typeof COLORS] }}
                      >
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Predicted Segment</p>
                        <p className="text-2xl font-bold" style={{ color: COLORS[prediction as keyof typeof COLORS] }}>
                          {prediction}
                        </p>
                      </div>
                      <div className="ml-auto text-right">
                        <p className="text-sm text-gray-600">Customer Profile</p>
                        <p className="text-sm font-semibold text-gray-900">
                          Age: {predictionPoint?.age} | Spend: ${predictionPoint?.spend.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Chart Section */}
            <div className="w-full">
              {!modelTrained ? (
                <div className="h-[500px] bg-gradient-to-br from-gray-50 via-purple-50/30 to-indigo-50/30 rounded-2xl border-2 border-dashed border-gray-300 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute top-10 right-10 w-32 h-32 bg-purple-200 rounded-full filter blur-3xl opacity-20"></div>
                  <div className="absolute bottom-10 left-10 w-40 h-40 bg-indigo-200 rounded-full filter blur-3xl opacity-20"></div>
                  <div className="text-center px-6 relative z-10">
                    <div className="relative w-24 h-24 mx-auto mb-6">
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-indigo-100 rounded-2xl rotate-6 opacity-50"></div>
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-200 to-indigo-200 rounded-2xl -rotate-6 opacity-50"></div>
                      <div className="relative w-24 h-24 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-xl">
                        <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">No Model Trained Yet</h3>
                    <p className="text-gray-600 max-w-md mx-auto font-medium leading-relaxed">
                      Train the K-Nearest Neighbors model first to unlock the interactive customer segmentation visualization
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 text-purple-600 font-semibold">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                      <span>Start Training Above</span>
                    </div>
                  </div>
                </div>
              ) : !hasPredicted ? (
                <div className="h-[500px] bg-gradient-to-br from-purple-50 via-indigo-50 to-blue-50 rounded-2xl border-2 border-dashed border-purple-300 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-300 to-transparent rounded-full filter blur-3xl opacity-20"></div>
                  <div className="absolute bottom-0 left-0 w-56 h-56 bg-gradient-to-tr from-indigo-300 to-transparent rounded-full filter blur-3xl opacity-20"></div>
                  <div className="text-center px-6 relative z-10">
                    <div className="relative w-24 h-24 mx-auto mb-6">
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-indigo-500 rounded-2xl rotate-12 animate-pulse opacity-40"></div>
                      <div className="absolute inset-0 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-2xl -rotate-12 animate-pulse opacity-40" style={{ animationDelay: '0.3s' }}></div>
                      <div className="relative w-24 h-24 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl">
                        <svg className="w-12 h-12 text-white animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">Ready to Predict!</h3>
                    <p className="text-gray-600 max-w-md mx-auto font-medium leading-relaxed">
                      Enter customer information and predict their segment to view the interactive segmentation chart
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 text-purple-600 font-semibold">
                      <svg className="w-5 h-5 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                      <span>Make Prediction Below</span>
                    </div>
                  </div>
                </div>
              ) : isChartLoading ? (
                <div className="h-[500px] bg-gradient-to-br from-white via-purple-50 to-indigo-50 rounded-2xl border-2 border-purple-300 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-100/50 to-indigo-100/50 animate-pulse"></div>
                  <div className="text-center relative z-10">
                    <div className="relative w-20 h-20 mx-auto mb-6">
                      <div className="absolute inset-0 border-4 border-purple-200 rounded-full"></div>
                      <div className="absolute inset-0 border-4 border-t-purple-600 border-r-purple-500 rounded-full animate-spin"></div>
                      <div className="absolute inset-2 border-4 border-indigo-200 rounded-full"></div>
                      <div className="absolute inset-2 border-4 border-b-indigo-600 border-l-indigo-500 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1s' }}></div>
                      <svg className="absolute inset-0 w-full h-full p-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Generating Segmentation Chart</h3>
                    <p className="text-gray-600 font-medium">Analyzing customer data patterns...</p>
                    <div className="flex items-center justify-center gap-2 mt-4">
                      <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              ) : showChart ? (
                <div className="animate-fadeIn">
                  {/* Chart Header */}
                  <div className="mb-8 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-100 via-indigo-100 to-blue-100 opacity-50 rounded-2xl"></div>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-300 to-transparent rounded-full filter blur-3xl opacity-30"></div>
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-indigo-300 to-transparent rounded-full filter blur-3xl opacity-30"></div>
                    
                    <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl p-8 border-2 border-purple-200 shadow-xl">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-3 mb-3">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-lg">
                              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                              </svg>
                            </div>
                            <div>
                              <h3 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                                {prediction} Segment Analysis
                              </h3>
                              <p className="text-gray-600 text-sm mt-1">K-Nearest Neighbors Clustering Visualization</p>
                            </div>
                          </div>
                          <p className="text-gray-700 font-medium">
                            Visualization of <span className="font-bold" style={{ color: COLORS[prediction as keyof typeof COLORS] }}>{prediction}</span> segment customers with your prediction highlighted
                          </p>
                        </div>
                        <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl px-6 py-4 border-2 shadow-lg" style={{ borderColor: COLORS[prediction as keyof typeof COLORS] }}>
                          <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">Your Prediction</p>
                          <p className="text-3xl font-bold" style={{ color: COLORS[prediction as keyof typeof COLORS] }}>
                            {prediction}
                          </p>
                          <div className="mt-2 flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full animate-pulse" style={{ backgroundColor: COLORS[prediction as keyof typeof COLORS] }}></div>
                            <span className="text-xs text-gray-600 font-medium">Active Segment</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Enhanced Chart */}
                  <div className="relative">
                    {/* Decorative Background Elements */}
                    <div className="absolute -top-20 -left-20 w-72 h-72 bg-gradient-to-br from-purple-200 via-purple-100 to-transparent rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
                    <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-gradient-to-tl from-indigo-200 via-blue-100 to-transparent rounded-full filter blur-3xl opacity-30 animate-pulse"></div>
                    
                    <div className="relative bg-white rounded-2xl shadow-2xl border-2 border-gray-200 overflow-hidden">
                      {/* Chart Container with Gradient Border Effect */}
                      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-indigo-500/5 pointer-events-none"></div>
                      
                      <div className="relative p-8">
                        <div className="h-[550px]">
                        <ResponsiveContainer width="100%" height="100%">
                          <ScatterChart margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                            <defs>
                              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor={COLORS[prediction as keyof typeof COLORS]} stopOpacity={0.3}/>
                                <stop offset="100%" stopColor={COLORS[prediction as keyof typeof COLORS]} stopOpacity={0.05}/>
                              </linearGradient>
                              <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                                <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.25"/>
                              </filter>
                              <filter id="glow" x="-100%" y="-100%" width="300%" height="300%">
                                <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
                                <feMerge>
                                  <feMergeNode in="coloredBlur"/>
                                  <feMergeNode in="coloredBlur"/>
                                  <feMergeNode in="SourceGraphic"/>
                                </feMerge>
                              </filter>
                              <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
                                <feGaussianBlur stdDeviation="2" result="blur"/>
                                <feMerge>
                                  <feMergeNode in="blur"/>
                                  <feMergeNode in="SourceGraphic"/>
                                </feMerge>
                              </filter>
                            </defs>
                            
                            <CartesianGrid strokeDasharray="5 5" stroke="#e5e7eb" opacity={0.6} />
                            <XAxis 
                              type="number"
                              dataKey="age"
                              name="Customer Age"
                              stroke="#9ca3af"
                              strokeWidth={2}
                              style={{ fontSize: '13px', fontWeight: 700 }}
                              domain={[20, 65]}
                              label={{ 
                                value: '👤 Customer Age (Years)', 
                                position: 'insideBottom', 
                                offset: -15, 
                                style: { 
                                  fontSize: '15px', 
                                  fill: '#374151', 
                                  fontWeight: 700,
                                  letterSpacing: '0.5px'
                                } 
                              }}
                              tick={{ fill: '#6b7280', fontWeight: 600 }}
                            />
                            <YAxis 
                              type="number"
                              dataKey="spend"
                              name="Annual Spend ($)"
                              stroke="#9ca3af"
                              strokeWidth={2}
                              style={{ fontSize: '13px', fontWeight: 700 }}
                              tickFormatter={(value) => `$${value / 1000}k`}
                              label={{ 
                                value: '💰 Annual Spend ($)', 
                                angle: -90, 
                                position: 'insideLeft', 
                                style: { 
                                  fontSize: '15px', 
                                  fill: '#374151', 
                                  fontWeight: 700,
                                  letterSpacing: '0.5px'
                                } 
                              }}
                              tick={{ fill: '#6b7280', fontWeight: 600 }}
                            />
                            <Tooltip 
                              cursor={{ 
                                strokeDasharray: '5 5',
                                stroke: COLORS[prediction as keyof typeof COLORS],
                                strokeWidth: 2,
                                opacity: 0.5
                              }}
                              contentStyle={{
                                backgroundColor: 'rgba(255, 255, 255, 0.98)',
                                border: `3px solid ${COLORS[prediction as keyof typeof COLORS]}`,
                                borderRadius: '16px',
                                padding: '16px',
                                boxShadow: '0 20px 40px rgba(0,0,0,0.15), 0 0 20px rgba(139, 92, 246, 0.1)',
                                backdropFilter: 'blur(12px)'
                              }}
                              labelStyle={{
                                color: COLORS[prediction as keyof typeof COLORS],
                                fontWeight: 700,
                                fontSize: '14px',
                                marginBottom: '8px'
                              }}
                              itemStyle={{
                                color: '#374151',
                                fontWeight: 600,
                                fontSize: '13px'
                              }}
                              formatter={(value: number, name: string) => {
                                if (name === 'Annual Spend ($)') {
                                  return [`$${value.toLocaleString()}`, name];
                                }
                                return [value, name];
                              }}
                              labelFormatter={(value) => `${value} Segment`}
                            />
                            
                            {/* Segment Customers - Non-predicted points */}
                            <Scatter 
                              name={`${prediction} Segment Customers`}
                              data={chartData.filter(d => !d.isPredicted)}
                              fill={COLORS[prediction as keyof typeof COLORS]}
                            >
                              {chartData.filter(d => !d.isPredicted).map((_entry, index) => (
                                <Cell 
                                  key={`cell-${index}`} 
                                  fill={COLORS[prediction as keyof typeof COLORS]} 
                                  r={7}
                                  opacity={0.7}
                                  filter="url(#softGlow)"
                                  stroke="#ffffff"
                                  strokeWidth={1.5}
                                />
                              ))}
                            </Scatter>
                            
                            {/* Predicted Point - Highlighted */}
                            {chartData.filter(d => d.isPredicted).length > 0 && (
                              <Scatter 
                                name="🎯 Your Prediction"
                                data={chartData.filter(d => d.isPredicted)}
                                fill={COLORS[prediction as keyof typeof COLORS]}
                              >
                                {chartData.filter(d => d.isPredicted).map((entry, index) => (
                                  <Cell 
                                    key={`prediction-${index}`}
                                    fill={COLORS[entry.segment as keyof typeof COLORS]}
                                    stroke="#ffffff"
                                    strokeWidth={4}
                                    r={14}
                                    filter="url(#glow)"
                                  />
                                ))}
                              </Scatter>
                            )}
                          </ScatterChart>
                        </ResponsiveContainer>
                      </div>
                      
                      {/* Enhanced Legend */}
                      <div className="mt-8 pt-6 border-t-2 border-gray-100">
                        <div className="flex items-center justify-center gap-8">
                          <div className="flex items-center gap-3 bg-gray-50 px-5 py-3 rounded-xl border-2 border-gray-200">
                            <div className="relative">
                              <div className="w-5 h-5 rounded-full opacity-70" style={{ backgroundColor: COLORS[prediction as keyof typeof COLORS] }}></div>
                              <div className="absolute inset-0 w-5 h-5 rounded-full animate-ping opacity-20" style={{ backgroundColor: COLORS[prediction as keyof typeof COLORS] }}></div>
                            </div>
                            <div>
                              <span className="text-sm font-bold text-gray-800">{prediction} Segment</span>
                              <p className="text-xs text-gray-600">Training Customers</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 bg-gradient-to-r from-purple-50 to-indigo-50 px-5 py-3 rounded-xl border-2 shadow-md" style={{ borderColor: COLORS[prediction as keyof typeof COLORS] }}>
                            <div className="relative">
                              <div className="w-6 h-6 rounded-full border-4 border-white shadow-lg" style={{ backgroundColor: COLORS[prediction as keyof typeof COLORS] }}></div>
                              <div className="absolute -inset-1 rounded-full border-2 border-gray-900 opacity-50"></div>
                            </div>
                            <div>
                              <span className="text-sm font-bold" style={{ color: COLORS[prediction as keyof typeof COLORS] }}>🎯 Your Prediction</span>
                              <p className="text-xs text-gray-700 font-medium">Highlighted Point</p>
                            </div>
                          </div>
                        </div>
                      </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-linear-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-medium text-gray-700">Budget Customers</h3>
                </div>
                <p className="text-3xl font-bold text-gray-900">3</p>
                <p className="text-sm text-gray-600 mt-1">Low spenders</p>
              </div>

              <div className="bg-linear-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-medium text-gray-700">Standard Customers</h3>
                </div>
                <p className="text-3xl font-bold text-gray-900">2</p>
                <p className="text-sm text-gray-600 mt-1">Medium spenders</p>
              </div>

              <div className="bg-linear-to-br from-yellow-50 to-yellow-100 rounded-xl p-6 border border-yellow-200">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-medium text-gray-700">Premium Customers</h3>
                </div>
                <p className="text-3xl font-bold text-gray-900">2</p>
                <p className="text-sm text-gray-600 mt-1">High spenders</p>
              </div>
            </div>

            {/* Model Info */}
            <div className="mt-8 bg-linear-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">About K-Nearest Neighbors Model</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    This customer segmentation model uses K-Nearest Neighbors (KNN) to group customers based on their age 
                    and annual spending patterns. The algorithm identifies similar customers and classifies them into Budget, 
                    Standard, or Premium segments, enabling personalized marketing strategies and product recommendations 
                    tailored to each customer group.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dataset Viewer */}
      <DatasetViewer
        isOpen={showDataset}
        onClose={() => setShowDataset(false)}
        data={trainingData}
        featureNames={['Age (years)', 'Annual Spend ($)']}
        targetName="Segment"
        modelName="K-Nearest Neighbors"
      />

      <Footer />
    </div>
  );
};

export default KNNPage;
