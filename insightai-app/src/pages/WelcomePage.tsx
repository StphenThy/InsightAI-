import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';

const WelcomePage: React.FC = () => {
  const navigate = useNavigate();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Animated stats configuration
  const stats = [
    { label: "Forecast Accuracy", value: 98, suffix: "%" },
    { label: "Transactions Analyzed", value: 50, suffix: "M+" },
    { label: "Real-time Monitoring", value: 24, suffix: "/7" }
  ];

  const [counts, setCounts] = useState(stats.map(() => 0));
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Particle animation canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    class Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 3 + 1;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        const colors = ['rgba(99, 102, 241, 0.5)', 'rgba(139, 92, 246, 0.5)', 'rgba(236, 72, 153, 0.5)'];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const particles: Particle[] = [];
    for (let i = 0; i < 100; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      // Draw connections
      particles.forEach((a, i) => {
        particles.slice(i + 1).forEach(b => {
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.strokeStyle = `rgba(139, 92, 246, ${0.2 * (1 - distance / 150)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        });
      });

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Mouse tracking for interactive background
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepDuration = duration / steps;

    stats.forEach((stat, index) => {
      let currentStep = 0;
      const increment = stat.value / steps;

      const timer = setInterval(() => {
        currentStep++;
        setCounts(prev => {
          const newCounts = [...prev];
          newCounts[index] = Math.min(currentStep * increment, stat.value);
          return newCounts;
        });

        if (currentStep >= steps) {
          clearInterval(timer);
        }
      }, stepDuration);
    });
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Animated Gradient Background */}
        <div 
          className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 transition-all duration-1000"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(139, 92, 246, 0.15) 0%, transparent 50%),
                         linear-gradient(135deg, #f0f9ff 0%, #fae8ff 50%, #fce7f3 100%)`
          }}
        />

        {/* Particle Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 pointer-events-none"
        />
        
        {/* Interactive Animated Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Blob 1 - Purple */}
          <div 
            className="absolute w-[600px] h-[600px] bg-gradient-to-br from-purple-400/30 to-indigo-500/30 rounded-full blur-3xl animate-blob"
            style={{
              top: `${20 + mousePosition.y * 0.15}%`,
              left: `${10 + mousePosition.x * 0.15}%`,
              animation: 'blob 8s infinite'
            }}
          />
          {/* Blob 2 - Blue */}
          <div 
            className="absolute w-[500px] h-[500px] bg-gradient-to-br from-blue-400/30 to-cyan-500/30 rounded-full blur-3xl animate-blob animation-delay-2000"
            style={{
              top: `${40 - mousePosition.y * 0.1}%`,
              right: `${15 + mousePosition.x * 0.1}%`,
              animation: 'blob 9s infinite 2s'
            }}
          />
          {/* Blob 3 - Pink */}
          <div 
            className="absolute w-[550px] h-[550px] bg-gradient-to-br from-pink-400/30 to-rose-500/30 rounded-full blur-3xl animate-blob animation-delay-4000"
            style={{
              bottom: `${15 + mousePosition.y * 0.08}%`,
              left: `${35 - mousePosition.x * 0.08}%`,
              animation: 'blob 10s infinite 4s'
            }}
          />
          {/* Blob 4 - Violet */}
          <div 
            className="absolute w-[450px] h-[450px] bg-gradient-to-br from-violet-400/30 to-purple-500/30 rounded-full blur-3xl animate-blob"
            style={{
              bottom: `${30 - mousePosition.y * 0.12}%`,
              right: `${25 + mousePosition.x * 0.12}%`,
              animation: 'blob 11s infinite 1s'
            }}
          />
        </div>

        {/* Hero Content */}
        <div 
          className="relative z-10 max-w-6xl mx-auto p-10 text-center transition-transform duration-200"
          style={{
            transform: `translate(${(mousePosition.x - 50) * 0.02}px, ${(mousePosition.y - 50) * 0.02}px)`
          }}
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-5 py-2.5 rounded-full shadow-sm mb-8">
            <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="text-gray-700 font-medium">AI-Powered Analytics Platform</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Transform Data Into
            <br />
            <span className="text-gradient-primary">Intelligent Decisions</span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-3xl mx-auto leading-relaxed">
            Empower your e-commerce business with machine learning-driven insights. 
            Predict demand, prevent fraud, and personalize customer experiences.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <button 
              onClick={() => navigate('/dashboard')}
              className="bg-gradient-primary text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
            >
              Get Started Free
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            <button className="bg-white hover:bg-gray-50 text-gray-700 px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              View Demo
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="bg-white/70 backdrop-blur-md rounded-2xl p-8 hover:bg-white/90 transition-all hover:scale-110 hover:shadow-2xl border border-purple-200/50 animate-float"
                style={{
                  animationDelay: `${index * 0.2}s`
                }}
              >
                <div className="text-5xl font-bold text-gradient-primary mb-2">
                  {Math.round(counts[index])}{stat.suffix}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-indigo-50 px-4 py-2 rounded-full mb-6">
              <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <span className="text-purple-600 font-medium">Our Services</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              Powerful ML Solutions for
              <br />
              <span className="text-gradient-primary">Modern Retail</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Transform your e-commerce operations with our suite of AI-powered analytics services
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Predictive Demand Forecasting */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Predictive Demand Forecasting</h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                Estimate future sales with precision using Linear Regression and Artificial Neural Networks 
                based on visitor counts, promotions, and pricing.
              </p>
              <div className="inline-flex items-center gap-2 bg-indigo-50 px-3 py-1.5 rounded-full">
                <div className="w-2 h-2 bg-gradient-primary rounded-full"></div>
                <span className="text-xs text-purple-700 font-medium">Linear Regression</span>
              </div>
            </div>

            {/* Smart Message Filtering */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Smart Message Filtering</h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                Automatically classify customer emails and support messages as spam or legitimate 
                to streamline your operations.
              </p>
              <div className="inline-flex items-center gap-2 bg-indigo-50 px-3 py-1.5 rounded-full">
                <div className="w-2 h-2 bg-gradient-primary rounded-full"></div>
                <span className="text-xs text-purple-700 font-medium">Naive Bayes</span>
              </div>
            </div>

            {/* Customer Segmentation */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Customer Segmentation & Recommendations</h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                Group customers by similarity and suggest the most relevant products and promotions 
                to boost engagement.
              </p>
              <div className="inline-flex items-center gap-2 bg-indigo-50 px-3 py-1.5 rounded-full">
                <div className="w-2 h-2 bg-gradient-primary rounded-full"></div>
                <span className="text-xs text-purple-700 font-medium">K-Nearest Neighbors (KNN)</span>
              </div>
            </div>

            {/* Fraud Detection */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Fraud Detection</h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                Identify suspicious transactions in real-time using transaction patterns and 
                behavioral data analysis.
              </p>
              <div className="inline-flex items-center gap-2 bg-indigo-50 px-3 py-1.5 rounded-full">
                <div className="w-2 h-2 bg-gradient-primary rounded-full"></div>
                <span className="text-xs text-purple-700 font-medium">Support Vector Machine (SVM)</span>
              </div>
            </div>

            {/* Credit Decision Support */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-violet-50 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Credit Decision Support</h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                Evaluate credit applications with interpretable, rule-based models ensuring fairness 
                and transparency.
              </p>
              <div className="inline-flex items-center gap-2 bg-indigo-50 px-3 py-1.5 rounded-full">
                <div className="w-2 h-2 bg-gradient-primary rounded-full"></div>
                <span className="text-xs text-purple-700 font-medium">Decision Tree</span>
              </div>
            </div>

            {/* Advanced Demand Forecasting & Churn Prediction */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Demand Forecasting & Churn Prediction</h3>
              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                Advanced multi-variable neural networks for accurate demand forecasting and customer 
                churn risk assessment.
              </p>
              <div className="inline-flex items-center gap-2 bg-indigo-50 px-3 py-1.5 rounded-full">
                <div className="w-2 h-2 bg-gradient-primary rounded-full"></div>
                <span className="text-xs text-purple-700 font-medium">Neural Network (ANN)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get started in minutes with our streamlined onboarding process
            </p>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Step 1: Connect Your Data */}
              <div className="relative">
              <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
                {/* Step Number Badge */}
                <div className="absolute -top-4 left-8">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-lg">1</span>
                  </div>
                </div>

                {/* Icon */}
                <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6 mt-4">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                  </svg>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                  Connect Your Data
                </h3>
                <p className="text-gray-600 text-sm text-center leading-relaxed">
                  Seamlessly integrate your e-commerce platform and existing data sources with our secure API.
                </p>
              </div>
            </div>

            {/* Step 2: AI Processing */}
              <div className="relative">
              <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
                {/* Step Number Badge */}
                <div className="absolute -top-4 left-8">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-lg">2</span>
                  </div>
                </div>

                {/* Icon */}
                <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6 mt-4">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                  AI Processing
                </h3>
                <p className="text-gray-600 text-sm text-center leading-relaxed">
                  Our machine learning algorithms analyze patterns, behaviors, and trends in real-time.
                </p>
              </div>
            </div>

            {/* Step 3: Generate Insights */}
              <div className="relative">
              <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
                {/* Step Number Badge */}
                <div className="absolute -top-4 left-8">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-lg">3</span>
                  </div>
                </div>

                {/* Icon */}
                <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6 mt-4">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                  Generate Insights
                </h3>
                <p className="text-gray-600 text-sm text-center leading-relaxed">
                  Receive actionable insights through intuitive dashboards and automated reports.
                </p>
              </div>
            </div>

            {/* Step 4: Optimize & Scale */}
              <div className="relative">
              <div className="bg-white rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow">
                {/* Step Number Badge */}
                <div className="absolute -top-4 left-8">
                  <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-lg">4</span>
                  </div>
                </div>

                {/* Icon */}
                <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6 mt-4">
                  <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 text-center">
                  Optimize & Scale
                </h3>
                <p className="text-gray-600 text-sm text-center leading-relaxed">
                  Implement recommendations and watch your business metrics improve continuously.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-block bg-white px-4 py-2 rounded-full shadow-sm mb-6">
                <span className="text-gray-700 font-medium">Platform Features</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                Everything You Need to
                <br />
                <span className="text-gradient-primary">Succeed Online</span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our comprehensive platform combines cutting-edge machine learning with intuitive 
                interfaces, giving you the tools to make data-driven decisions with confidence.
              </p>
              
              <div className="bg-indigo-50 rounded-2xl p-6 flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-primary rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-gray-900 mb-1">Trusted by 500+ Businesses</div>
                  <div className="text-gray-600 text-sm">Join leading retailers already transforming their operations</div>
                </div>
              </div>
            </div>

            {/* Right Content - Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                'Real-time analytics dashboards',
                'Automated fraud detection',
                'Customer behavior prediction',
                'Inventory optimization',
                'Revenue forecasting',
                'Personalized recommendations',
                'Transparent AI models',
                'Enterprise-grade security',
                'API integrations',
                '24/7 monitoring',
                'Scalable infrastructure',
                'Expert support team'
              ].map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-gradient-primary rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-gray-700 font-medium text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default WelcomePage;