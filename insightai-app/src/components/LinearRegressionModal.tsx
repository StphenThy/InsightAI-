import React from 'react';

interface LinearRegressionModalProps {
  isOpen: boolean;
  inputValues: {
    visitorCount: string;
    promotionLevel: string;
    avgProductPrice: string;
    advertisingSpend: string;
  };
  onInputChange: (field: string, value: string) => void;
  onConfirm: () => void;
  onCancel: () => void;
}

const LinearRegressionModal: React.FC<LinearRegressionModalProps> = ({
  isOpen,
  inputValues,
  onInputChange,
  onConfirm,
  onCancel,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fadeIn">
      {/* Backdrop with blur */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fadeIn"
        onClick={onCancel}
      ></div>
      
      {/* Modal Card */}
      <div className="relative bg-white rounded-2xl p-8 max-w-3xl w-full shadow-2xl max-h-[90vh] overflow-y-auto animate-slideUp">
        {/* Close button */}
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Enter Sales Factors for Prediction</h3>
          <p className="text-gray-600 text-sm">Input key business metrics to forecast future sales</p>
        </div>

        {/* Input Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="animate-slideUp" style={{ animationDelay: '0.1s' }}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Visitor Count
            </label>
            <input
              type="number"
              placeholder="e.g., 5000"
              value={inputValues.visitorCount}
              onChange={(e) => onInputChange('visitorCount', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            />
            <p className="text-xs text-gray-500 mt-1">Number of visitors to your store/site</p>
          </div>
          
          <div className="animate-slideUp" style={{ animationDelay: '0.15s' }}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Promotion Level / Discount (%)
            </label>
            <input
              type="number"
              placeholder="e.g., 15"
              value={inputValues.promotionLevel}
              onChange={(e) => onInputChange('promotionLevel', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            />
            <p className="text-xs text-gray-500 mt-1">Percentage discount offered</p>
          </div>
          
          <div className="animate-slideUp" style={{ animationDelay: '0.2s' }}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Average Product Price ($)
            </label>
            <input
              type="number"
              placeholder="e.g., 75"
              value={inputValues.avgProductPrice}
              onChange={(e) => onInputChange('avgProductPrice', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            />
            <p className="text-xs text-gray-500 mt-1">Average price of products sold</p>
          </div>
          
          <div className="animate-slideUp" style={{ animationDelay: '0.25s' }}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Advertising Spend ($)
            </label>
            <input
              type="number"
              placeholder="e.g., 10000"
              value={inputValues.advertisingSpend}
              onChange={(e) => onInputChange('advertisingSpend', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            />
            <p className="text-xs text-gray-500 mt-1">Total advertising budget spent</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 justify-end mt-8 animate-slideUp" style={{ animationDelay: '0.4s' }}>
          <button
            onClick={onCancel}
            className="px-8 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="bg-gradient-primary text-white px-8 py-3 rounded-lg font-semibold transition-all hover:shadow-lg flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Confirm & Predict
          </button>
        </div>
      </div>
    </div>
  );
};

export default LinearRegressionModal;
