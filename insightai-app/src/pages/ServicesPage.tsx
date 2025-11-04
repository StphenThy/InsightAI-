import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const ServicesPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto p-10 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Our
            <br />
            <span className="text-gradient-primary"> AI-Powered Services</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive machine learning solutions designed specifically for e-commerce businesses
          </p>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 space-y-24">
          
          {/* Service 1: Predictive Demand Forecasting */}
          <div className="bg-white rounded-xl mx-10 p-6 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Left Side - Service Info */}
              <div>
                <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-4 border-2 border-blue-200">
                  <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>

                <div className="mb-3">
                  <span className="inline-flex items-center gap-2 bg-indigo-50 px-3 py-1 rounded-full mb-3">
                    <div className="w-1.5 h-1.5 bg-gradient-primary rounded-full"></div>
                    <span className="text-xs text-purple-700 font-medium">Linear Regression</span>
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  Predictive Demand Forecasting
                </h2>

                <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                  Leverage Linear Regression and Artificial Neural Networks to estimate future sales with exceptional accuracy.
                </p>

                <div className="flex gap-2">
                  <button 
                    onClick={() => navigate('/linear-regression')}
                    className="bg-gradient-primary text-white px-5 py-2.5 rounded-lg font-semibold transition-all flex items-center gap-2 text-sm hover:shadow-lg"
                  >
                    Try Now
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                  <button className="bg-white border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg font-semibold hover:bg-gray-50 transition-all flex items-center gap-2 text-sm">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    View Dataset
                  </button>
                </div>
              </div>

              {/* Right Side - Features List */}
              <div className="space-y-3 flex flex-col justify-center items-start gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Real-time sales prediction</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Seasonal trend analysis</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Promotional impact modeling</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Inventory optimization recommendations</span>
                </div>
              </div>
            </div>
          </div>

          {/* Service 2: Smart Message Filtering */}
          <div className="bg-white rounded-xl mx-10 p-6 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <div className="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center mb-4 border-2 border-purple-200">
                  <svg className="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>

                <div className="mb-3">
                  <span className="inline-flex items-center gap-2 bg-indigo-50 px-3 py-1 rounded-full mb-3">
                    <div className="w-1.5 h-1.5 bg-gradient-primary rounded-full"></div>
                    <span className="text-xs text-purple-700 font-medium">Naive Bayes</span>
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  Smart Message Filtering
                </h2>

                <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                  Automatically classify customer emails and support messages as spam or legitimate to streamline your operations.
                </p>

                <div className="flex gap-2">
                  <button 
                    onClick={() => navigate('/naive-bayes')}
                    className="bg-gradient-primary text-white px-5 py-2.5 rounded-lg font-semibold transition-all flex items-center gap-2 text-sm hover:shadow-lg"
                  >
                    Try Now
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                  <button className="bg-white border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg font-semibold hover:bg-gray-50 transition-all flex items-center gap-2 text-sm">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    View Dataset
                  </button>
                </div>
              </div>

              <div className="space-y-3 flex flex-col justify-center items-start gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Automated spam detection</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Priority inbox sorting</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Customer sentiment analysis</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Multi-language support</span>
                </div>
              </div>
            </div>
          </div>

          {/* Service 3: Customer Segmentation */}
          <div className="bg-white rounded-xl mx-10 p-6 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <div className="w-14 h-14 bg-indigo-50 rounded-xl flex items-center justify-center mb-4 border-2 border-indigo-200">
                  <svg className="w-7 h-7 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>

                <div className="mb-3">
                  <span className="inline-flex items-center gap-2 bg-indigo-50 px-3 py-1 rounded-full mb-3">
                    <div className="w-1.5 h-1.5 bg-gradient-primary rounded-full"></div>
                    <span className="text-xs text-purple-700 font-medium">K-Nearest Neighbors (KNN)</span>
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  Customer Segmentation & Recommendations
                </h2>

                <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                  Group customers by similarity and suggest the most relevant products and promotions to boost engagement.
                </p>

                <div className="flex gap-2">
                  <button 
                    onClick={() => navigate('/knn')}
                    className="bg-gradient-primary text-white px-5 py-2.5 rounded-lg font-semibold transition-all flex items-center gap-2 text-sm hover:shadow-lg"
                  >
                    Try Now
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                  <button className="bg-white border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg font-semibold hover:bg-gray-50 transition-all flex items-center gap-2 text-sm">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    View Dataset
                  </button>
                </div>
              </div>

              <div className="space-y-3 flex flex-col justify-center items-start gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Behavioral clustering</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Personalized product recommendations</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Targeted marketing campaigns</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Customer lifetime value prediction</span>
                </div>
              </div>
            </div>
          </div>

          {/* Service 4: Fraud Detection */}
          <div className="bg-white rounded-xl mx-10 p-6 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <div className="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center mb-4 border-2 border-red-200">
                  <svg className="w-7 h-7 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                </div>

                <div className="mb-3">
                  <span className="inline-flex items-center gap-2 bg-indigo-50 px-3 py-1 rounded-full mb-3">
                    <div className="w-1.5 h-1.5 bg-gradient-primary rounded-full"></div>
                    <span className="text-xs text-purple-700 font-medium">Support Vector Machine (SVM)</span>
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  Fraud Detection
                </h2>

                <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                  Identify suspicious transactions in real-time using transaction patterns and behavioral data analysis.
                </p>

                <div className="flex gap-2">
                  <button 
                    onClick={() => navigate('/svm')}
                    className="bg-gradient-primary text-white px-5 py-2.5 rounded-lg font-semibold transition-all flex items-center gap-2 text-sm hover:shadow-lg"
                  >
                    Try Now
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                  <button className="bg-white border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg font-semibold hover:bg-gray-50 transition-all flex items-center gap-2 text-sm">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    View Dataset
                  </button>
                </div>
              </div>

              <div className="space-y-3 flex flex-col justify-center items-start gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Real-time transaction monitoring</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Anomaly pattern detection</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Risk scoring system</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Automated alert system</span>
                </div>
              </div>
            </div>
          </div>

          {/* Service 5: Credit Decision Support */}
          <div className="bg-white rounded-xl mx-10 p-6 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <div className="w-14 h-14 bg-violet-50 rounded-xl flex items-center justify-center mb-4 border-2 border-violet-200">
                  <svg className="w-7 h-7 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>

                <div className="mb-3">
                  <span className="inline-flex items-center gap-2 bg-indigo-50 px-3 py-1 rounded-full mb-3">
                    <div className="w-1.5 h-1.5 bg-gradient-primary rounded-full"></div>
                    <span className="text-xs text-purple-700 font-medium">Decision Tree</span>
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  Credit Decision Support
                </h2>

                <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                  Evaluate credit applications with interpretable, rule-based models ensuring fairness and transparency.
                </p>

                <div className="flex gap-2">
                  <button 
                    onClick={() => navigate('/decision-tree')}
                    className="bg-gradient-primary text-white px-5 py-2.5 rounded-lg font-semibold transition-all flex items-center gap-2 text-sm hover:shadow-lg"
                  >
                    Try Now
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                  <button className="bg-white border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg font-semibold hover:bg-gray-50 transition-all flex items-center gap-2 text-sm">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    View Dataset
                  </button>
                </div>
              </div>

              <div className="space-y-3 flex flex-col justify-center items-start gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Automated credit scoring</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Transparent decision rules</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Risk assessment reports</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Compliance documentation</span>
                </div>
              </div>
            </div>
          </div>

          {/* Service 6: Demand Forecasting & Churn Prediction */}
          <div className="bg-white rounded-xl mx-10 p-6 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <div className="w-14 h-14 bg-purple-50 rounded-xl flex items-center justify-center mb-4 border-2 border-purple-200">
                  <svg className="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                </div>

                <div className="mb-3">
                  <span className="inline-flex items-center gap-2 bg-indigo-50 px-3 py-1 rounded-full mb-3">
                    <div className="w-1.5 h-1.5 bg-gradient-primary rounded-full"></div>
                    <span className="text-xs text-purple-700 font-medium">Neural Network (ANN)</span>
                  </span>
                </div>

                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  Demand Forecasting & Churn Prediction
                </h2>

                <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                  Advanced multi-variable neural networks for accurate demand forecasting and customer churn risk assessment using deep learning.
                </p>

                <div className="flex gap-2">
                  <button 
                    onClick={() => navigate('/ann')}
                    className="bg-gradient-primary text-white px-5 py-2.5 rounded-lg font-semibold transition-all flex items-center gap-2 text-sm hover:shadow-lg"
                  >
                    Try Now
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                  <button className="bg-white border border-gray-300 text-gray-700 px-5 py-2.5 rounded-lg font-semibold hover:bg-gray-50 transition-all flex items-center gap-2 text-sm">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    View Dataset
                  </button>
                </div>
              </div>

              <div className="space-y-3 flex flex-col justify-center items-start gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Multi-variable demand forecasting</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Customer churn prediction</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Deep neural network architecture</span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-800 text-md font-medium">Real-time risk assessment</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Get started with our AI-powered analytics platform today
          </p>
          <button className="bg-gradient-primary text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all">
            Get Started Free
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage;

