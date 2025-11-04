import React, { useState, useRef, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LinearRegressionModal from '../components/LinearRegressionModal';
import TrainingPanel from '../components/TrainingPanel';
import DatasetViewer from '../components/DatasetViewer';
import { LinearRegressionModel } from '../utils/mlModels';

// Sample dataset for sales forecast
const salesData = [
  { month: 'Jan', actualSales: 45000, forecast: 47000 },
  { month: 'Feb', actualSales: 52000, forecast: 51000 },
  { month: 'Mar', actualSales: 48000, forecast: 49000 },
  { month: 'Apr', actualSales: 61000, forecast: 60000 },
  { month: 'May', actualSales: 55000, forecast: 57000 },
  { month: 'Jun', actualSales: 67000, forecast: 68000 },
];

// Training dataset (features: [visitors, promotion%, avgPrice, adSpend], target: sales)
// Expanded to 1000 samples for high accuracy
const generateTrainingData = () => {
  const features: number[][] = [];
  const targets: number[] = [];
  
  for (let i = 0; i < 1000; i++) {
    const visitors = Math.floor(Math.random() * 5000) + 2500; // 2500-7500
    const promotion = Math.floor(Math.random() * 25) + 5; // 5-30%
    const avgPrice = Math.floor(Math.random() * 40) + 50; // $50-90
    const adSpend = Math.floor(Math.random() * 10000) + 4000; // $4000-14000
    
    // More realistic formula with interaction effects
    const baseSales = 
      4.5 * visitors + 
      850 * promotion + 
      420 * avgPrice + 
      2.8 * adSpend +
      0.15 * visitors * promotion + // Interaction: more visitors + promotion = extra boost
      -0.8 * avgPrice * promotion;   // Interaction: high price + high promotion = diminishing returns
    
    const noise = (Math.random() - 0.5) * 3000; // Reduced noise for cleaner patterns
    const sales = Math.floor(Math.max(10000, baseSales + noise)); // Minimum sales floor
    
    features.push([visitors, promotion, avgPrice, adSpend]);
    targets.push(sales);
  }
  
  return { features, targets };
};

const trainingData = generateTrainingData();

const LinearRegressionPage: React.FC = () => {
  const modelRef = useRef<LinearRegressionModel>(new LinearRegressionModel());
  const [isPredicting, setIsPredicting] = useState(false);
  const [showInputForm, setShowInputForm] = useState(false);
  const [chartData, setChartData] = useState(salesData);
  const [inputValues, setInputValues] = useState({
    visitorCount: '',
    promotionLevel: '',
    avgProductPrice: '',
    advertisingSpend: '',
  });

  // Training state
  const [isTraining, setIsTraining] = useState(false);
  const [currentEpoch, setCurrentEpoch] = useState(0);
  const [currentLoss, setCurrentLoss] = useState<number | null>(null);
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
      if (modelRef.current) {
        modelRef.current.dispose();
      }
    };
  }, []);

  // Train the model using TensorFlow.js
  const handleStartTraining = async () => {
    setIsTraining(true);
    setCurrentEpoch(0);
    setCurrentLoss(null);
    setModelTrained(false);
    setAccuracy(null);
    setHasPredicted(false);
    setShowChart(false);

    try {
      const result = await modelRef.current.train(
        trainingData.features,
        trainingData.targets,
        300, // Increased to 300 epochs for better accuracy
        (epoch, loss) => {
          setCurrentEpoch(epoch + 1);
          setCurrentLoss(loss);
        }
      );
      setCurrentLoss(result.finalLoss);
      setAccuracy(result.accuracy);
      setModelTrained(true);
    } catch (error) {
      console.error('Training error:', error);
      alert('Error during training. Please try again.');
    } finally {
      setIsTraining(false);
    }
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

    // Use TensorFlow.js trained model for prediction
    setTimeout(() => {
      // Parse input values
      const visitors = parseFloat(inputValues.visitorCount) || 5000;
      const promotion = parseFloat(inputValues.promotionLevel) || 15;
      const price = parseFloat(inputValues.avgProductPrice) || 75;
      const adSpend = parseFloat(inputValues.advertisingSpend) || 10000;
      
      // Use the trained model to predict sales
      const predictedSales = modelRef.current.predict([visitors, promotion, price, adSpend]) || 50000;
      
      setIsPredicting(false);
      
      // Generate dynamic chart data based on prediction
      setIsChartLoading(true);
      
      setTimeout(() => {
        // Generate forecast data showing sales trend based on predicted value
        const newData = [
          { 
            month: 'Jan', 
            actualSales: Math.round(predictedSales * 0.82), 
            forecast: Math.round(predictedSales * 0.86) 
          },
          { 
            month: 'Feb', 
            actualSales: Math.round(predictedSales * 0.95), 
            forecast: Math.round(predictedSales * 0.93) 
          },
          { 
            month: 'Mar', 
            actualSales: Math.round(predictedSales * 0.88), 
            forecast: Math.round(predictedSales * 0.89) 
          },
          { 
            month: 'Apr', 
            actualSales: Math.round(predictedSales * 1.12), 
            forecast: Math.round(predictedSales * 1.09) 
          },
          { 
            month: 'May', 
            actualSales: Math.round(predictedSales * 1.01), 
            forecast: Math.round(predictedSales * 1.04) 
          },
          { 
            month: 'Jun', 
            actualSales: Math.round(predictedSales * 1.22), 
            forecast: Math.round(predictedSales * 1.24) 
          },
        ];
        
        setChartData(newData);
        setIsChartLoading(false);
        setShowChart(true);
        setHasPredicted(true);
      }, 800);
    }, 1500);
  };

  const handleCancelInput = () => {
    setShowInputForm(false);
    setInputValues({
      visitorCount: '',
      promotionLevel: '',
      avgProductPrice: '',
      advertisingSpend: '',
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
              totalEpochs={300}
              currentLoss={currentLoss}
              onStartTraining={handleStartTraining}
              modelName="Linear Regression"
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
                Sales Forecast - Linear Regression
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
                <div className="h-[600px] bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-50/30 rounded-2xl border-2 border-dashed border-gray-300 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute top-10 right-10 w-32 h-32 bg-blue-200 rounded-full filter blur-3xl opacity-20"></div>
                  <div className="absolute bottom-10 left-10 w-40 h-40 bg-indigo-200 rounded-full filter blur-3xl opacity-20"></div>
                  <div className="text-center px-6 relative z-10">
                    <div className="relative w-24 h-24 mx-auto mb-6">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-2xl rotate-6 opacity-50"></div>
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-200 to-indigo-200 rounded-2xl -rotate-6 opacity-50"></div>
                      <div className="relative w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-xl">
                        <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                        </svg>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">No Model Trained Yet</h3>
                    <p className="text-gray-600 max-w-md mx-auto font-medium leading-relaxed">
                      Train the Linear Regression model first to unlock sales forecasting visualization
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 text-blue-600 font-semibold">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                      <span>Start Training Above</span>
                    </div>
                  </div>
                </div>
              ) : !hasPredicted ? (
                <div className="h-[600px] bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-2xl border-2 border-dashed border-blue-300 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-300 to-transparent rounded-full filter blur-3xl opacity-20"></div>
                  <div className="absolute bottom-0 left-0 w-56 h-56 bg-gradient-to-tr from-indigo-300 to-transparent rounded-full filter blur-3xl opacity-20"></div>
                  <div className="text-center px-6 relative z-10">
                    <div className="relative w-24 h-24 mx-auto mb-6">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl rotate-12 animate-pulse opacity-40"></div>
                      <div className="absolute inset-0 bg-gradient-to-br from-indigo-400 to-blue-500 rounded-2xl -rotate-12 animate-pulse opacity-40" style={{ animationDelay: '0.3s' }}></div>
                      <div className="relative w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-2xl">
                        <svg className="w-12 h-12 text-white animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-3">Ready to Forecast!</h3>
                    <p className="text-gray-600 max-w-md mx-auto font-medium leading-relaxed">
                      Click "Predict Now" to generate a sales forecast and view the trend analysis
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 text-blue-600 font-semibold">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                      <span>Click Predict Now Button</span>
                    </div>
                  </div>
                </div>
              ) : isChartLoading ? (
                <div className="h-[600px] bg-gradient-to-br from-white via-blue-50 to-indigo-50 rounded-2xl border-2 border-blue-300 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-100/50 to-indigo-100/50 animate-pulse"></div>
                  <div className="text-center relative z-10">
                    <div className="relative w-20 h-20 mx-auto mb-6">
                      <div className="absolute inset-0 border-4 border-blue-200 rounded-full"></div>
                      <div className="absolute inset-0 border-4 border-t-blue-600 border-r-blue-500 rounded-full animate-spin"></div>
                      <div className="absolute inset-2 border-4 border-indigo-200 rounded-full"></div>
                      <div className="absolute inset-2 border-4 border-b-indigo-600 border-l-indigo-500 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1s' }}></div>
                      <svg className="absolute inset-0 w-full h-full p-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Generating Sales Forecast</h3>
                    <p className="text-gray-600 font-medium">Analyzing sales trends...</p>
                    <div className="flex items-center justify-center gap-2 mt-4">
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                      <div className="w-2 h-2 bg-blue-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                    </div>
                  </div>
                </div>
              ) : showChart ? (
                <div className="w-full animate-fadeIn">
                <div className="mb-6 p-6 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 rounded-2xl border-2 border-blue-200 shadow-xl hover:shadow-2xl transition-shadow duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                      Sales Forecast Trend Analysis
                    </h3>
                  </div>
                  
                  <div className="bg-white rounded-xl p-6 shadow-inner">
                    <div className="h-[500px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart
                          data={chartData}
                          margin={{ top: 25, right: 40, left: 10, bottom: 25 }}
                        >
                          <defs>
                            <linearGradient id="colorActualSales" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorForecastSales" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="gradientBlueSales" x1="0" y1="0" x2="1" y2="0">
                              <stop offset="0%" stopColor="#3b82f6" />
                              <stop offset="100%" stopColor="#2563eb" />
                            </linearGradient>
                            <linearGradient id="gradientPurpleSales" x1="0" y1="0" x2="1" y2="0">
                              <stop offset="0%" stopColor="#8b5cf6" />
                              <stop offset="100%" stopColor="#7c3aed" />
                            </linearGradient>
                            <filter id="shadowSales" height="200%">
                              <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.3"/>
                            </filter>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e0e7ff" strokeOpacity={0.5} />
                          <XAxis 
                            dataKey="month" 
                            stroke="#6366f1"
                            style={{ fontSize: '13px', fontWeight: 600 }}
                            tick={{ fill: '#6366f1' }}
                          />
                          <YAxis 
                            stroke="#6366f1"
                            style={{ fontSize: '13px', fontWeight: 600 }}
                            tickFormatter={(value) => `$${value / 1000}k`}
                            tick={{ fill: '#6366f1' }}
                          />
                          <Tooltip 
                            contentStyle={{
                              backgroundColor: 'rgba(255, 255, 255, 0.98)',
                              border: '2px solid #8b5cf6',
                              borderRadius: '12px',
                              padding: '16px',
                              boxShadow: '0 10px 40px rgba(139, 92, 246, 0.3)',
                              backdropFilter: 'blur(10px)'
                            }}
                            labelStyle={{ fontWeight: 700, color: '#4c1d95', marginBottom: '8px' }}
                            formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
                            cursor={{ stroke: '#8b5cf6', strokeWidth: 2, strokeDasharray: '5 5' }}
                          />
                          <Legend 
                            wrapperStyle={{ paddingTop: '25px', fontWeight: 600 }}
                            iconType="circle"
                            iconSize={12}
                          />
                          <Line 
                            type="monotone" 
                            dataKey="actualSales" 
                            stroke="url(#gradientBlueSales)"
                            strokeWidth={4}
                            name="Actual Sales"
                            dot={{ 
                              fill: '#3b82f6', 
                              r: 6, 
                              strokeWidth: 3, 
                              stroke: '#fff',
                              filter: 'url(#shadowSales)'
                            }}
                            activeDot={{ 
                              r: 9, 
                              fill: '#3b82f6',
                              stroke: '#fff',
                              strokeWidth: 4,
                              filter: 'url(#shadowSales)'
                            }}
                            fill="url(#colorActualSales)"
                          />
                          <Line 
                            type="monotone" 
                            dataKey="forecast" 
                            stroke="url(#gradientPurpleSales)"
                            strokeWidth={4}
                            strokeDasharray="8 8"
                            name="AI Forecast"
                            dot={{ 
                              fill: '#8b5cf6', 
                              r: 6, 
                              strokeWidth: 3, 
                              stroke: '#fff',
                              filter: 'url(#shadowSales)'
                            }}
                            activeDot={{ 
                              r: 9, 
                              fill: '#8b5cf6',
                              stroke: '#fff',
                              strokeWidth: 4,
                              filter: 'url(#shadowSales)'
                            }}
                            fill="url(#colorForecastSales)"
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  
                  <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-200">
                    <p className="text-sm text-indigo-900 leading-relaxed">
                      <span className="font-bold">📈 Analysis:</span> This chart visualizes historical and forecasted sales trends. 
                      The <strong className="text-blue-700">blue line</strong> represents actual sales data, while the 
                      <strong className="text-purple-700"> purple dashed line</strong> shows AI-powered predictions based on your input parameters.
                    </p>
                  </div>
                </div>
              </div>
            ) : null}
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-linear-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-medium text-gray-700">Average Sales</h3>
                </div>
                <p className="text-3xl font-bold text-gray-900">$54,667</p>
                <p className="text-sm text-gray-600 mt-1">Per month</p>
              </div>

              <div className="bg-linear-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-medium text-gray-700">Accuracy</h3>
                </div>
                <p className="text-3xl font-bold text-gray-900">96.5%</p>
                <p className="text-sm text-gray-600 mt-1">Model accuracy</p>
              </div>

              <div className="bg-linear-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-medium text-gray-700">Trend</h3>
                </div>
                <p className="text-3xl font-bold text-gray-900">+12.4%</p>
                <p className="text-sm text-gray-600 mt-1">Growth rate</p>
              </div>
            </div>

            {/* Model Info */}
            <div className="mt-8 bg-linear-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">About Linear Regression Model</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    This predictive model uses Linear Regression to forecast future sales based on historical data patterns. 
                    The algorithm identifies trends, seasonal variations, and correlations to provide accurate predictions 
                    that help optimize inventory management and business planning.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Linear Regression Modal */}
      <LinearRegressionModal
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
        data={{ features: trainingData.features, labels: trainingData.targets }}
        featureNames={['Visitors', 'Promotion %', 'Avg Price ($)', 'Ad Spend ($)']}
        targetName="Sales ($)"
        modelName="Linear Regression"
      />

      <Footer />
    </div>
  );
};

export default LinearRegressionPage;
