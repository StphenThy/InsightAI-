import React from 'react';

interface NaiveBayesModalProps {
  isOpen: boolean;
  inputValues: {
    avgSpend: string;
    purchasesPerMonth: string;
    daysSinceLastPurchase: string;
  };
  onInputChange: (field: string, value: string) => void;
  onConfirm: () => void;
  onCancel: () => void;
}

const NaiveBayesModal: React.FC<NaiveBayesModalProps> = ({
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
      <div className="relative bg-white rounded-2xl p-8 max-w-4xl w-full shadow-2xl max-h-[90vh] overflow-y-auto animate-slideUp">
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
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Enter Customer Behavior Data</h3>
          <p className="text-gray-600 text-sm">Input customer metrics to predict their segment classification</p>
        </div>

        {/* Input Grid */}
        <div className="space-y-5">
          <div className="animate-slideUp" style={{ animationDelay: '0.1s' }}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Average Spend ($)
            </label>
            <input
              type="number"
              placeholder="e.g., 2500"
              value={inputValues.avgSpend}
              onChange={(e) => onInputChange('avgSpend', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            />
            <p className="text-xs text-gray-500 mt-1">How much does the customer spend on average?</p>
          </div>

          <div className="animate-slideUp" style={{ animationDelay: '0.15s' }}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Number of Purchases per Month
            </label>
            <input
              type="number"
              placeholder="e.g., 5"
              value={inputValues.purchasesPerMonth}
              onChange={(e) => onInputChange('purchasesPerMonth', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            />
            <p className="text-xs text-gray-500 mt-1">How frequently does the customer make purchases?</p>
          </div>

          <div className="animate-slideUp" style={{ animationDelay: '0.2s' }}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Days Since Last Purchase
            </label>
            <input
              type="number"
              placeholder="e.g., 10"
              value={inputValues.daysSinceLastPurchase}
              onChange={(e) => onInputChange('daysSinceLastPurchase', e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            />
            <p className="text-xs text-gray-500 mt-1">How recently did the customer make a purchase?</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 justify-end mt-8 animate-slideUp" style={{ animationDelay: '0.3s' }}>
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

export default NaiveBayesModal;
