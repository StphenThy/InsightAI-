import React, { useState, useRef, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Header from '../components/Header';
import Footer from '../components/Footer';
import NaiveBayesModal from '../components/NaiveBayesModal';
import TrainingPanel from '../components/TrainingPanel';
import DatasetViewer from '../components/DatasetViewer';
import { NaiveBayesModel } from '../utils/mlModels';

// Sample dataset for message classification
const messageData = [
  { segment: 'High Value', customers: 500, avgSpend: 8700 },
  { segment: 'Regular', customers: 2300, avgSpend: 2700 },
  { segment: 'Occasional', customers: 1600, avgSpend: 950 },
  { segment: 'New', customers: 1100, avgSpend: 450 },
];

// Training dataset (features: [avgSpend, purchasesPerMonth, daysSinceLastPurchase], label: segment)
// Expanded to 1000 samples for better classification accuracy
const generateTrainingData = () => {
  const features: number[][] = [];
  const labels: string[] = [];
  
  // High Value customers (250 samples)
  for (let i = 0; i < 250; i++) {
    const avgSpend = Math.floor(Math.random() * 2500) + 7000; // $7000-9500
    const purchases = Math.floor(Math.random() * 6) + 8; // 8-13 per month
    const daysSince = Math.floor(Math.random() * 6) + 1; // 1-6 days
    features.push([avgSpend, purchases, daysSince]);
    labels.push('High Value');
  }
  
  // Regular customers (400 samples - largest segment)
  for (let i = 0; i < 400; i++) {
    const avgSpend = Math.floor(Math.random() * 1800) + 1800; // $1800-3600
    const purchases = Math.floor(Math.random() * 4) + 4; // 4-7 per month
    const daysSince = Math.floor(Math.random() * 10) + 6; // 6-15 days
    features.push([avgSpend, purchases, daysSince]);
    labels.push('Regular');
  }
  
  // Occasional customers (250 samples)
  for (let i = 0; i < 250; i++) {
    const avgSpend = Math.floor(Math.random() * 1000) + 500; // $500-1500
    const purchases = Math.floor(Math.random() * 3) + 2; // 2-4 per month
    const daysSince = Math.floor(Math.random() * 15) + 14; // 14-28 days
    features.push([avgSpend, purchases, daysSince]);
    labels.push('Occasional');
  }
  
  // New customers (100 samples)
  for (let i = 0; i < 100; i++) {
    const avgSpend = Math.floor(Math.random() * 500) + 150; // $150-650
    const purchases = Math.floor(Math.random() * 2) + 1; // 1-2 per month
    const daysSince = Math.floor(Math.random() * 20) + 28; // 28-47 days
    features.push([avgSpend, purchases, daysSince]);
    labels.push('New');
  }
  
  return { features, labels };
};

const trainingData = generateTrainingData();

const NaiveBayesPage: React.FC = () => {
  const modelRef = useRef<NaiveBayesModel>(new NaiveBayesModel());
  const [isPredicting, setIsPredicting] = useState(false);
  const [showInputForm, setShowInputForm] = useState(false);
  const [chartData, setChartData] = useState(messageData);
  const [predictedCategory, setPredictedCategory] = useState<string>('');
  const [inputValues, setInputValues] = useState({
    avgSpend: '',
    purchasesPerMonth: '',
    daysSinceLastPurchase: '',
  });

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

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      // No cleanup needed for NaiveBayes (non-TensorFlow model)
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

    // Simulate training process (Naive Bayes is fast, so we'll add a delay for UX)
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
    }, 200);
  };

  const handlePredict = () => {
    if (!modelTrained) {
      alert('Please train the model first!');
      return;
    }
    setShowInputForm(true);
  };

  const handleInputChange = (field: string, value: string) => {
    setInputValues(prev => ({ ...prev, [field]: value }));
  };

  const handleConfirmPrediction = () => {
    setIsPredicting(true);
    setShowInputForm(false);

    // Use trained Naive Bayes model for prediction
    setTimeout(() => {
      // Parse input values
      const avgSpend = parseFloat(inputValues.avgSpend) || 2000;
      const purchasesPerMonth = parseFloat(inputValues.purchasesPerMonth) || 5;
      const daysSinceLastPurchase = parseFloat(inputValues.daysSinceLastPurchase) || 10;
      
      // Use the trained model to predict segment
      const predictedSegment = modelRef.current.predict([avgSpend, purchasesPerMonth, daysSinceLastPurchase]) || 'Regular';
      
      setPredictedCategory(predictedSegment);
      setIsPredicting(false);
      
      // Generate dynamic chart data - show only the predicted category
      setIsChartLoading(true);
      
      setTimeout(() => {
        // Filter messageData to show only the predicted segment
        const segmentData = messageData.filter(item => item.segment === predictedSegment);
        
        // Create enhanced data for the predicted segment
        const dynamicChartData = segmentData.map(item => ({
          ...item,
          // Add the new customer to this segment
          customers: item.customers + 1,
          avgSpend: Math.round((item.avgSpend * item.customers + avgSpend) / (item.customers + 1)),
          isPredicted: true
        }));
        
        setChartData(dynamicChartData);
        setIsChartLoading(false);
        setShowChart(true);
        setHasPredicted(true);
      }, 800);
    }, 1500);
  };

  const handleCancelInput = () => {
    setShowInputForm(false);
    setInputValues({
      avgSpend: '',
      purchasesPerMonth: '',
      daysSinceLastPurchase: '',
    });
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
              modelName="Naive Bayes"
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
                Message Classification - Naive Bayes
              </h2>
              <button
                onClick={handlePredict}
                disabled={isPredicting}
                className="bg-gradient-primary text-white px-8 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                {isPredicting ? 'Predicting...' : 'Predict Now'}
              </button>
            </div>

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
                      Train the Naive Bayes model first to unlock the customer segment classification visualization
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
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">Ready to Classify!</h3>
                    <p className="text-gray-600 max-w-md mx-auto font-medium leading-relaxed">
                      Click "Predict Now" to classify a customer and view their segment analysis
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 text-purple-600 font-semibold">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                      <span>Click Predict Now Button</span>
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
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Generating Classification Chart</h3>
                    <p className="text-gray-600 font-medium">Analyzing segment data...</p>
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
                                {predictedCategory} Segment Analysis
                              </h3>
                              <p className="text-gray-600 text-sm mt-1">Naive Bayes Classification Results</p>
                            </div>
                          </div>
                          <p className="text-gray-700 font-medium">
                            Customer classified as <span className="font-bold text-purple-600">{predictedCategory}</span> segment
                          </p>
                        </div>
                        <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl px-6 py-4 border-2 border-purple-300 shadow-lg">
                          <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-1">Classification</p>
                          <p className="text-3xl font-bold text-purple-600">
                            {predictedCategory}
                          </p>
                          <div className="mt-2 flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-purple-600 animate-pulse"></div>
                            <span className="text-xs text-gray-600 font-medium">Predicted Segment</span>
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
                            <BarChart
                              data={chartData}
                              margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                            >
                              <defs>
                                <linearGradient id="customersGradient" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0%" stopColor="#4338ca" stopOpacity={0.9}/>
                                  <stop offset="100%" stopColor="#4338ca" stopOpacity={0.6}/>
                                </linearGradient>
                                <linearGradient id="spendGradient" x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.9}/>
                                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.6}/>
                                </linearGradient>
                                <filter id="barShadow">
                                  <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.25"/>
                                </filter>
                              </defs>
                              
                              <CartesianGrid strokeDasharray="5 5" stroke="#e5e7eb" opacity={0.6} />
                              <XAxis 
                                dataKey="segment" 
                                stroke="#9ca3af"
                                strokeWidth={2}
                                style={{ fontSize: '14px', fontWeight: 700 }}
                                tick={{ fill: '#6b7280', fontWeight: 600 }}
                              />
                              <YAxis 
                                stroke="#9ca3af"
                                strokeWidth={2}
                                style={{ fontSize: '14px', fontWeight: 700 }}
                                tick={{ fill: '#6b7280', fontWeight: 600 }}
                              />
                              <Tooltip 
                                contentStyle={{
                                  backgroundColor: 'rgba(255, 255, 255, 0.98)',
                                  border: '3px solid #8b5cf6',
                                  borderRadius: '16px',
                                  padding: '16px',
                                  boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                                  backdropFilter: 'blur(12px)'
                                }}
                                labelStyle={{
                                  color: '#8b5cf6',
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
                                  if (name === 'Avg Spend ($)') {
                                    return [`$${value.toLocaleString()}`, name];
                                  }
                                  return [value.toLocaleString(), name];
                                }}
                              />
                              <Legend 
                                wrapperStyle={{ paddingTop: '20px' }}
                                iconType="rect"
                              />
                              <Bar 
                                dataKey="customers" 
                                fill="url(#customersGradient)"
                                name="Customers"
                                radius={[8, 8, 0, 0]}
                                filter="url(#barShadow)"
                              />
                              <Bar 
                                dataKey="avgSpend" 
                                fill="url(#spendGradient)"
                                name="Avg Spend ($)"
                                radius={[8, 8, 0, 0]}
                                filter="url(#barShadow)"
                              />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
              <div className="bg-linear-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-medium text-gray-700">High Value</h3>
                </div>
                <p className="text-3xl font-bold text-gray-900">500</p>
                <p className="text-sm text-gray-600 mt-1">$8,700 avg spend</p>
              </div>

              <div className="bg-linear-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-medium text-gray-700">Regular</h3>
                </div>
                <p className="text-3xl font-bold text-gray-900">2,300</p>
                <p className="text-sm text-gray-600 mt-1">$2,700 avg spend</p>
              </div>

              <div className="bg-linear-to-br from-indigo-50 to-indigo-100 rounded-xl p-6 border border-indigo-200">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-medium text-gray-700">Occasional</h3>
                </div>
                <p className="text-3xl font-bold text-gray-900">1,600</p>
                <p className="text-sm text-gray-600 mt-1">$950 avg spend</p>
              </div>

              <div className="bg-linear-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-medium text-gray-700">New</h3>
                </div>
                <p className="text-3xl font-bold text-gray-900">1,100</p>
                <p className="text-sm text-gray-600 mt-1">$450 avg spend</p>
              </div>
            </div>

            {/* Prediction Result */}
            {predictedCategory && (
              <div className="mt-8 bg-linear-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-300 animate-slideUp">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center shrink-0">
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Prediction Result</h3>
                    <p className="text-gray-700 text-sm leading-relaxed mb-2">
                      Based on the behavioral data provided, the customer has been classified as:
                    </p>
                    <div className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg font-bold text-lg">
                      {predictedCategory} Customer
                    </div>
                    <p className="text-gray-600 text-xs mt-3">
                      The customer has been added to the {predictedCategory} segment in the graph above.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Model Info */}
            <div className="mt-8 bg-linear-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">About Naive Bayes Classification Model</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    This message classification system uses Naive Bayes algorithm to categorize customers based on their 
                    engagement patterns and spending behavior. The model analyzes customer interactions, purchase frequency, 
                    and average spending to classify them into High Value, Regular, Occasional, or New segments, enabling 
                    targeted communication strategies and personalized marketing campaigns.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Naive Bayes Modal */}
      <NaiveBayesModal
        isOpen={showInputForm}
        inputValues={inputValues}
        onInputChange={handleInputChange}
        onConfirm={handleConfirmPrediction}
        onCancel={handleCancelInput}
      />

      {/* Dataset Viewer */}
      <DatasetViewer
        isOpen={showDataset}
        onClose={() => setShowDataset(false)}
        data={trainingData}
        featureNames={['Avg Spend ($)', 'Purchases/Month', 'Days Since Last Purchase']}
        targetName="Segment"
        modelName="Naive Bayes"
      />

      <Footer />
    </div>
  );
};

export default NaiveBayesPage;
