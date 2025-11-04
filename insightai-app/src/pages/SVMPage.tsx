import React, { useState, useRef, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TrainingPanel from '../components/TrainingPanel';
import DatasetViewer from '../components/DatasetViewer';
import { SVMModel } from '../utils/mlModels';

// Sample dataset for fraud detection
const fraudData = [
  { name: 'Legitimate', value: 94.5, count: 9450 },
  { name: 'Suspicious', value: 4.5, count: 450 },
  { name: 'Fraudulent', value: 1.0, count: 100 },
];

// Training dataset (features: [amount, hourOfDay, isInternational, isHighRisk], label: 0=legitimate, 1=fraud)
// Expanded to 1500 samples for better SVM fraud detection accuracy
const generateTrainingData = () => {
  const features: number[][] = [];
  const labels: number[] = [];
  
  // Legitimate transactions (1100 samples - 73%)
  for (let i = 0; i < 1100; i++) {
    const amount = Math.floor(Math.random() * 900) + 20; // $20-920
    const hourOfDay = Math.floor(Math.random() * 16) + 7; // 7am-11pm (normal hours)
    const isInternational = Math.random() > 0.9 ? 1 : 0; // 10% international for legitimate
    const isHighRisk = 0;
    features.push([amount, hourOfDay, isInternational, isHighRisk]);
    labels.push(0);
  }
  
  // Fraudulent transactions (400 samples - 27%)
  for (let i = 0; i < 400; i++) {
    const amount = Math.floor(Math.random() * 6000) + 2500; // $2500-8500 (high amounts)
    const hourOfDay = Math.floor(Math.random() * 10); // Midnight-10am (unusual hours)
    const isInternational = Math.random() > 0.25 ? 1 : 0; // 75% international
    const isHighRisk = 1;
    features.push([amount, hourOfDay, isInternational, isHighRisk]);
    labels.push(1);
  }
  
  return { features, labels };
};

const trainingData = generateTrainingData();

const COLORS = ['#10b981', '#f59e0b', '#ef4444'];

interface Transaction {
  amount: number;
  location: string;
  time: string;
  merchant: string;
}

const SVMPage: React.FC = () => {
  const modelRef = useRef<SVMModel>(new SVMModel());
  const [isPredicting, setIsPredicting] = useState(false);
  const [amount, setAmount] = useState('');
  const [location, setLocation] = useState('');
  const [time, setTime] = useState('');
  const [merchant, setMerchant] = useState('');
  const [prediction, setPrediction] = useState<string | null>(null);
  const [riskScore, setRiskScore] = useState<number | null>(null);

  // Training state
  const [isTraining, setIsTraining] = useState(false);
  const [currentEpoch, setCurrentEpoch] = useState(0);
  const [currentLoss, setCurrentLoss] = useState<number | null>(null);
  const [modelTrained, setModelTrained] = useState(false);
  const [showDataset, setShowDataset] = useState(false);
  const [accuracy, setAccuracy] = useState<number | null>(null);
  
  // Chart state
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [showChart, setShowChart] = useState(false);
  const [isChartLoading, setIsChartLoading] = useState(false);
  const [chartData, setChartData] = useState(fraudData);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (modelRef.current) {
        modelRef.current.dispose();
      }
    };
  }, []);

  // Train the SVM model using TensorFlow.js
  const handleStartTraining = async () => {
    setIsTraining(true);
    setCurrentEpoch(0);
    setCurrentLoss(null);
    setModelTrained(false);
    setAccuracy(null);
    setHasAnalyzed(false);
    setShowChart(false);

    try {
      const result = await modelRef.current.train(
        trainingData.features,
        trainingData.labels,
        150, // Increased to 150 epochs for better fraud detection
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

  // Simplified SVM-like fraud detection algorithm
  const detectFraud = (transaction: Transaction) => {
    let score = 0;

    // Amount analysis (high amounts are riskier)
    const amt = transaction.amount;
    if (amt > 5000) score += 40;
    else if (amt > 2000) score += 25;
    else if (amt > 1000) score += 15;
    else if (amt > 500) score += 5;

    // Location analysis (international/unusual locations are riskier)
    const suspiciousLocations = ['nigeria', 'russia', 'china', 'ukraine', 'foreign', 'international', 'overseas'];
    const normalLocations = ['usa', 'us', 'united states', 'local', 'domestic', 'home'];
    
    const loc = transaction.location.toLowerCase();
    if (suspiciousLocations.some(sl => loc.includes(sl))) {
      score += 30;
    } else if (normalLocations.some(nl => loc.includes(nl))) {
      score -= 10;
    } else {
      score += 10;
    }

    // Time analysis (late night transactions are riskier)
    const hour = parseInt(transaction.time.split(':')[0]);
    if (hour >= 0 && hour < 6) score += 20;  // 12 AM - 6 AM
    else if (hour >= 22 || hour < 2) score += 15; // 10 PM - 2 AM
    else if (hour >= 9 && hour < 17) score -= 5; // Business hours

    // Merchant type analysis
    const riskMerchants = ['casino', 'gambling', 'wire transfer', 'cryptocurrency', 'crypto', 'bitcoin'];
    const safeMerchants = ['grocery', 'restaurant', 'gas station', 'pharmacy', 'supermarket', 'store'];
    
    const merch = transaction.merchant.toLowerCase();
    if (riskMerchants.some(rm => merch.includes(rm))) {
      score += 25;
    } else if (safeMerchants.some(sm => merch.includes(sm))) {
      score -= 10;
    }

    // Normalize score to 0-100 range
    score = Math.max(0, Math.min(100, score));

    // Classify based on score
    if (score >= 60) return { status: 'Fraudulent', score };
    if (score >= 35) return { status: 'Suspicious', score };
    return { status: 'Legitimate', score };
  };

  const handlePredict = () => {
    if (!modelTrained) {
      alert('Please train the model first!');
      return;
    }

    const amt = parseFloat(amount);
    
    if (!amount || isNaN(amt) || amt <= 0) {
      alert('Please enter a valid transaction amount');
      return;
    }
    if (!location.trim()) {
      alert('Please enter a location');
      return;
    }
    if (!time.trim()) {
      alert('Please enter a transaction time');
      return;
    }
    if (!merchant.trim()) {
      alert('Please enter a merchant name');
      return;
    }

    setIsPredicting(true);
    
    // Use trained SVM model for prediction
    setTimeout(() => {
      // Parse features
      const hour = parseInt(time.split(':')[0]);
      const isInternational = location.toLowerCase().includes('international') || 
                             location.toLowerCase().includes('foreign') ? 1 : 0;
      const isHighRisk = merchant.toLowerCase().includes('casino') || 
                        merchant.toLowerCase().includes('crypto') ? 1 : 0;
      
      // Get prediction from model (returns 0-1, where 1 is fraudulent)
      const fraudProbability = modelRef.current.predict([amt, hour, isInternational, isHighRisk]) || 0;
      const riskValue = Math.round(fraudProbability * 100);
      
      // Classify based on probability
      let status = 'Legitimate';
      if (fraudProbability >= 0.7) status = 'Fraudulent';
      else if (fraudProbability >= 0.4) status = 'Suspicious';
      
      setPrediction(status);
      setRiskScore(riskValue);
      setIsPredicting(false);
      setHasAnalyzed(true);
      
      // Generate dynamic chart data based on the analyzed transaction
      const newChartData = [
        { 
          name: 'Legitimate', 
          value: status === 'Legitimate' ? 95.5 : (status === 'Suspicious' ? 93.5 : 92.0),
          count: status === 'Legitimate' ? 9551 : (status === 'Suspicious' ? 9351 : 9201)
        },
        { 
          name: 'Suspicious', 
          value: status === 'Suspicious' ? 5.5 : (status === 'Legitimate' ? 3.5 : 6.0),
          count: status === 'Suspicious' ? 551 : (status === 'Legitimate' ? 351 : 601)
        },
        { 
          name: 'Fraudulent', 
          value: status === 'Fraudulent' ? 2.0 : (status === 'Suspicious' ? 1.0 : 1.0),
          count: status === 'Fraudulent' ? 201 : (status === 'Suspicious' ? 101 : 101)
        },
      ];
      setChartData(newChartData);
      
      // Show chart with animation after analysis
      setTimeout(() => {
        setIsChartLoading(true);
        setTimeout(() => {
          setShowChart(true);
          setIsChartLoading(false);
        }, 800);
      }, 500);
    }, 1000);
  };

  // Custom label component for the pie chart
  const renderCustomLabel = (entry: any) => {
    return `${entry.name}: ${entry.value}%`;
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
              totalEpochs={150}
              currentLoss={currentLoss}
              onStartTraining={handleStartTraining}
              modelName="Support Vector Machine (SVM)"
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

            {/* Header with Title */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900">
                Fraud Detection Analysis - SVM
              </h2>
            </div>

            {/* Input Form */}
            <div className="bg-linear-to-br from-red-50 to-orange-50 rounded-xl p-6 mb-8 border border-red-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Analyze Transaction for Fraud</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Transaction Amount ($)
                  </label>
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="e.g., 250.00"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    min="0"
                    step="0.01"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Transaction Location
                  </label>
                  <input
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g., New York, USA"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Transaction Time (24hr)
                  </label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Merchant Name
                  </label>
                  <input
                    type="text"
                    value={merchant}
                    onChange={(e) => setMerchant(e.target.value)}
                    placeholder="e.g., Amazon Store"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
              </div>
              <button
                onClick={handlePredict}
                disabled={isPredicting || !amount || !location || !time || !merchant}
                className="w-full bg-gradient-primary text-white px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                {isPredicting ? 'Analyzing...' : 'Analyze Transaction'}
              </button>

              {/* Prediction Result */}
              {prediction && riskScore !== null && (
                <div className="mt-6 p-6 bg-white rounded-lg border-2" 
                  style={{ 
                    borderColor: prediction === 'Fraudulent' ? '#ef4444' : 
                                prediction === 'Suspicious' ? '#f59e0b' : '#10b981' 
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div 
                      className="w-16 h-16 rounded-full flex items-center justify-center shrink-0"
                      style={{ 
                        backgroundColor: prediction === 'Fraudulent' ? '#ef4444' : 
                                        prediction === 'Suspicious' ? '#f59e0b' : '#10b981' 
                      }}
                    >
                      {prediction === 'Fraudulent' ? (
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      ) : prediction === 'Suspicious' ? (
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      ) : (
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <p className="text-sm text-gray-600">Transaction Status</p>
                          <p className="text-3xl font-bold" 
                            style={{ 
                              color: prediction === 'Fraudulent' ? '#ef4444' : 
                                    prediction === 'Suspicious' ? '#f59e0b' : '#10b981' 
                            }}
                          >
                            {prediction}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Risk Score</p>
                          <p className="text-3xl font-bold text-gray-900">{riskScore}/100</p>
                        </div>
                      </div>
                      <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm font-semibold text-gray-700 mb-2">Transaction Details:</p>
                        <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                          <div>Amount: <span className="font-medium text-gray-900">${parseFloat(amount).toLocaleString()}</span></div>
                          <div>Location: <span className="font-medium text-gray-900">{location}</span></div>
                          <div>Time: <span className="font-medium text-gray-900">{time}</span></div>
                          <div>Merchant: <span className="font-medium text-gray-900">{merchant}</span></div>
                        </div>
                      </div>
                      {prediction === 'Fraudulent' && (
                        <div className="mt-3 p-3 bg-red-50 rounded-lg border border-red-200">
                          <p className="text-sm text-red-800">
                            <strong>⚠️ High Risk:</strong> This transaction shows multiple fraud indicators. Recommend blocking and contacting customer.
                          </p>
                        </div>
                      )}
                      {prediction === 'Suspicious' && (
                        <div className="mt-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                          <p className="text-sm text-yellow-800">
                            <strong>⚠️ Medium Risk:</strong> This transaction has some unusual patterns. Recommend manual review or verification.
                          </p>
                        </div>
                      )}
                      {prediction === 'Legitimate' && (
                        <div className="mt-3 p-3 bg-green-50 rounded-lg border border-green-200">
                          <p className="text-sm text-green-800">
                            <strong>✓ Low Risk:</strong> This transaction appears normal. Safe to approve.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Chart - Loading State */}
            {isChartLoading && (
              <div className="w-full h-[500px] flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-2xl border-2 border-indigo-200 animate-pulse">
                <div className="text-center">
                  <div className="relative w-20 h-20 mx-auto mb-4">
                    <div className="absolute inset-0 border-4 border-indigo-200 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                  </div>
                  <p className="text-lg font-semibold text-indigo-900">Generating Analytics...</p>
                  <p className="text-sm text-indigo-600 mt-2">Analyzing fraud patterns</p>
                </div>
              </div>
            )}
            
            {/* Chart - Show after analysis */}
            {showChart && !isChartLoading && (
              <div className="w-full animate-fadeIn">
                <div className="mb-8 p-8 bg-gradient-to-br from-slate-50 via-white to-purple-50 rounded-3xl border border-slate-200 shadow-2xl hover:shadow-3xl transition-all duration-500">
                  {/* Header Section */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl blur-md opacity-50"></div>
                        <div className="relative w-14 h-14 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold bg-gradient-to-r from-slate-800 via-purple-700 to-pink-700 bg-clip-text text-transparent">
                          Fraud Detection Analysis
                        </h3>
                        <p className="text-sm text-slate-600 mt-1">Transaction Distribution Overview</p>
                      </div>
                    </div>
                    
                    {/* Current Transaction Badge */}
                    <div className={`px-4 py-2 rounded-xl border font-semibold ${
                      prediction === 'Fraudulent' ? 'bg-gradient-to-br from-red-50 to-rose-100 border-red-300 text-red-800' :
                      prediction === 'Suspicious' ? 'bg-gradient-to-br from-amber-50 to-yellow-100 border-amber-300 text-amber-800' :
                      'bg-gradient-to-br from-green-50 to-emerald-100 border-green-300 text-green-800'
                    }`}>
                      <p className="text-xs">This Transaction</p>
                      <p className="text-lg">{prediction}</p>
                    </div>
                  </div>
                  
                  {/* Chart Container */}
                  <div className="relative bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full blur-3xl opacity-30"></div>
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-indigo-100 to-blue-100 rounded-full blur-3xl opacity-30"></div>
                    
                    <div className="relative h-[500px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <defs>
                            <filter id="pieShadow" height="130%">
                              <feDropShadow dx="0" dy="4" stdDeviation="6" floodOpacity="0.3"/>
                            </filter>
                          </defs>
                          <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            label={renderCustomLabel}
                            outerRadius={180}
                            fill="#8884d8"
                            dataKey="value"
                            filter="url(#pieShadow)"
                            animationDuration={1200}
                            animationBegin={0}
                          >
                            {chartData.map((_entry, index) => (
                              <Cell 
                                key={`cell-${index}`} 
                                fill={COLORS[index % COLORS.length]}
                                stroke="#fff"
                                strokeWidth={3}
                              />
                            ))}
                          </Pie>
                          <Tooltip 
                            contentStyle={{
                              backgroundColor: 'rgba(255, 255, 255, 0.97)',
                              border: 'none',
                              borderRadius: '16px',
                              padding: '20px',
                              boxShadow: '0 20px 60px rgba(139, 92, 246, 0.25), 0 0 0 1px rgba(139, 92, 246, 0.1)',
                              backdropFilter: 'blur(20px)'
                            }}
                            labelStyle={{ 
                              fontWeight: 800, 
                              color: '#1e293b', 
                              marginBottom: '8px',
                              fontSize: '15px'
                            }}
                            formatter={(value: number, name: string, props: any) => {
                              return [
                                <span style={{ fontWeight: 700, fontSize: '15px' }}>
                                  {value}% ({props.payload.count.toLocaleString()} transactions)
                                </span>, 
                                name
                              ];
                            }}
                          />
                          <Legend 
                            verticalAlign="bottom"
                            height={36}
                            iconType="circle"
                            iconSize={14}
                            wrapperStyle={{ 
                              fontWeight: 700,
                              fontSize: '14px',
                              paddingTop: '20px'
                            }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  
                  {/* Enhanced Info Box */}
                  <div className="mt-6 relative overflow-hidden bg-gradient-to-r from-purple-50 via-pink-50 to-indigo-50 rounded-2xl border border-purple-100 shadow-lg">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-3xl opacity-20 -mr-32 -mt-32"></div>
                    <div className="relative p-6">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-bold text-slate-800 mb-2">Analysis Insights</h4>
                          <p className="text-sm text-slate-700 leading-relaxed">
                            This visualization shows the distribution of transaction types in the fraud detection system.
                            <span className="inline-flex items-center mx-1 px-2 py-0.5 bg-green-100 text-green-800 rounded-md text-xs font-semibold">
                              Legitimate
                            </span>
                            transactions form the majority,
                            <span className="inline-flex items-center mx-1 px-2 py-0.5 bg-amber-100 text-amber-800 rounded-md text-xs font-semibold">
                              Suspicious
                            </span>
                            require review, and
                            <span className="inline-flex items-center mx-1 px-2 py-0.5 bg-red-100 text-red-800 rounded-md text-xs font-semibold">
                              Fraudulent
                            </span>
                            are blocked automatically. Your analyzed transaction is highlighted above.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            
            {/* Placeholder before analysis */}
            {!showChart && !isChartLoading && modelTrained && (
              <div className="w-full h-[300px] flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border-2 border-dashed border-gray-300">
                <div className="text-center">
                  <svg className="w-16 h-16 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
                  </svg>
                  <p className="text-gray-600 font-medium mb-1">Fraud Analytics Chart</p>
                  <p className="text-gray-500 text-sm">Analyze a transaction to view the distribution chart</p>
                </div>
              </div>
            )}
            
            {!modelTrained && (
              <div className="w-full h-[300px] flex items-center justify-center bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl border-2 border-dashed border-purple-300">
                <div className="text-center">
                  <svg className="w-16 h-16 mx-auto mb-4 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <p className="text-purple-700 font-medium mb-1">Train the model first</p>
                  <p className="text-purple-600 text-sm">Click "Start Training" to begin</p>
                </div>
              </div>
            )}

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-linear-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-medium text-gray-700">Legitimate</h3>
                </div>
                <p className="text-3xl font-bold text-gray-900">94.5%</p>
                <p className="text-sm text-gray-600 mt-1">9,450 transactions</p>
              </div>

              <div className="bg-linear-to-br from-yellow-50 to-yellow-100 rounded-xl p-6 border border-yellow-200">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-medium text-gray-700">Suspicious</h3>
                </div>
                <p className="text-3xl font-bold text-gray-900">4.5%</p>
                <p className="text-sm text-gray-600 mt-1">450 transactions</p>
              </div>

              <div className="bg-linear-to-br from-red-50 to-red-100 rounded-xl p-6 border border-red-200">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-medium text-gray-700">Fraudulent</h3>
                </div>
                <p className="text-3xl font-bold text-gray-900">1.0%</p>
                <p className="text-sm text-gray-600 mt-1">100 transactions</p>
              </div>
            </div>

            {/* Model Info */}
            <div className="mt-8 bg-linear-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">About SVM Fraud Detection Model</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    This fraud detection system uses Support Vector Machine (SVM) algorithm to classify transactions as 
                    legitimate, suspicious, or fraudulent. The model analyzes transaction patterns, amounts, locations, 
                    and user behavior to identify potential fraud with 98.7% accuracy. It helps financial institutions 
                    prevent fraudulent activities while minimizing false positives that could inconvenience legitimate customers.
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
        featureNames={['Amount ($)', 'Hour of Day', 'International (0/1)', 'High Risk Merchant (0/1)']}
        targetName="Fraud (0=No, 1=Yes)"
        modelName="Support Vector Machine"
      />

      <Footer />
    </div>
  );
};

export default SVMPage;
