import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import bangoyImg from '../assets/images/profile/bangoy.jpeg';
import bucioImg from '../assets/images/profile/bucio.jpeg';
import nailesImg from '../assets/images/profile/nailes.jpeg';
import tohoyImg from '../assets/images/profile/tohoy.jpeg';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="py-16 bg-white animate-fadeIn">
        <div className="max-w-7xl mx-auto p-10 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 animate-slideUp">
            About
            <br />
            <span className="text-gradient-primary">InsightAI Solutions</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto animate-slideUp" style={{animationDelay: '0.2s'}}>
            Empowering e-commerce businesses with intelligent, accessible, and transparent ML solutions
          </p>
        </div>
      </section>

      {/* Mission and Vision Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Our Mission Card */}
            <div className="bg-white rounded-2xl p-10 shadow-sm animate-slideUp" style={{animationDelay: '0.3s'}}>
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-700 rounded-2xl flex items-center justify-center mb-6 animate-scaleIn" style={{animationDelay: '0.5s'}}>
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>

              {/* Title */}
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Our Mission
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed text-lg">
                To empower e-commerce teams with intelligent insights that turn raw data into measurable business outcomes. 
                We make data-driven decision-making accessible for every retail business.
              </p>
            </div>

            {/* Our Vision Card */}
            <div className="bg-white rounded-2xl p-10 shadow-sm animate-slideUp" style={{animationDelay: '0.4s'}}>
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center mb-6 animate-scaleIn" style={{animationDelay: '0.6s'}}>
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>

              {/* Title */}
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Our Vision
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed text-lg">
                To make data-driven decision-making accessible, transparent, and effective for every retail business, 
                regardless of size or technical expertise.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 animate-slideUp" style={{animationDelay: '0.5s'}}>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Value 1: Data-Driven Excellence */}
            <div className="bg-white rounded-2xl p-8 shadow-sm animate-slideUp hover:shadow-lg transition-shadow duration-300" style={{animationDelay: '0.6s'}}>
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 border-2 border-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0 animate-scaleIn" style={{animationDelay: '0.8s'}}>
                  <svg className="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Data-Driven Excellence
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    We believe in the power of data to transform businesses and drive intelligent decision-making.
                  </p>
                </div>
              </div>
            </div>

            {/* Value 2: Customer Success */}
            <div className="bg-white rounded-2xl p-8 shadow-sm animate-slideUp hover:shadow-lg transition-shadow duration-300" style={{animationDelay: '0.7s'}}>
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 border-2 border-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0 animate-scaleIn" style={{animationDelay: '0.9s'}}>
                  <svg className="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Customer Success
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Your success is our success. We're committed to delivering measurable business outcomes.
                  </p>
                </div>
              </div>
            </div>

            {/* Value 3: Transparency */}
            <div className="bg-white rounded-2xl p-8 shadow-sm animate-slideUp hover:shadow-lg transition-shadow duration-300" style={{animationDelay: '0.8s'}}>
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 border-2 border-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0 animate-scaleIn" style={{animationDelay: '1s'}}>
                  <svg className="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Transparency
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    We build interpretable AI models that you can trust and understand.
                  </p>
                </div>
              </div>
            </div>

            {/* Value 4: Innovation */}
            <div className="bg-white rounded-2xl p-8 shadow-sm animate-slideUp hover:shadow-lg transition-shadow duration-300" style={{animationDelay: '0.9s'}}>
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 border-2 border-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0 animate-scaleIn" style={{animationDelay: '1.1s'}}>
                  <svg className="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    Innovation
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Continuously evolving our ML algorithms to stay ahead of market demands.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Goals Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Operational Goals
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              What we strive to achieve for our clients
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl p-10 shadow-sm border border-gray-200">
              <div className="space-y-6">
                {/* Goal 1 */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed pt-1">
                    Improve sales forecasting accuracy and optimize inventory planning
                  </p>
                </div>

                {/* Goal 2 */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed pt-1">
                    Detect and prevent fraudulent activities to reduce financial loss
                  </p>
                </div>

                {/* Goal 3 */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed pt-1">
                    Increase customer retention through personalized marketing
                  </p>
                </div>

                {/* Goal 4 */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  <p className="text-gray-700 text-lg leading-relaxed pt-1">
                    Deliver real-time analytics dashboards for business performance insights
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Expert data scientists and ML engineers driving innovation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 team-grid">
            {/* Team Member 1: Francis Franklin Bangoy */}
            <div className="team-card group">
              <div className="team-card-inner">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full border-4 border-purple-600 overflow-hidden bg-gray-100 transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <img 
                    src={bangoyImg} 
                    alt="Francis Franklin Bangoy" 
                    className="w-full h-full object-cover scale-125 transition-transform duration-500 group-hover:scale-150"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 transition-all duration-300 group-hover:text-purple-600">
                  Francis Franklin Bangoy
                </h3>
                <p className="text-gray-600 transition-all duration-300 group-hover:text-gray-900">
                  Chief Data Scientist
                </p>
              </div>
            </div>

            {/* Team Member 2: Aldwin James Bucio */}
            <div className="team-card group">
              <div className="team-card-inner">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full border-4 border-purple-600 overflow-hidden bg-gray-100 transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <img 
                    src={bucioImg} 
                    alt="Aldwin James Bucio" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-150"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 transition-all duration-300 group-hover:text-purple-600">
                  Aldwin James Bucio
                </h3>
                <p className="text-gray-600 transition-all duration-300 group-hover:text-gray-900">
                  ML Engineering Lead
                </p>
              </div>
            </div>

            {/* Team Member 3: Stephen Craine Nailes */}
            <div className="team-card group">
              <div className="team-card-inner">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full border-4 border-purple-600 overflow-hidden bg-gray-100 transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <img 
                    src={nailesImg} 
                    alt="Stephen Craine Nailes" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-150"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 transition-all duration-300 group-hover:text-purple-600">
                  Stephen Craine Nailes
                </h3>
                <p className="text-gray-600 transition-all duration-300 group-hover:text-gray-900">
                  Analytics Director
                </p>
              </div>
            </div>

            {/* Team Member 4: Stephen Tohoy */}
            <div className="team-card group">
              <div className="team-card-inner">
                <div className="w-32 h-32 mx-auto mb-6 rounded-full border-4 border-purple-600 overflow-hidden bg-gray-100 transform transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
                  <img 
                    src={tohoyImg} 
                    alt="Stephen Tohoy" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-150"
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 transition-all duration-300 group-hover:text-purple-600">
                  Stephen Tohoy
                </h3>
                <p className="text-gray-600 transition-all duration-300 group-hover:text-gray-900">
                  AI Solutions Architect
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutPage;
