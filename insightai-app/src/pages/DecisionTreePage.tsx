import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Header from '../components/Header';
import Footer from '../components/Footer';

// Sample dataset for credit decision outcomes
const creditData = [
  { month: 'Jan', approved: 245, rejected: 55, pending: 20 },
  { month: 'Feb', approved: 268, rejected: 48, pending: 24 },
  { month: 'Mar', approved: 290, rejected: 42, pending: 18 },
  { month: 'Apr', approved: 312, rejected: 38, pending: 15 },
  { month: 'May', approved: 335, rejected: 35, pending: 20 },
  { month: 'Jun', approved: 358, rejected: 32, pending: 22 },
];

const DecisionTreePage: React.FC = () => {
  const [isPredicting, setIsPredicting] = useState(false);

  const handlePredict = () => {
    setIsPredicting(true);
    // Simulate prediction process
    setTimeout(() => {
      setIsPredicting(false);
    }, 1500);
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
                Credit Decision Analysis - Decision Tree
              </h2>
              <button
                onClick={handlePredict}
                disabled={isPredicting}
                className="bg-gradient-primary text-white px-8 py-3 rounded-lg font-semibold transition-all flex items-center gap-2 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                {isPredicting ? 'Evaluating...' : 'Evaluate Now'}
              </button>
            </div>

            {/* Chart */}
            <div className="w-full h-[500px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={creditData}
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
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      padding: '12px'
                    }}
                    formatter={(value: number, name: string) => {
                      const labels: Record<string, string> = {
                        approved: 'Approved',
                        rejected: 'Rejected',
                        pending: 'Pending Review'
                      };
                      return [value.toLocaleString(), labels[name] || name];
                    }}
                  />
                  <Legend 
                    wrapperStyle={{ paddingTop: '20px' }}
                    iconType="rect"
                    formatter={(value: string) => {
                      const labels: Record<string, string> = {
                        approved: 'Approved',
                        rejected: 'Rejected',
                        pending: 'Pending Review'
                      };
                      return labels[value] || value;
                    }}
                  />
                  <Bar 
                    dataKey="approved" 
                    fill="#10b981" 
                    name="approved"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar 
                    dataKey="rejected" 
                    fill="#ef4444" 
                    name="rejected"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar 
                    dataKey="pending" 
                    fill="#f59e0b" 
                    name="pending"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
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

              <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-6 border border-red-200">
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

              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-6 border border-yellow-200">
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

            {/* Decision Tree Visualization */}
            <div className="mt-8 bg-gradient-to-br from-violet-50 to-purple-50 rounded-xl p-8 border border-violet-200">
              <h3 className="text-lg font-bold text-gray-900 mb-6 text-center">Credit Decision Tree Structure</h3>
              
              <div className="flex flex-col items-center space-y-6">
                {/* Root Node */}
                <div className="bg-white rounded-lg shadow-md p-4 border-2 border-violet-400 max-w-xs w-full text-center">
                  <p className="font-semibold text-gray-900">Credit Score</p>
                  <p className="text-sm text-gray-600">≥ 650?</p>
                </div>

                {/* Level 1 */}
                <div className="flex gap-16 items-start">
                  {/* Left Branch */}
                  <div className="flex flex-col items-center space-y-4">
                    <div className="text-xs font-medium text-gray-500">Yes</div>
                    <div className="bg-white rounded-lg shadow-md p-4 border-2 border-indigo-400 max-w-[200px] w-full text-center">
                      <p className="font-semibold text-gray-900 text-sm">Income</p>
                      <p className="text-xs text-gray-600">≥ $40k?</p>
                    </div>
                    
                    {/* Level 2 - Left */}
                    <div className="flex gap-8">
                      <div className="flex flex-col items-center space-y-2">
                        <div className="text-xs font-medium text-gray-500">Yes</div>
                        <div className="bg-green-100 rounded-lg shadow-md p-3 border-2 border-green-400 w-24 text-center">
                          <p className="font-bold text-green-700 text-sm">Approve</p>
                          <p className="text-xs text-green-600">85%</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-center space-y-2">
                        <div className="text-xs font-medium text-gray-500">No</div>
                        <div className="bg-yellow-100 rounded-lg shadow-md p-3 border-2 border-yellow-400 w-24 text-center">
                          <p className="font-bold text-yellow-700 text-sm">Review</p>
                          <p className="text-xs text-yellow-600">8%</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Branch */}
                  <div className="flex flex-col items-center space-y-4">
                    <div className="text-xs font-medium text-gray-500">No</div>
                    <div className="bg-white rounded-lg shadow-md p-4 border-2 border-red-400 max-w-[200px] w-full text-center">
                      <p className="font-semibold text-gray-900 text-sm">Debt Ratio</p>
                      <p className="text-xs text-gray-600">≤ 40%?</p>
                    </div>
                    
                    {/* Level 2 - Right */}
                    <div className="flex gap-8">
                      <div className="flex flex-col items-center space-y-2">
                        <div className="text-xs font-medium text-gray-500">Yes</div>
                        <div className="bg-yellow-100 rounded-lg shadow-md p-3 border-2 border-yellow-400 w-24 text-center">
                          <p className="font-bold text-yellow-700 text-sm">Review</p>
                          <p className="text-xs text-yellow-600">5%</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-center space-y-2">
                        <div className="text-xs font-medium text-gray-500">No</div>
                        <div className="bg-red-100 rounded-lg shadow-md p-3 border-2 border-red-400 w-24 text-center">
                          <p className="font-bold text-red-700 text-sm">Reject</p>
                          <p className="text-xs text-red-600">2%</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Model Info */}
            <div className="mt-8 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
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

      <Footer />
    </div>
  );
};

export default DecisionTreePage;
