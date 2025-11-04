import React from 'react';

interface DatasetViewerProps {
  isOpen: boolean;
  onClose: () => void;
  data: {
    features: number[][];
    labels: (string | number)[];
  };
  featureNames: string[];
  targetName: string;
  modelName: string;
}

const DatasetViewer: React.FC<DatasetViewerProps> = ({
  isOpen,
  onClose,
  data,
  featureNames,
  targetName,
  modelName,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-900/30 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-linear-to-r from-indigo-600 to-purple-600 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white">{modelName} - Training Dataset</h2>
            <p className="text-indigo-100 text-sm mt-1">
              {data.features.length} samples × {featureNames.length} features
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 rounded-lg p-2 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Data Table */}
        <div className="overflow-auto max-h-[calc(90vh-140px)] p-6">
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse border border-gray-200">
              <thead className="bg-gray-50 sticky top-0">
                <tr>
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    #
                  </th>
                  {featureNames.map((name, idx) => (
                    <th
                      key={idx}
                      className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-gray-700"
                    >
                      {name}
                    </th>
                  ))}
                  <th className="border border-gray-300 px-4 py-3 text-left text-sm font-semibold text-indigo-700 bg-indigo-50">
                    {targetName}
                  </th>
                </tr>
              </thead>
              <tbody>
                {data.features.map((row, rowIdx) => (
                  <tr key={rowIdx} className="hover:bg-gray-50 transition-colors">
                    <td className="border border-gray-300 px-4 py-3 text-sm text-gray-600 font-medium">
                      {rowIdx + 1}
                    </td>
                    {row.map((value, colIdx) => (
                      <td
                        key={colIdx}
                        className="border border-gray-300 px-4 py-3 text-sm text-gray-900"
                      >
                        {typeof value === 'number' ? value.toLocaleString() : value}
                      </td>
                    ))}
                    <td className="border border-gray-300 px-4 py-3 text-sm font-medium text-indigo-700 bg-indigo-50">
                      {data.labels[rowIdx]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-4 bg-gray-50 flex justify-between items-center">
          <div className="text-sm text-gray-600">
            <span className="font-medium">{data.features.length}</span> training samples
          </div>
          <button
            onClick={onClose}
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default DatasetViewer;
