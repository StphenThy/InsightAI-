import React from 'react';

interface TrainingPanelProps {
  isTraining: boolean;
  currentEpoch: number;
  totalEpochs: number;
  currentLoss: number | null;
  onStartTraining: () => void;
  modelName: string;
  datasetSize?: number;
  accuracy?: number | null;
  modelTrained?: boolean;
}

const TrainingPanel: React.FC<TrainingPanelProps> = ({
  isTraining,
  currentEpoch,
  totalEpochs,
  currentLoss,
  onStartTraining,
  modelName,
  datasetSize,
  accuracy = null,
  modelTrained = false,
}) => {
  const progress = totalEpochs > 0 ? (currentEpoch / totalEpochs) * 100 : 0;

  return (
    <div className="bg-linear-to-br from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border border-blue-200">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            {modelName} Model Training
          </h3>
          {datasetSize && (
            <p className="text-sm text-gray-600 mt-1">
              Dataset: {datasetSize} samples
            </p>
          )}
        </div>
        <button
          onClick={onStartTraining}
          disabled={isTraining}
          className={`px-6 py-2 rounded-lg font-medium transition-all ${
            isTraining
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg'
          }`}
        >
          {isTraining ? 'Training...' : 'Train Model'}
        </button>
      </div>

      {isTraining && (
        <div className="space-y-3">
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-linear-to-r from-blue-500 to-indigo-600 h-3 transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Training Stats */}
          <div className="flex justify-between text-sm">
            <span className="text-gray-700">
              Epoch: <span className="font-semibold">{currentEpoch}/{totalEpochs}</span>
            </span>
            {currentLoss !== null && (
              <span className="text-gray-700">
                Loss: <span className="font-semibold">{currentLoss.toFixed(4)}</span>
              </span>
            )}
          </div>

          {/* Training Animation */}
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
            <span>Training in progress...</span>
          </div>
        </div>
      )}

      {!isTraining && modelTrained && currentEpoch > 0 && (
        <div className="mt-3 p-4 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center gap-2 text-green-700 mb-2">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span className="font-medium">Model trained successfully!</span>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            {currentLoss !== null && (
              <div className="bg-white rounded p-2">
                <span className="text-gray-600">Final Loss:</span>
                <span className="font-semibold text-gray-900 ml-2">{currentLoss.toFixed(4)}</span>
              </div>
            )}
            {accuracy !== null && (
              <div className="bg-white rounded p-2">
                <span className="text-gray-600">Accuracy:</span>
                <span className="font-semibold text-green-600 ml-2">{accuracy.toFixed(2)}%</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TrainingPanel;
