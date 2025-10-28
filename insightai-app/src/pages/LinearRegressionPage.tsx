import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Header from '../components/Header';
import Footer from '../components/Footer';
import LinearRegressionModal from '../components/LinearRegressionModal';

// Sample dataset for sales forecast
const salesData = [
  { month: 'Jan', actualSales: 45000, forecast: 47000 },
  { month: 'Feb', actualSales: 52000, forecast: 51000 },
  { month: 'Mar', actualSales: 48000, forecast: 49000 },
  { month: 'Apr', actualSales: 61000, forecast: 60000 },
  { month: 'May', actualSales: 55000, forecast: 57000 },
  { month: 'Jun', actualSales: 67000, forecast: 68000 },
];

const LinearRegressionPage: React.FC = () => {
  const [isPredicting, setIsPredicting] = useState(false);
  const [showInputForm, setShowInputForm] = useState(false);
  const [chartData, setChartData] = useState(salesData);
  const [inputValues, setInputValues] = useState({
    visitorCount: '',
    promotionLevel: '',
    avgProductPrice: '',
    advertisingSpend: '',
  });

  const handlePredict = () => {
    setShowInputForm(true);
  };

  const handleInputChange = (field: string, value: string) => {
    setInputValues(prev => ({ ...prev, [field]: value }));
  };

  const handleConfirmPrediction = () => {
    setIsPredicting(true);
    setShowInputForm(false);

    // Simulate prediction process with user inputs using Linear Regression formula
    setTimeout(() => {
      // Parse input values
      const visitors = parseFloat(inputValues.visitorCount) || 5000;
      const promotion = parseFloat(inputValues.promotionLevel) || 15;
      const price = parseFloat(inputValues.avgProductPrice) || 75;
      const adSpend = parseFloat(inputValues.advertisingSpend) || 10000;
      
      // Linear regression coefficients (simulated weights for each factor)
      const baselineSales = 20000;
      const visitorWeight = 5.5;        // Each visitor contributes ~$5.50
      const promotionWeight = 800;      // Each 1% promotion adds ~$800
      const priceWeight = 120;          // Each $1 in avg price adds ~$120
      const adSpendWeight = 2.8;        // Each $1 in ad spend adds ~$2.80
      
      // Calculate predicted sales using linear regression formula
      const predictedSales = Math.round(
        baselineSales + 
        (visitors * visitorWeight) + 
        (promotion * promotionWeight) + 
        (price * priceWeight) + 
        (adSpend * adSpendWeight)
      );
      
      // Generate forecast data with variations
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
      setIsPredicting(false);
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

            {/* Chart */}
            <div className="w-full h-[500px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={chartData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="month" 
                    stroke="#6b7280"
                    style={{ fontSize: '14px', fontWeight: 500 }}
                  />
                  <YAxis 
                    stroke="#6b7280"
                    style={{ fontSize: '14px', fontWeight: 500 }}
                    tickFormatter={(value) => `${value / 1000}k`}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      padding: '12px'
                    }}
                    formatter={(value: number) => [`$${value.toLocaleString()}`, '']}
                  />
                  <Legend 
                    wrapperStyle={{ paddingTop: '20px' }}
                    iconType="circle"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="actualSales" 
                    stroke="#3b82f6" 
                    strokeWidth={2.5}
                    name="Actual Sales"
                    dot={{ fill: '#3b82f6', r: 5 }}
                    activeDot={{ r: 7 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="forecast" 
                    stroke="#8b5cf6" 
                    strokeWidth={2.5}
                    strokeDasharray="5 5"
                    name="Forecast"
                    dot={{ fill: '#8b5cf6', r: 5 }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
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

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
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

              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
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
            <div className="mt-8 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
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

      <Footer />
    </div>
  );
};

export default LinearRegressionPage;
