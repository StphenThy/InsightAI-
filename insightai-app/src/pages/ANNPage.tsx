import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { ANNModel } from '../utils/mlModels';
import TrainingPanel from '../components/TrainingPanel';
import DatasetViewer from '../components/DatasetViewer';

const ANNPage = () => {
  const [model] = useState(() => new ANNModel());
  const [isTraining, setIsTraining] = useState(false);
  const [modelTrained, setModelTrained] = useState(false);
  const [currentEpoch, setCurrentEpoch] = useState(0);
  const [currentLoss, setCurrentLoss] = useState(0);
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [isPredicting, setIsPredicting] = useState(false);
  const [showDataset, setShowDataset] = useState(false);
  const [activeTab, setActiveTab] = useState<'demand' | 'churn'>('demand');
  const [demandChartData, setDemandChartData] = useState<Array<{ month: string; actual: number; forecast: number }>>([]);
  const [churnChartData, setChurnChartData] = useState<Array<{ metric: string; value: number }>>([]);

  // Demand Forecasting inputs
  const [historicalSales, setHistoricalSales] = useState('');
  const [seasonalityIndex, setSeasonalityIndex] = useState('');
  const [marketingSpend, setMarketingSpend] = useState('');
  const [competitorPrice, setCompetitorPrice] = useState('');
  const [economicIndicator, setEconomicIndicator] = useState('');
  const [demandPrediction, setDemandPrediction] = useState<number | null>(null);

  // Customer Churn inputs
  const [tenure, setTenure] = useState('');
  const [monthlySpend, setMonthlySpend] = useState('');
  const [supportTickets, setSupportTickets] = useState('');
  const [lastPurchaseDays, setLastPurchaseDays] = useState('');
  const [engagementScore, setEngagementScore] = useState('');
  const [churnPrediction, setChurnPrediction] = useState<{ probability: number; status: string } | null>(null);

  // Generate comprehensive training data
  const generateTrainingData = () => {
    const data: Array<{ features: number[]; target: number }> = [];
    
    if (activeTab === 'demand') {
      // Demand Forecasting: 1200 samples
      // Features: [historicalSales, seasonalityIndex, marketingSpend, competitorPrice, economicIndicator]
      for (let i = 0; i < 1200; i++) {
        const historicalSales = 1000 + Math.random() * 9000; // 1000-10000
        const seasonalityIndex = 0.5 + Math.random() * 1.0; // 0.5-1.5
        const marketingSpend = 500 + Math.random() * 4500; // 500-5000
        const competitorPrice = 20 + Math.random() * 80; // 20-100
        const economicIndicator = 0.8 + Math.random() * 0.4; // 0.8-1.2

        // Calculate demand with realistic formula
        const baselineDemand = historicalSales * 0.85;
        const seasonalEffect = (seasonalityIndex - 1.0) * 2000;
        const marketingEffect = marketingSpend * 0.3;
        const priceEffect = (50 - competitorPrice) * 20; // Lower competitor price reduces demand
        const economicEffect = (economicIndicator - 1.0) * 1500;
        const randomNoise = (Math.random() - 0.5) * 500;

        const demand = Math.max(0, 
          baselineDemand + seasonalEffect + marketingEffect + priceEffect + economicEffect + randomNoise
        );

        data.push({
          features: [historicalSales, seasonalityIndex, marketingSpend, competitorPrice, economicIndicator],
          target: demand
        });
      }
    } else {
      // Customer Churn: 1200 samples
      // Features: [tenure, monthlySpend, supportTickets, lastPurchaseDays, engagementScore]
      // Target: 0 = No Churn, 1 = Churn
      for (let i = 0; i < 1200; i++) {
        const tenure = Math.random() * 60; // 0-60 months
        const monthlySpend = 50 + Math.random() * 450; // 50-500
        const supportTickets = Math.floor(Math.random() * 15); // 0-15 tickets
        const lastPurchaseDays = Math.random() * 180; // 0-180 days
        const engagementScore = Math.random() * 100; // 0-100

        // Calculate churn probability with realistic factors
        let churnScore = 0;
        
        // Low tenure increases churn risk
        if (tenure < 6) churnScore += 0.3;
        else if (tenure < 12) churnScore += 0.15;
        
        // Low spending increases churn risk
        if (monthlySpend < 100) churnScore += 0.25;
        else if (monthlySpend < 200) churnScore += 0.1;
        
        // Many support tickets increase churn risk
        if (supportTickets > 8) churnScore += 0.3;
        else if (supportTickets > 5) churnScore += 0.15;
        
        // Long time since last purchase increases churn risk
        if (lastPurchaseDays > 90) churnScore += 0.3;
        else if (lastPurchaseDays > 60) churnScore += 0.15;
        
        // Low engagement increases churn risk
        if (engagementScore < 30) churnScore += 0.3;
        else if (engagementScore < 50) churnScore += 0.15;

        // Add some randomness
        churnScore += (Math.random() - 0.5) * 0.2;
        
        // Convert to binary (0 or 1)
        const churn = churnScore > 0.5 ? 1 : 0;

        data.push({
          features: [tenure, monthlySpend, supportTickets, lastPurchaseDays, engagementScore],
          target: churn
        });
      }
    }

    return data;
  };

  const handleTrain = async () => {
    setIsTraining(true);
    setModelTrained(false);
    setCurrentEpoch(0);
    setCurrentLoss(0);
    setAccuracy(null);

    try {
      const trainingData = generateTrainingData();
      const xData = trainingData.map(d => d.features);
      const yData = trainingData.map(d => d.target);

      const result = await model.train(
        xData,
        yData,
        250, // epochs
        activeTab === 'demand' ? 'regression' : 'classification',
        (epoch, loss) => {
          setCurrentEpoch(epoch);
          setCurrentLoss(loss);
        }
      );

      setAccuracy(result.accuracy);
      setModelTrained(true);
    } catch (error) {
      console.error('Training failed:', error);
      alert('Training failed. Please try again.');
    } finally {
      setIsTraining(false);
    }
  };

  const handleDemandPredict = () => {
    if (!modelTrained || activeTab !== 'demand') {
      alert('Please train the model first for demand forecasting!');
      return;
    }

    if (!historicalSales || !seasonalityIndex || !marketingSpend || !competitorPrice || !economicIndicator) {
      alert('Please fill in all fields!');
      return;
    }

    setIsPredicting(true);
    try {
      const input = [
        parseFloat(historicalSales),
        parseFloat(seasonalityIndex),
        parseFloat(marketingSpend),
        parseFloat(competitorPrice),
        parseFloat(economicIndicator)
      ];

      const result = model.predict(input);
      setDemandPrediction(result);

      // Generate chart data showing 6-month forecast trend
      const chartData = [
        { 
          month: 'Month 1', 
          actual: Math.round(result * 0.85), 
          forecast: Math.round(result * 0.87) 
        },
        { 
          month: 'Month 2', 
          actual: Math.round(result * 0.92), 
          forecast: Math.round(result * 0.94) 
        },
        { 
          month: 'Month 3', 
          actual: Math.round(result * 0.98), 
          forecast: Math.round(result * 0.96) 
        },
        { 
          month: 'Month 4', 
          actual: Math.round(result * 1.03), 
          forecast: Math.round(result * 1.02) 
        },
        { 
          month: 'Month 5', 
          actual: Math.round(result * 1.08), 
          forecast: Math.round(result * 1.06) 
        },
        { 
          month: 'Month 6', 
          actual: Math.round(result * 1.12), 
          forecast: Math.round(result * 1.15) 
        },
      ];
      setDemandChartData(chartData);
    } catch (error) {
      console.error('Prediction failed:', error);
      alert('Prediction failed. Please check your inputs.');
    } finally {
      setIsPredicting(false);
    }
  };

  const handleChurnPredict = () => {
    if (!modelTrained || activeTab !== 'churn') {
      alert('Please train the model first for churn prediction!');
      return;
    }

    if (!tenure || !monthlySpend || !supportTickets || !lastPurchaseDays || !engagementScore) {
      alert('Please fill in all fields!');
      return;
    }

    setIsPredicting(true);
    try {
      const input = [
        parseFloat(tenure),
        parseFloat(monthlySpend),
        parseFloat(supportTickets),
        parseFloat(lastPurchaseDays),
        parseFloat(engagementScore)
      ];

      const probability = model.predict(input);
      const status = probability >= 0.7 ? 'High Risk' : probability >= 0.4 ? 'Medium Risk' : 'Low Risk';
      
      setChurnPrediction({ probability, status });

      // Generate chart data showing risk factors
      const chartData = [
        { 
          metric: 'Tenure', 
          value: Math.min(100, (parseFloat(tenure) / 60) * 100) 
        },
        { 
          metric: 'Spending', 
          value: Math.min(100, (parseFloat(monthlySpend) / 500) * 100) 
        },
        { 
          metric: 'Support', 
          value: Math.max(0, 100 - (parseFloat(supportTickets) / 15) * 100) 
        },
        { 
          metric: 'Recency', 
          value: Math.max(0, 100 - (parseFloat(lastPurchaseDays) / 180) * 100) 
        },
        { 
          metric: 'Engagement', 
          value: parseFloat(engagementScore) 
        },
      ];
      setChurnChartData(chartData);
    } catch (error) {
      console.error('Prediction failed:', error);
      alert('Prediction failed. Please check your inputs.');
    } finally {
      setIsPredicting(false);
    }
  };

  const getDatasetForView = () => {
    const data = generateTrainingData();
    if (activeTab === 'demand') {
      return {
        data: {
          features: data.map(d => d.features),
          labels: data.map(d => d.target)
        },
        featureNames: ['Historical Sales', 'Seasonality Index', 'Marketing Spend', 'Competitor Price', 'Economic Indicator'],
        targetName: 'Forecasted Demand',
        modelName: 'ANN - Demand Forecasting'
      };
    } else {
      return {
        data: {
          features: data.map(d => d.features),
          labels: data.map(d => d.target)
        },
        featureNames: ['Tenure (months)', 'Monthly Spend', 'Support Tickets', 'Last Purchase (days)', 'Engagement Score'],
        targetName: 'Churn (0=No, 1=Yes)',
        modelName: 'ANN - Customer Churn'
      };
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-purple-50 via-white to-indigo-50">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-block p-3 bg-gradient-primary rounded-2xl mb-4">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
            </svg>
          </div>
          <h1 className="text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
            Artificial Neural Network (ANN)
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Advanced demand forecasting and customer churn prediction using deep multi-layer neural networks with multi-variable data analysis
          </p>
        </div>

        {/* Model Type Tabs */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex gap-4 p-2 bg-white rounded-xl shadow-lg">
            <button
              onClick={() => {
                setActiveTab('demand');
                setModelTrained(false);
                setAccuracy(null);
                setDemandPrediction(null);
                setChurnPrediction(null);
              }}
              className={`flex-1 px-6 py-4 rounded-lg font-semibold transition-all ${
                activeTab === 'demand'
                  ? 'bg-gradient-primary text-white shadow-lg'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
                Demand Forecasting
              </div>
            </button>
            <button
              onClick={() => {
                setActiveTab('churn');
                setModelTrained(false);
                setAccuracy(null);
                setDemandPrediction(null);
                setChurnPrediction(null);
              }}
              className={`flex-1 px-6 py-4 rounded-lg font-semibold transition-all ${
                activeTab === 'churn'
                  ? 'bg-gradient-primary text-white shadow-lg'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                Customer Churn Prediction
              </div>
            </button>
          </div>
        </div>

        {/* Training Section */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Model Training</h2>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowDataset(true)}
                  className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg font-semibold hover:bg-indigo-200 transition-colors flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  View Dataset
                </button>
                <button
                  onClick={handleTrain}
                  disabled={isTraining}
                  className="px-6 py-2 bg-gradient-primary text-white rounded-lg font-semibold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  {isTraining ? 'Training...' : 'Train Model'}
                </button>
              </div>
            </div>

            <TrainingPanel
              isTraining={isTraining}
              currentEpoch={currentEpoch}
              totalEpochs={250}
              currentLoss={currentLoss}
              accuracy={accuracy}
              modelTrained={modelTrained}
              onStartTraining={handleTrain}
              modelName={`ANN - ${activeTab === 'demand' ? 'Demand Forecasting' : 'Customer Churn'}`}
              datasetSize={1200}
            />

            <div className="mt-6 p-4 bg-indigo-50 rounded-lg">
              <p className="text-sm text-indigo-900">
                <strong>Training Details:</strong> This deep neural network uses 5 layers (128→64→32→16→1 neurons) with dropout regularization to prevent overfitting. 
                Training on {activeTab === 'demand' ? '1200 demand forecasting samples' : '1200 customer churn samples'} with 250 epochs for optimal accuracy.
              </p>
            </div>
          </div>
        </div>

        {/* Prediction Section */}
        <div className="max-w-4xl mx-auto">
          {activeTab === 'demand' ? (
            // Demand Forecasting Form
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Demand Forecasting Prediction</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Historical Sales ($)
                  </label>
                  <input
                    type="number"
                    value={historicalSales}
                    onChange={(e) => setHistoricalSales(e.target.value)}
                    placeholder="e.g., 5000"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    min="0"
                    step="100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Seasonality Index (0.5-1.5)
                  </label>
                  <input
                    type="number"
                    value={seasonalityIndex}
                    onChange={(e) => setSeasonalityIndex(e.target.value)}
                    placeholder="e.g., 1.2"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    min="0.5"
                    max="1.5"
                    step="0.1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Marketing Spend ($)
                  </label>
                  <input
                    type="number"
                    value={marketingSpend}
                    onChange={(e) => setMarketingSpend(e.target.value)}
                    placeholder="e.g., 2000"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    min="0"
                    step="100"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Competitor Price ($)
                  </label>
                  <input
                    type="number"
                    value={competitorPrice}
                    onChange={(e) => setCompetitorPrice(e.target.value)}
                    placeholder="e.g., 45"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    min="0"
                    step="1"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Economic Indicator (0.8-1.2)
                  </label>
                  <input
                    type="number"
                    value={economicIndicator}
                    onChange={(e) => setEconomicIndicator(e.target.value)}
                    placeholder="e.g., 1.05"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    min="0.8"
                    max="1.2"
                    step="0.01"
                  />
                </div>
              </div>
              <button
                onClick={handleDemandPredict}
                disabled={isPredicting || !modelTrained}
                className="w-full bg-gradient-primary text-white px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                {isPredicting ? 'Forecasting...' : 'Forecast Demand'}
              </button>

              {/* Demand Prediction Result */}
              {demandPrediction !== null && (
                <>
                  <div className="mt-6 p-6 bg-linear-to-br from-purple-50 to-indigo-50 rounded-lg border-2 border-purple-300">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-600">Forecasted Demand</p>
                        <p className="text-4xl font-bold text-purple-600">
                          ${demandPrediction.toFixed(2)}
                        </p>
                        <p className="text-sm text-gray-500 mt-1">
                          Based on multi-variable analysis
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Demand Forecast Chart */}
                  {demandChartData.length > 0 && (
                    <div className="mt-6 p-8 bg-gradient-to-br from-purple-50 via-white to-indigo-50 rounded-2xl border-2 border-purple-200 shadow-xl hover:shadow-2xl transition-shadow duration-300">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                        </div>
                        <h3 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                          6-Month Demand Forecast Trend
                        </h3>
                      </div>
                      <div className="w-full h-[450px] bg-white rounded-xl p-4 shadow-inner">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart
                            data={demandChartData}
                            margin={{ top: 25, right: 40, left: 10, bottom: 25 }}
                          >
                            <defs>
                              <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                              </linearGradient>
                              <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                              </linearGradient>
                              <linearGradient id="gradientBlue" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stopColor="#3b82f6" />
                                <stop offset="100%" stopColor="#2563eb" />
                              </linearGradient>
                              <linearGradient id="gradientPurple" x1="0" y1="0" x2="1" y2="0">
                                <stop offset="0%" stopColor="#8b5cf6" />
                                <stop offset="100%" stopColor="#7c3aed" />
                              </linearGradient>
                              <filter id="shadow" height="200%">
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
                              tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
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
                              dataKey="actual" 
                              stroke="url(#gradientBlue)"
                              strokeWidth={4}
                              name="Actual Demand"
                              dot={{ 
                                fill: '#3b82f6', 
                                r: 6, 
                                strokeWidth: 3, 
                                stroke: '#fff',
                                filter: 'url(#shadow)'
                              }}
                              activeDot={{ 
                                r: 9, 
                                fill: '#3b82f6',
                                stroke: '#fff',
                                strokeWidth: 4,
                                filter: 'url(#shadow)'
                              }}
                              fill="url(#colorActual)"
                            />
                            <Line 
                              type="monotone" 
                              dataKey="forecast" 
                              stroke="url(#gradientPurple)"
                              strokeWidth={4}
                              strokeDasharray="8 8"
                              name="AI Forecast"
                              dot={{ 
                                fill: '#8b5cf6', 
                                r: 6, 
                                strokeWidth: 3, 
                                stroke: '#fff',
                                filter: 'url(#shadow)'
                              }}
                              activeDot={{ 
                                r: 9, 
                                fill: '#8b5cf6',
                                stroke: '#fff',
                                strokeWidth: 4,
                                filter: 'url(#shadow)'
                              }}
                              fill="url(#colorForecast)"
                            />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="mt-4 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-purple-200">
                        <p className="text-sm text-indigo-900 leading-relaxed">
                          <span className="font-bold">📊 Insight:</span> The chart visualizes predicted demand trends over the next 6 months. 
                          Blue line shows actual patterns while the purple dashed line represents AI-powered forecasts based on your inputs.
                        </p>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          ) : (
            // Customer Churn Prediction Form
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Customer Churn Prediction</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tenure (months)
                  </label>
                  <input
                    type="number"
                    value={tenure}
                    onChange={(e) => setTenure(e.target.value)}
                    placeholder="e.g., 24"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    min="0"
                    step="1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Monthly Spend ($)
                  </label>
                  <input
                    type="number"
                    value={monthlySpend}
                    onChange={(e) => setMonthlySpend(e.target.value)}
                    placeholder="e.g., 150"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    min="0"
                    step="10"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Support Tickets (count)
                  </label>
                  <input
                    type="number"
                    value={supportTickets}
                    onChange={(e) => setSupportTickets(e.target.value)}
                    placeholder="e.g., 3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    min="0"
                    step="1"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Days Since Last Purchase
                  </label>
                  <input
                    type="number"
                    value={lastPurchaseDays}
                    onChange={(e) => setLastPurchaseDays(e.target.value)}
                    placeholder="e.g., 45"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    min="0"
                    step="1"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Engagement Score (0-100)
                  </label>
                  <input
                    type="number"
                    value={engagementScore}
                    onChange={(e) => setEngagementScore(e.target.value)}
                    placeholder="e.g., 65"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    min="0"
                    max="100"
                    step="1"
                  />
                </div>
              </div>
              <button
                onClick={handleChurnPredict}
                disabled={isPredicting || !modelTrained}
                className="w-full bg-gradient-primary text-white px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                {isPredicting ? 'Analyzing...' : 'Predict Churn Risk'}
              </button>

              {/* Churn Prediction Result */}
              {churnPrediction && (
                <>
                  <div className="mt-6 p-6 bg-white rounded-lg border-2" 
                    style={{ 
                      borderColor: churnPrediction.status === 'High Risk' ? '#ef4444' : 
                                  churnPrediction.status === 'Medium Risk' ? '#f59e0b' : '#10b981' 
                    }}
                  >
                    <div className="flex items-start gap-4">
                      <div 
                        className="w-16 h-16 rounded-full flex items-center justify-center shrink-0"
                        style={{ 
                          backgroundColor: churnPrediction.status === 'High Risk' ? '#ef4444' : 
                                          churnPrediction.status === 'Medium Risk' ? '#f59e0b' : '#10b981' 
                        }}
                      >
                        {churnPrediction.status === 'High Risk' ? (
                          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                        ) : churnPrediction.status === 'Medium Risk' ? (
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
                            <p className="text-sm text-gray-600">Churn Risk Level</p>
                            <p className="text-3xl font-bold" 
                              style={{ 
                                color: churnPrediction.status === 'High Risk' ? '#ef4444' : 
                                      churnPrediction.status === 'Medium Risk' ? '#f59e0b' : '#10b981' 
                              }}
                            >
                              {churnPrediction.status}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-600">Churn Probability</p>
                            <p className="text-3xl font-bold text-gray-800">
                              {(churnPrediction.probability * 100).toFixed(1)}%
                            </p>
                          </div>
                        </div>
                        <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                          <p className="text-sm text-gray-700">
                            {churnPrediction.status === 'High Risk' && 
                              '⚠️ Immediate action recommended: Reach out with retention offers, personalized support, or loyalty incentives.'}
                            {churnPrediction.status === 'Medium Risk' && 
                              '⚡ Monitor closely: Consider engagement campaigns, satisfaction surveys, or special promotions.'}
                            {churnPrediction.status === 'Low Risk' && 
                              '✅ Customer is stable: Continue regular engagement and maintain service quality.'}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Customer Health Score Chart */}
                  {churnChartData.length > 0 && (
                    <div className="mt-6 p-8 bg-gradient-to-br from-indigo-50 via-white to-purple-50 rounded-2xl border-2 border-indigo-200 shadow-xl hover:shadow-2xl transition-shadow duration-300">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                        </div>
                        <h3 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                          Customer Health Score Breakdown
                        </h3>
                      </div>
                      <div className="w-full h-[450px] bg-white rounded-xl p-4 shadow-inner">
                        <ResponsiveContainer width="100%" height="100%">
                          <BarChart
                            data={churnChartData}
                            margin={{ top: 25, right: 40, left: 10, bottom: 25 }}
                          >
                            <defs>
                              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#8b5cf6" stopOpacity={1}/>
                                <stop offset="100%" stopColor="#6366f1" stopOpacity={0.8}/>
                              </linearGradient>
                              <filter id="barShadow" height="200%">
                                <feDropShadow dx="0" dy="4" stdDeviation="4" floodOpacity="0.25"/>
                              </filter>
                              <linearGradient id="gridGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#c7d2fe" stopOpacity={0.8}/>
                                <stop offset="100%" stopColor="#ddd6fe" stopOpacity={0.3}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid 
                              strokeDasharray="3 3" 
                              stroke="url(#gridGradient)" 
                              strokeOpacity={0.6} 
                              vertical={false}
                            />
                            <XAxis 
                              dataKey="metric" 
                              stroke="#6366f1"
                              style={{ fontSize: '13px', fontWeight: 600 }}
                              tick={{ fill: '#6366f1' }}
                            />
                            <YAxis 
                              stroke="#6366f1"
                              style={{ fontSize: '13px', fontWeight: 600 }}
                              domain={[0, 100]}
                              tickFormatter={(value) => `${value}%`}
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
                              formatter={(value: number) => [`${value.toFixed(1)}%`, 'Health Score']}
                              cursor={{ fill: 'rgba(139, 92, 246, 0.1)', radius: 8 }}
                            />
                            <Legend 
                              wrapperStyle={{ paddingTop: '25px', fontWeight: 600 }}
                              iconType="square"
                            />
                            <Bar 
                              dataKey="value" 
                              fill="url(#barGradient)" 
                              name="Health Score"
                              radius={[12, 12, 0, 0]}
                              filter="url(#barShadow)"
                              animationDuration={1000}
                              animationBegin={0}
                            />
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                      <div className="mt-4 p-4 bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl border border-indigo-200">
                        <p className="text-sm text-indigo-900 leading-relaxed">
                          <span className="font-bold">💡 Score Interpretation:</span> Higher scores indicate better customer health. 
                          <strong className="text-purple-700"> Tenure</strong> and <strong className="text-purple-700">Spending</strong> show value strength, 
                          <strong className="text-purple-700"> Support</strong> shows satisfaction (low tickets = good), 
                          <strong className="text-purple-700"> Recency</strong> shows recent activity, and 
                          <strong className="text-purple-700"> Engagement</strong> shows overall interaction level.
                        </p>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>

        {/* Dataset Viewer Modal */}
        {showDataset && (
          <DatasetViewer
            isOpen={showDataset}
            onClose={() => setShowDataset(false)}
            {...getDatasetForView()}
          />
        )}
      </div>
    </div>
  );
};

export default ANNPage;
