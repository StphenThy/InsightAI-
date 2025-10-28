import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Header from '../components/Header';
import Footer from '../components/Footer';
import NaiveBayesModal from '../components/NaiveBayesModal';

// Sample dataset for message classification
const messageData = [
  { segment: 'High Value', customers: 500, avgSpend: 8700 },
  { segment: 'Regular', customers: 2300, avgSpend: 2700 },
  { segment: 'Occasional', customers: 1600, avgSpend: 950 },
  { segment: 'New', customers: 1100, avgSpend: 450 },
];

const NaiveBayesPage: React.FC = () => {
  const [isPredicting, setIsPredicting] = useState(false);
  const [showInputForm, setShowInputForm] = useState(false);
  const [chartData, setChartData] = useState(messageData);
  const [predictedCategory, setPredictedCategory] = useState<string>('');
  const [inputValues, setInputValues] = useState({
    avgSpend: '',
    purchasesPerMonth: '',
    daysSinceLastPurchase: '',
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

    // Simulate prediction process with user inputs
    setTimeout(() => {
      // Parse input values
      const avgSpend = parseFloat(inputValues.avgSpend) || 2000;
      const purchasesPerMonth = parseFloat(inputValues.purchasesPerMonth) || 5;
      const daysSinceLastPurchase = parseFloat(inputValues.daysSinceLastPurchase) || 10;
      
      // Naive Bayes classification logic - Calculate probability scores for each segment
      let segmentScores = {
        highValue: 0,
        regular: 0,
        occasional: 0,
        new: 0
      };
      
      // High Value: High spend (>5000), frequent purchases (>8/month), recent activity (<5 days)
      if (avgSpend > 5000) segmentScores.highValue += 3;
      else if (avgSpend > 2000) segmentScores.highValue += 1;
      
      if (purchasesPerMonth > 8) segmentScores.highValue += 3;
      else if (purchasesPerMonth > 5) segmentScores.highValue += 1;
      
      if (daysSinceLastPurchase < 5) segmentScores.highValue += 3;
      else if (daysSinceLastPurchase < 10) segmentScores.highValue += 1;
      
      // Regular: Moderate spend (1500-5000), regular purchases (4-8/month), active (<15 days)
      if (avgSpend >= 1500 && avgSpend <= 5000) segmentScores.regular += 3;
      else if (avgSpend > 1000) segmentScores.regular += 1;
      
      if (purchasesPerMonth >= 4 && purchasesPerMonth <= 8) segmentScores.regular += 3;
      else if (purchasesPerMonth > 3) segmentScores.regular += 1;
      
      if (daysSinceLastPurchase >= 5 && daysSinceLastPurchase <= 15) segmentScores.regular += 3;
      else if (daysSinceLastPurchase < 20) segmentScores.regular += 1;
      
      // Occasional: Lower spend (500-1500), occasional purchases (2-4/month), less active (15-30 days)
      if (avgSpend >= 500 && avgSpend <= 1500) segmentScores.occasional += 3;
      else if (avgSpend >= 400) segmentScores.occasional += 1;
      
      if (purchasesPerMonth >= 2 && purchasesPerMonth <= 4) segmentScores.occasional += 3;
      else if (purchasesPerMonth > 1) segmentScores.occasional += 1;
      
      if (daysSinceLastPurchase >= 15 && daysSinceLastPurchase <= 30) segmentScores.occasional += 3;
      else if (daysSinceLastPurchase >= 10) segmentScores.occasional += 1;
      
      // New: Low spend (<500), few purchases (<=2/month), inactive (>30 days)
      if (avgSpend < 500) segmentScores.new += 3;
      else if (avgSpend < 1000) segmentScores.new += 1;
      
      if (purchasesPerMonth <= 2) segmentScores.new += 3;
      else if (purchasesPerMonth <= 3) segmentScores.new += 1;
      
      if (daysSinceLastPurchase > 30) segmentScores.new += 3;
      else if (daysSinceLastPurchase > 20) segmentScores.new += 1;
      
      // Pick the category with the highest probability (highest score)
      const maxScore = Math.max(...Object.values(segmentScores));
      let predictedSegment = '';
      
      if (segmentScores.highValue === maxScore) predictedSegment = 'High Value';
      else if (segmentScores.regular === maxScore) predictedSegment = 'Regular';
      else if (segmentScores.occasional === maxScore) predictedSegment = 'Occasional';
      else predictedSegment = 'New';
      
      // Add the user to the predicted category (increment customer count by 1)
      const newData = messageData.map(item => {
        if (item.segment === predictedSegment) {
          return {
            ...item,
            customers: item.customers + 1,
            avgSpend: Math.round((item.avgSpend * item.customers + avgSpend) / (item.customers + 1))
          };
        }
        return item;
      });
      
      setPredictedCategory(predictedSegment);
      setChartData(newData);
      setIsPredicting(false);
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

            {/* Chart */}
            <div className="w-full h-[500px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    dataKey="segment" 
                    stroke="#6b7280"
                    style={{ fontSize: '14px', fontWeight: 500 }}
                  />
                  <YAxis 
                    stroke="#6b7280"
                    style={{ fontSize: '14px', fontWeight: 500 }}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      padding: '12px'
                    }}
                    formatter={(value: number, name: string) => {
                      if (name === 'avgSpend') {
                        return [`$${value.toLocaleString()}`, 'Avg Spend ($)'];
                      }
                      return [value.toLocaleString(), 'Customers'];
                    }}
                  />
                  <Legend 
                    wrapperStyle={{ paddingTop: '20px' }}
                    iconType="rect"
                  />
                  <Bar 
                    dataKey="customers" 
                    fill="#4338ca" 
                    name="Customers"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar 
                    dataKey="avgSpend" 
                    fill="#8b5cf6" 
                    name="Avg Spend ($)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-6 border border-purple-200">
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

              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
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

              <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-xl p-6 border border-indigo-200">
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

              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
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
              <div className="mt-8 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-6 border-2 border-green-300 animate-slideUp">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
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
            <div className="mt-8 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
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

      <Footer />
    </div>
  );
};

export default NaiveBayesPage;
