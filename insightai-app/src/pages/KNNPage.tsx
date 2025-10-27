import React, { useState } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import Header from '../components/Header';
import Footer from '../components/Footer';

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

const COLORS = {
  Budget: '#10b981',
  Standard: '#3b82f6',
  Premium: '#f59e0b',
};

const KNNPage: React.FC = () => {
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
                Customer Segmentation - K-Nearest Neighbors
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
                <ScatterChart
                  margin={{ top: 20, right: 30, left: 20, bottom: 20 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis 
                    type="number"
                    dataKey="age"
                    name="Customer Age"
                    stroke="#6b7280"
                    style={{ fontSize: '14px', fontWeight: 500 }}
                    domain={[20, 65]}
                    label={{ value: 'Customer Age', position: 'insideBottom', offset: -10, style: { fontSize: '14px', fill: '#6b7280' } }}
                  />
                  <YAxis 
                    type="number"
                    dataKey="spend"
                    name="Annual Spend ($)"
                    stroke="#6b7280"
                    style={{ fontSize: '14px', fontWeight: 500 }}
                    tickFormatter={(value) => `${value / 1000}k`}
                    label={{ value: 'Annual Spend ($)', angle: -90, position: 'insideLeft', style: { fontSize: '14px', fill: '#6b7280' } }}
                  />
                  <Tooltip 
                    cursor={{ strokeDasharray: '3 3' }}
                    contentStyle={{
                      backgroundColor: 'white',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      padding: '12px'
                    }}
                    formatter={(value: number, name: string) => {
                      if (name === 'Annual Spend ($)') {
                        return [`$${value.toLocaleString()}`, name];
                      }
                      return [value, name];
                    }}
                    labelFormatter={(value) => `Segment: ${value}`}
                  />
                  <Scatter 
                    name="Budget"
                    data={customerData.filter(d => d.segment === 'Budget')}
                    fill={COLORS.Budget}
                  >
                    {customerData.filter(d => d.segment === 'Budget').map((entry, index) => (
                      <Cell key={`cell-budget-${index}`} fill={COLORS.Budget} />
                    ))}
                  </Scatter>
                  <Scatter 
                    name="Standard"
                    data={customerData.filter(d => d.segment === 'Standard')}
                    fill={COLORS.Standard}
                  >
                    {customerData.filter(d => d.segment === 'Standard').map((entry, index) => (
                      <Cell key={`cell-standard-${index}`} fill={COLORS.Standard} />
                    ))}
                  </Scatter>
                  <Scatter 
                    name="Premium"
                    data={customerData.filter(d => d.segment === 'Premium')}
                    fill={COLORS.Premium}
                  >
                    {customerData.filter(d => d.segment === 'Premium').map((entry, index) => (
                      <Cell key={`cell-premium-${index}`} fill={COLORS.Premium} />
                    ))}
                  </Scatter>
                </ScatterChart>
              </ResponsiveContainer>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-6 border border-green-200">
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

              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border border-blue-200">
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

              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-xl p-6 border border-yellow-200">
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
            <div className="mt-8 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-200">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center flex-shrink-0">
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

      <Footer />
    </div>
  );
};

export default KNNPage;
