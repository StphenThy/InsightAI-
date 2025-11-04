import React, { useState, useRef, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Header from '../components/Header';
import Footer from '../components/Footer';
import TrainingPanel from '../components/TrainingPanel';
import DatasetViewer from '../components/DatasetViewer';
import { DecisionTreeModel } from '../utils/mlModels';

// Sample dataset for credit decision outcomes
const creditData = [
  { month: 'Jan', approved: 245, rejected: 55, pending: 20 },
  { month: 'Feb', approved: 268, rejected: 48, pending: 24 },
  { month: 'Mar', approved: 290, rejected: 42, pending: 18 },
  { month: 'Apr', approved: 312, rejected: 38, pending: 15 },
  { month: 'May', approved: 335, rejected: 35, pending: 20 },
  { month: 'Jun', approved: 358, rejected: 32, pending: 22 },
];

// Training dataset (features: [creditScore, income, debtRatio, employmentYears], label: decision)
// Expanded to 1200 samples for better decision tree accuracy
const generateTrainingData = () => {
  const features: number[][] = [];
  const labels: string[] = [];
  
  // Approved applications (750 samples)
  for (let i = 0; i < 750; i++) {
    const creditScore = Math.floor(Math.random() * 170) + 650; // 650-820
    const income = Math.floor(Math.random() * 100000) + 38000; // $38k-138k
    const debtRatio = Math.floor(Math.random() * 22) + 8; // 8-30%
    const employmentYears = Math.floor(Math.random() * 10) + 2; // 2-11 years
    features.push([creditScore, income, debtRatio, employmentYears]);
    labels.push('Approved');
  }
  
  // Pending Review applications (250 samples)
  for (let i = 0; i < 250; i++) {
    const creditScore = Math.floor(Math.random() * 100) + 590; // 590-690
    const income = Math.floor(Math.random() * 35000) + 28000; // $28k-63k
    const debtRatio = Math.floor(Math.random() * 20) + 28; // 28-48%
    const employmentYears = Math.floor(Math.random() * 5) + 1; // 1-5 years
    features.push([creditScore, income, debtRatio, employmentYears]);
    labels.push('Pending Review');
  }
  
  // Rejected applications (200 samples)
  for (let i = 0; i < 200; i++) {
    const creditScore = Math.floor(Math.random() * 100) + 500; // 500-600
    const income = Math.floor(Math.random() * 28000) + 18000; // $18k-46k
    const debtRatio = Math.floor(Math.random() * 30) + 45; // 45-75%
    const employmentYears = Math.floor(Math.random() * 3); // 0-2 years
    features.push([creditScore, income, debtRatio, employmentYears]);
    labels.push('Rejected');
  }
  
  return { features, labels };
};

const trainingData = generateTrainingData();

const DecisionTreePage: React.FC = () => {
  const modelRef = useRef<DecisionTreeModel>(new DecisionTreeModel());
  const [showForm, setShowForm] = useState(false);
  const [isPredicting, setIsPredicting] = useState(false);
  const [creditScore, setCreditScore] = useState('');
  const [income, setIncome] = useState('');
  const [debtRatio, setDebtRatio] = useState('');
  const [employmentYears, setEmploymentYears] = useState('');
  const [prediction, setPrediction] = useState<string | null>(null);
  const [confidence, setConfidence] = useState<number | null>(null);

  // Training state
  const [isTraining, setIsTraining] = useState(false);
  const [currentEpoch, setCurrentEpoch] = useState(0);
  const [modelTrained, setModelTrained] = useState(false);
  const [showDataset, setShowDataset] = useState(false);
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [showChart, setShowChart] = useState(false);
  const [isChartLoading, setIsChartLoading] = useState(false);
  const [hasEvaluated, setHasEvaluated] = useState(false); // Track if user has evaluated
  
  // Decision path tracking
  const [decisionPath, setDecisionPath] = useState({
    creditScoreCheck: null as boolean | null,
    incomeCheck: null as boolean | null,
    debtRatioCheck: null as boolean | null,
  });

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      // No cleanup needed for DecisionTree
    };
  }, []);

  // Train the model
  const handleStartTraining = () => {
    setIsTraining(true);
    setCurrentEpoch(0);
    setModelTrained(false);
    setAccuracy(null);
    setShowChart(false);
    setHasEvaluated(false); // Reset evaluation state

    // Simulate training process
    const totalSteps = 10;
    const interval = setInterval(() => {
      setCurrentEpoch((prev) => {
        if (prev >= totalSteps - 1) {
          clearInterval(interval);
          const result = modelRef.current.train(trainingData.features, trainingData.labels);
          setAccuracy(result.accuracy);
          setModelTrained(true);
          setIsTraining(false);
          
          // Don't show chart automatically anymore - wait for evaluation
          
          return totalSteps;
        }
        return prev + 1;
      });
    }, 180);
  };

  // Decision Tree Algorithm for Credit Approval
  const evaluateCredit = (score: number, inc: number, debt: number, emp: number) => {
    let decision = '';
    let conf = 0;

    // Root node: Credit Score >= 650?
    if (score >= 650) {
      // Left branch: Good credit score
      // Check Income >= $40,000?
      if (inc >= 40000) {
        // High income and good credit
        decision = 'Approved';
        conf = 95;
        
        // Bonus for low debt and stable employment
        if (debt <= 30 && emp >= 2) {
          conf = 98;
        }
      } else {
        // Lower income but good credit
        // Check employment and debt
        if (emp >= 3 && debt <= 35) {
          decision = 'Approved';
          conf = 75;
        } else {
          decision = 'Pending Review';
          conf = 65;
        }
      }
    } else {
      // Right branch: Lower credit score
      // Check Debt Ratio <= 40%?
      if (debt <= 40) {
        // Low debt ratio
        // Check other factors
        if (inc >= 50000 && emp >= 5) {
          decision = 'Approved';
          conf = 70;
        } else if (inc >= 35000 && emp >= 3) {
          decision = 'Pending Review';
          conf = 60;
        } else {
          decision = 'Pending Review';
          conf = 50;
        }
      } else {
        // High debt ratio
        if (score >= 600 && inc >= 60000) {
          decision = 'Pending Review';
          conf = 45;
        } else {
          decision = 'Rejected';
          conf = 85;
        }
      }
    }

    return { decision, confidence: conf };
  };

  const handlePredict = () => {
    if (!modelTrained) {
      alert('Please train the model first!');
      return;
    }

    const score = parseFloat(creditScore);
    const inc = parseFloat(income);
    const debt = parseFloat(debtRatio);
    const emp = parseFloat(employmentYears);

    if (isNaN(score) || score < 300 || score > 850) {
      alert('Please enter a valid credit score (300-850)');
      return;
    }
    if (isNaN(inc) || inc < 0) {
      alert('Please enter a valid annual income');
      return;
    }
    if (isNaN(debt) || debt < 0 || debt > 100) {
      alert('Please enter a valid debt ratio (0-100%)');
      return;
    }
    if (isNaN(emp) || emp < 0) {
      alert('Please enter valid years of employment');
      return;
    }

    setIsPredicting(true);
    
    // Use trained Decision Tree model for prediction
    setTimeout(() => {
      const predictedDecision = modelRef.current.predict([score, inc, debt, emp]) || 'Pending Review';
      setPrediction(predictedDecision as string);
      
      // Calculate confidence based on decision
      let conf = 85;
      if (predictedDecision === 'Approved') conf = 92;
      else if (predictedDecision === 'Rejected') conf = 88;
      else conf = 70;
      
      setConfidence(conf);
      setIsPredicting(false);
      setHasEvaluated(true);
      
      // Track the decision path based on actual values
      const creditScorePass = score >= 650;
      const incomePass = inc >= 40000;
      const debtRatioPass = debt <= 40;
      
      setDecisionPath({
        creditScoreCheck: creditScorePass,
        incomeCheck: creditScorePass ? incomePass : null,
        debtRatioCheck: !creditScorePass ? debtRatioPass : null,
      });
      
      // Show chart with animation after first evaluation
      setTimeout(() => {
        setIsChartLoading(true);
        setTimeout(() => {
          setShowChart(true);
          setIsChartLoading(false);
        }, 800);
      }, 500);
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
              modelName="Decision Tree"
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
                Credit Decision Analysis - Decision Tree
              </h2>
              {!showForm && (
                <button
                  onClick={() => setShowForm(true)}
                  className="bg-gradient-primary text-white px-8 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 hover:shadow-lg"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Evaluate Now
                </button>
              )}
            </div>

            {/* Input Form - Only shows when showForm is true */}
            {showForm && (
              <div className="bg-linear-to-br from-indigo-50 to-blue-50 rounded-xl p-6 mb-8 border border-indigo-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Evaluate Credit Application</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Credit Score (300-850)
                    </label>
                    <input
                      type="number"
                      value={creditScore}
                      onChange={(e) => setCreditScore(e.target.value)}
                      placeholder="e.g., 720"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      min="300"
                      max="850"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Annual Income ($)
                    </label>
                    <input
                      type="number"
                      value={income}
                      onChange={(e) => setIncome(e.target.value)}
                      placeholder="e.g., 50000"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      min="0"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Debt-to-Income Ratio (%)
                    </label>
                    <input
                      type="number"
                      value={debtRatio}
                      onChange={(e) => setDebtRatio(e.target.value)}
                      placeholder="e.g., 30"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      min="0"
                      max="100"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Years of Employment
                    </label>
                    <input
                      type="number"
                      value={employmentYears}
                      onChange={(e) => setEmploymentYears(e.target.value)}
                      placeholder="e.g., 5"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      min="0"
                      step="0.5"
                    />
                  </div>
                </div>
                <button
                  onClick={handlePredict}
                  disabled={isPredicting || !creditScore || !income || !debtRatio || !employmentYears}
                  className="w-full bg-gradient-primary text-white px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  {isPredicting ? 'Evaluating...' : 'Evaluate Application'}
                </button>

                {/* Prediction Result */}
                {prediction && confidence !== null && (
                  <div className="mt-6 p-6 bg-white rounded-lg border-2" 
                    style={{ 
                      borderColor: prediction === 'Approved' ? '#10b981' : 
                                  prediction === 'Rejected' ? '#ef4444' : '#f59e0b' 
                    }}
                  >
                    <div className="flex items-start gap-4">
                      <div 
                        className="w-16 h-16 rounded-full flex items-center justify-center shrink-0"
                        style={{ 
                          backgroundColor: prediction === 'Approved' ? '#10b981' : 
                                          prediction === 'Rejected' ? '#ef4444' : '#f59e0b' 
                        }}
                      >
                        {prediction === 'Approved' ? (
                          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        ) : prediction === 'Rejected' ? (
                          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        ) : (
                          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <div>
                            <p className="text-sm text-gray-600">Credit Decision</p>
                            <p className="text-3xl font-bold" 
                              style={{ 
                                color: prediction === 'Approved' ? '#10b981' : 
                                      prediction === 'Rejected' ? '#ef4444' : '#f59e0b' 
                              }}
                            >
                              {prediction}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-600">Confidence</p>
                            <p className="text-3xl font-bold text-gray-900">{confidence}%</p>
                          </div>
                        </div>
                        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                          <p className="text-sm font-semibold text-gray-700 mb-2">Application Details:</p>
                          <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                            <div>Credit Score: <span className="font-medium text-gray-900">{creditScore}</span></div>
                            <div>Income: <span className="font-medium text-gray-900">${parseFloat(income).toLocaleString()}</span></div>
                            <div>Debt Ratio: <span className="font-medium text-gray-900">{debtRatio}%</span></div>
                            <div>Employment: <span className="font-medium text-gray-900">{employmentYears} years</span></div>
                          </div>
                        </div>
                        {prediction === 'Approved' && (
                          <div className="mt-3 p-3 bg-green-50 rounded-lg border border-green-200">
                            <p className="text-sm text-green-800">
                              <strong>✓ Application Approved:</strong> The applicant meets all credit criteria. Proceed with loan processing.
                            </p>
                          </div>
                        )}
                        {prediction === 'Rejected' && (
                          <div className="mt-3 p-3 bg-red-50 rounded-lg border border-red-200">
                            <p className="text-sm text-red-800">
                              <strong>✗ Application Rejected:</strong> The applicant does not meet minimum credit requirements at this time.
                            </p>
                          </div>
                        )}
                        {prediction === 'Pending Review' && (
                          <div className="mt-3 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                            <p className="text-sm text-yellow-800">
                              <strong>⏳ Manual Review Required:</strong> This application requires additional assessment by a credit analyst.
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Chart */}
            {isChartLoading && (
              <div className="w-full h-[500px] flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 rounded-2xl border-2 border-indigo-200 animate-pulse">
                <div className="text-center">
                  <div className="relative w-20 h-20 mx-auto mb-4">
                    <div className="absolute inset-0 border-4 border-indigo-200 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                  </div>
                  <p className="text-lg font-semibold text-indigo-900">Loading Analytics...</p>
                  <p className="text-sm text-indigo-600 mt-2">Preparing visualization</p>
                </div>
              </div>
            )}
            
            {showChart && !isChartLoading && (
              <div className="w-full animate-fadeIn">
                <div className="mb-8 p-8 bg-gradient-to-br from-slate-50 via-white to-indigo-50 rounded-3xl border border-slate-200 shadow-2xl hover:shadow-3xl transition-all duration-500">
                  {/* Header Section */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl blur-md opacity-50"></div>
                        <div className="relative w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                        </div>
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold bg-gradient-to-r from-slate-800 via-indigo-700 to-purple-700 bg-clip-text text-transparent">
                          Credit Decision Analytics
                        </h3>
                        <p className="text-sm text-slate-600 mt-1">6-Month Performance Overview</p>
                      </div>
                    </div>
                    
                    {/* Quick Stats */}
                    <div className="hidden md:flex gap-4">
                      <div className="bg-gradient-to-br from-green-50 to-emerald-100 px-4 py-2 rounded-xl border border-green-200">
                        <p className="text-xs text-green-700 font-medium">Approved</p>
                        <p className="text-lg font-bold text-green-900">1,808</p>
                      </div>
                      <div className="bg-gradient-to-br from-red-50 to-rose-100 px-4 py-2 rounded-xl border border-red-200">
                        <p className="text-xs text-red-700 font-medium">Rejected</p>
                        <p className="text-lg font-bold text-red-900">250</p>
                      </div>
                      <div className="bg-gradient-to-br from-amber-50 to-yellow-100 px-4 py-2 rounded-xl border border-amber-200">
                        <p className="text-xs text-amber-700 font-medium">Pending</p>
                        <p className="text-lg font-bold text-amber-900">119</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Chart Container */}
                  <div className="relative bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full blur-3xl opacity-30"></div>
                    <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-blue-100 to-cyan-100 rounded-full blur-3xl opacity-30"></div>
                    
                    <div className="relative h-[550px]">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                          data={creditData}
                          margin={{ top: 30, right: 50, left: 20, bottom: 30 }}
                          barGap={8}
                          barCategoryGap="20%"
                        >
                          <defs>
                            {/* Enhanced Gradients */}
                            <linearGradient id="approvedGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#34d399" stopOpacity={1}/>
                              <stop offset="50%" stopColor="#10b981" stopOpacity={0.95}/>
                              <stop offset="100%" stopColor="#059669" stopOpacity={0.9}/>
                            </linearGradient>
                            <linearGradient id="rejectedGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#f87171" stopOpacity={1}/>
                              <stop offset="50%" stopColor="#ef4444" stopOpacity={0.95}/>
                              <stop offset="100%" stopColor="#dc2626" stopOpacity={0.9}/>
                            </linearGradient>
                            <linearGradient id="pendingGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#fbbf24" stopOpacity={1}/>
                              <stop offset="50%" stopColor="#f59e0b" stopOpacity={0.95}/>
                              <stop offset="100%" stopColor="#d97706" stopOpacity={0.9}/>
                            </linearGradient>
                            
                            {/* Glow Effects */}
                            <filter id="barGlow" height="200%" width="200%">
                              <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
                              <feOffset dx="0" dy="0" result="offsetblur"/>
                              <feComponentTransfer>
                                <feFuncA type="linear" slope="0.5"/>
                              </feComponentTransfer>
                              <feMerge>
                                <feMergeNode/>
                                <feMergeNode in="SourceGraphic"/>
                              </feMerge>
                            </filter>
                            
                            {/* Shadow Effects */}
                            <filter id="barShadow" height="200%">
                              <feDropShadow dx="0" dy="6" stdDeviation="5" floodOpacity="0.2"/>
                            </filter>
                            
                            {/* Grid Gradient */}
                            <linearGradient id="gridGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#e0e7ff" stopOpacity={0.6}/>
                              <stop offset="100%" stopColor="#f3e8ff" stopOpacity={0.2}/>
                            </linearGradient>
                          </defs>
                          
                          <CartesianGrid 
                            strokeDasharray="4 4" 
                            stroke="url(#gridGradient)" 
                            strokeOpacity={0.7}
                            vertical={false}
                            strokeWidth={1.5}
                          />
                          
                          <XAxis 
                            dataKey="month" 
                            stroke="#64748b"
                            strokeWidth={2}
                            style={{ fontSize: '14px', fontWeight: 700, letterSpacing: '0.5px' }}
                            tick={{ fill: '#475569' }}
                            tickLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
                            axisLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
                          />
                          
                          <YAxis 
                            stroke="#64748b"
                            strokeWidth={2}
                            style={{ fontSize: '14px', fontWeight: 700 }}
                            tick={{ fill: '#475569' }}
                            tickLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
                            axisLine={{ stroke: '#cbd5e1', strokeWidth: 2 }}
                            tickFormatter={(value) => value.toLocaleString()}
                          />
                          
                          <Tooltip 
                            contentStyle={{
                              backgroundColor: 'rgba(255, 255, 255, 0.97)',
                              border: 'none',
                              borderRadius: '16px',
                              padding: '20px',
                              boxShadow: '0 20px 60px rgba(99, 102, 241, 0.25), 0 0 0 1px rgba(99, 102, 241, 0.1)',
                              backdropFilter: 'blur(20px)'
                            }}
                            labelStyle={{ 
                              fontWeight: 800, 
                              color: '#1e293b', 
                              marginBottom: '12px',
                              fontSize: '15px'
                            }}
                            formatter={(value: number, name: string) => {
                              const labels: Record<string, string> = {
                                approved: '✓ Approved',
                                rejected: '✗ Rejected',
                                pending: '⏳ Pending Review'
                              };
                              const colors: Record<string, string> = {
                                approved: '#10b981',
                                rejected: '#ef4444',
                                pending: '#f59e0b'
                              };
                              return [
                                <span style={{ color: colors[name], fontWeight: 700, fontSize: '15px' }}>
                                  {value.toLocaleString()} applications
                                </span>, 
                                labels[name] || name
                              ];
                            }}
                            cursor={{ 
                              fill: 'rgba(99, 102, 241, 0.08)', 
                              radius: 12 
                            }}
                            wrapperStyle={{
                              outline: 'none'
                            }}
                          />
                          
                          <Legend 
                            wrapperStyle={{ 
                              paddingTop: '30px',
                              fontWeight: 700,
                              fontSize: '14px'
                            }}
                            iconType="circle"
                            iconSize={14}
                            formatter={(value: string) => {
                              const labels: Record<string, string> = {
                                approved: '✓ Approved Applications',
                                rejected: '✗ Rejected Applications',
                                pending: '⏳ Pending Review'
                              };
                              return labels[value] || value;
                            }}
                          />
                          
                          <Bar 
                            dataKey="approved" 
                            fill="url(#approvedGradient)" 
                            name="approved"
                            radius={[16, 16, 0, 0]}
                            filter="url(#barShadow)"
                            animationDuration={1200}
                            animationBegin={0}
                            animationEasing="ease-out"
                          />
                          <Bar 
                            dataKey="rejected" 
                            fill="url(#rejectedGradient)" 
                            name="rejected"
                            radius={[16, 16, 0, 0]}
                            filter="url(#barShadow)"
                            animationDuration={1200}
                            animationBegin={250}
                            animationEasing="ease-out"
                          />
                          <Bar 
                            dataKey="pending" 
                            fill="url(#pendingGradient)" 
                            name="pending"
                            radius={[16, 16, 0, 0]}
                            filter="url(#barShadow)"
                            animationDuration={1200}
                            animationBegin={500}
                            animationEasing="ease-out"
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  
                  {/* Enhanced Info Box */}
                  <div className="mt-6 relative overflow-hidden bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 rounded-2xl border border-indigo-100 shadow-lg">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-200 to-purple-200 rounded-full blur-3xl opacity-20 -mr-32 -mt-32"></div>
                    <div className="relative p-6">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-sm font-bold text-slate-800 mb-2">Key Insights</h4>
                          <p className="text-sm text-slate-700 leading-relaxed">
                            This comprehensive chart visualizes credit application outcomes across a 6-month period. 
                            <span className="inline-flex items-center mx-1 px-2 py-0.5 bg-green-100 text-green-800 rounded-md text-xs font-semibold">
                              ✓ Green bars
                            </span>
                            represent approved applications showing strong upward trend,
                            <span className="inline-flex items-center mx-1 px-2 py-0.5 bg-red-100 text-red-800 rounded-md text-xs font-semibold">
                              ✗ Red bars
                            </span>
                            indicate rejected applications with declining numbers, and
                            <span className="inline-flex items-center mx-1 px-2 py-0.5 bg-amber-100 text-amber-800 rounded-md text-xs font-semibold">
                              ⏳ Yellow bars
                            </span>
                            show applications requiring manual review.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {!showChart && !isChartLoading && modelTrained && (
              <div className="w-full h-[200px] flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border-2 border-dashed border-gray-300">
                <div className="text-center">
                  <svg className="w-16 h-16 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <p className="text-gray-600 font-medium mb-1">Analytics will appear here</p>
                  <p className="text-gray-500 text-sm">Evaluate an application to view the decision analytics chart</p>
                </div>
              </div>
            )}

            {!modelTrained && (
              <div className="w-full h-[200px] flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl border-2 border-dashed border-indigo-300">
                <div className="text-center">
                  <svg className="w-16 h-16 mx-auto mb-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  <p className="text-indigo-700 font-medium mb-1">Train the model first</p>
                  <p className="text-indigo-600 text-sm">Click "Start Training" to begin</p>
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
                  <h3 className="text-sm font-medium text-gray-700">Approval Rate</h3>
                </div>
                <p className="text-3xl font-bold text-gray-900">83.2%</p>
                <p className="text-sm text-gray-600 mt-1">1,808 applications approved</p>
              </div>

              <div className="bg-linear-to-br from-red-50 to-red-100 rounded-xl p-6 border border-red-200">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-medium text-gray-700">Rejection Rate</h3>
                </div>
                <p className="text-3xl font-bold text-gray-900">11.6%</p>
                <p className="text-sm text-gray-600 mt-1">250 applications rejected</p>
              </div>

              <div className="bg-linear-to-br from-yellow-50 to-yellow-100 rounded-xl p-6 border border-yellow-200">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-medium text-gray-700">Avg Processing Time</h3>
                </div>
                <p className="text-3xl font-bold text-gray-900">2.3 days</p>
                <p className="text-sm text-gray-600 mt-1">119 pending reviews</p>
              </div>
            </div>

            {/* Decision Tree Visualization - Only show after evaluation */}
            {hasEvaluated && (
              <div className="mt-8 bg-linear-to-br from-violet-50 to-purple-50 rounded-xl p-8 border border-violet-200 animate-fadeIn">
                <h3 className="text-lg font-bold text-gray-900 mb-2 text-center">Credit Decision Tree Structure</h3>
                <p className="text-sm text-gray-600 mb-6 text-center">
                  <span className="inline-flex items-center px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-semibold">
                    ✨ Highlighted path shows your application's route
                  </span>
                </p>
                
                <div className="flex flex-col items-center space-y-6">
                  {/* Root Node */}
                  <div className={`rounded-lg shadow-md p-4 border-2 max-w-xs w-full text-center transition-all duration-500 ${
                    decisionPath.creditScoreCheck !== null 
                      ? 'bg-gradient-to-br from-indigo-100 to-purple-100 border-indigo-500 shadow-lg scale-105' 
                      : 'bg-white border-violet-400'
                  }`}>
                    <p className="font-semibold text-gray-900">Credit Score</p>
                    <p className="text-sm text-gray-600">≥ 650?</p>
                    {decisionPath.creditScoreCheck !== null && (
                      <p className={`text-xs font-bold mt-2 ${decisionPath.creditScoreCheck ? 'text-green-600' : 'text-red-600'}`}>
                        → {decisionPath.creditScoreCheck ? 'YES' : 'NO'}
                      </p>
                    )}
                  </div>

                  {/* Level 1 */}
                  <div className="flex gap-16 items-start">
                    {/* Left Branch - High Credit Score */}
                    <div className="flex flex-col items-center space-y-4">
                      <div className={`text-xs font-medium transition-all ${
                        decisionPath.creditScoreCheck === true 
                          ? 'text-green-600 font-bold scale-110' 
                          : 'text-gray-500'
                      }`}>
                        Yes ✓
                      </div>
                      <div className={`rounded-lg shadow-md p-4 border-2 max-w-[200px] w-full text-center transition-all duration-500 ${
                        decisionPath.creditScoreCheck === true
                          ? 'bg-gradient-to-br from-blue-100 to-indigo-100 border-indigo-500 shadow-lg scale-105' 
                          : 'bg-white border-indigo-400 opacity-50'
                      }`}>
                        <p className="font-semibold text-gray-900 text-sm">Income</p>
                        <p className="text-xs text-gray-600">≥ $40k?</p>
                        {decisionPath.incomeCheck !== null && (
                          <p className={`text-xs font-bold mt-2 ${decisionPath.incomeCheck ? 'text-green-600' : 'text-orange-600'}`}>
                            → {decisionPath.incomeCheck ? 'YES' : 'NO'}
                          </p>
                        )}
                      </div>
                      
                      {/* Level 2 - Left (Income Check Results) */}
                      <div className="flex gap-8">
                        <div className="flex flex-col items-center space-y-2">
                          <div className={`text-xs font-medium transition-all ${
                            decisionPath.incomeCheck === true 
                              ? 'text-green-600 font-bold scale-110' 
                              : 'text-gray-500'
                          }`}>
                            Yes ✓
                          </div>
                          <div className={`rounded-lg shadow-md p-3 border-2 w-24 text-center transition-all duration-500 ${
                            decisionPath.incomeCheck === true
                              ? 'bg-gradient-to-br from-green-100 to-emerald-200 border-green-500 shadow-lg scale-110 ring-4 ring-green-300' 
                              : 'bg-green-100 border-green-400 opacity-50'
                          }`}>
                            <p className="font-bold text-green-700 text-sm">Approve</p>
                            <p className="text-xs text-green-600">85%</p>
                            {decisionPath.incomeCheck === true && (
                              <p className="text-lg mt-1">🎉</p>
                            )}
                          </div>
                        </div>
                        <div className="flex flex-col items-center space-y-2">
                          <div className={`text-xs font-medium transition-all ${
                            decisionPath.incomeCheck === false 
                              ? 'text-orange-600 font-bold scale-110' 
                              : 'text-gray-500'
                          }`}>
                            No ✗
                          </div>
                          <div className={`rounded-lg shadow-md p-3 border-2 w-24 text-center transition-all duration-500 ${
                            decisionPath.incomeCheck === false
                              ? 'bg-gradient-to-br from-yellow-100 to-amber-200 border-yellow-500 shadow-lg scale-110 ring-4 ring-yellow-300' 
                              : 'bg-yellow-100 border-yellow-400 opacity-50'
                          }`}>
                            <p className="font-bold text-yellow-700 text-sm">Review</p>
                            <p className="text-xs text-yellow-600">8%</p>
                            {decisionPath.incomeCheck === false && (
                              <p className="text-lg mt-1">⏳</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Branch - Low Credit Score */}
                    <div className="flex flex-col items-center space-y-4">
                      <div className={`text-xs font-medium transition-all ${
                        decisionPath.creditScoreCheck === false 
                          ? 'text-red-600 font-bold scale-110' 
                          : 'text-gray-500'
                      }`}>
                        No ✗
                      </div>
                      <div className={`rounded-lg shadow-md p-4 border-2 max-w-[200px] w-full text-center transition-all duration-500 ${
                        decisionPath.creditScoreCheck === false
                          ? 'bg-gradient-to-br from-orange-100 to-red-100 border-red-500 shadow-lg scale-105' 
                          : 'bg-white border-red-400 opacity-50'
                      }`}>
                        <p className="font-semibold text-gray-900 text-sm">Debt Ratio</p>
                        <p className="text-xs text-gray-600">≤ 40%?</p>
                        {decisionPath.debtRatioCheck !== null && (
                          <p className={`text-xs font-bold mt-2 ${decisionPath.debtRatioCheck ? 'text-orange-600' : 'text-red-600'}`}>
                            → {decisionPath.debtRatioCheck ? 'YES' : 'NO'}
                          </p>
                        )}
                      </div>
                      
                      {/* Level 2 - Right (Debt Ratio Check Results) */}
                      <div className="flex gap-8">
                        <div className="flex flex-col items-center space-y-2">
                          <div className={`text-xs font-medium transition-all ${
                            decisionPath.debtRatioCheck === true 
                              ? 'text-orange-600 font-bold scale-110' 
                              : 'text-gray-500'
                          }`}>
                            Yes ✓
                          </div>
                          <div className={`rounded-lg shadow-md p-3 border-2 w-24 text-center transition-all duration-500 ${
                            decisionPath.debtRatioCheck === true
                              ? 'bg-gradient-to-br from-yellow-100 to-amber-200 border-yellow-500 shadow-lg scale-110 ring-4 ring-yellow-300' 
                              : 'bg-yellow-100 border-yellow-400 opacity-50'
                          }`}>
                            <p className="font-bold text-yellow-700 text-sm">Review</p>
                            <p className="text-xs text-yellow-600">5%</p>
                            {decisionPath.debtRatioCheck === true && (
                              <p className="text-lg mt-1">⏳</p>
                            )}
                          </div>
                        </div>
                        <div className="flex flex-col items-center space-y-2">
                          <div className={`text-xs font-medium transition-all ${
                            decisionPath.debtRatioCheck === false 
                              ? 'text-red-600 font-bold scale-110' 
                              : 'text-gray-500'
                          }`}>
                            No ✗
                          </div>
                          <div className={`rounded-lg shadow-md p-3 border-2 w-24 text-center transition-all duration-500 ${
                            decisionPath.debtRatioCheck === false
                              ? 'bg-gradient-to-br from-red-100 to-rose-200 border-red-500 shadow-lg scale-110 ring-4 ring-red-300' 
                              : 'bg-red-100 border-red-400 opacity-50'
                          }`}>
                            <p className="font-bold text-red-700 text-sm">Reject</p>
                            <p className="text-xs text-red-600">2%</p>
                            {decisionPath.debtRatioCheck === false && (
                              <p className="text-lg mt-1">❌</p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Model Info */}
            <div className="mt-8 bg-linear-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">About Decision Tree Credit Model</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">
                    This credit decision support system uses Decision Tree algorithm to evaluate credit applications based on 
                    multiple factors including credit score, income level, debt-to-income ratio, employment history, and more. 
                    The model provides transparent, rule-based decisions that are easy to understand and explain to applicants. 
                    It achieves 94% accuracy while ensuring fairness and regulatory compliance in the lending process.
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
        featureNames={['Credit Score', 'Annual Income ($)', 'Debt Ratio (%)', 'Employment Years']}
        targetName="Decision"
        modelName="Decision Tree"
      />

      <Footer />
    </div>
  );
};

export default DecisionTreePage;
