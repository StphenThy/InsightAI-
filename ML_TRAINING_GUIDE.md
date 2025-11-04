# ML Model Training Guide

## 🎉 Real Machine Learning with TensorFlow.js

Your InsightAI application now uses **real machine learning models** trained directly in the browser using TensorFlow.js!

## 🚀 How to Use

### For Each Model Page:

1. **Navigate to any model page** (Linear Regression, Naive Bayes, KNN, Decision Tree, or SVM)

2. **Click "Train Model"** button in the Training Panel
   - Watch the progress bar fill up
   - See the current epoch count
   - Monitor the loss value (for neural network models)
   - Wait for the "Model trained successfully!" message

3. **Make Predictions**
   - After training completes, the "Predict Now" or equivalent button becomes active
   - Enter your input values
   - Get predictions from the actual trained model!

## 📊 Models & Algorithms

### 1. **Linear Regression** (TensorFlow.js Neural Network)
- **Training Data**: 10 samples of sales data
- **Features**: Visitor count, promotion level, avg price, ad spend
- **Target**: Sales amount
- **Epochs**: 100
- **Real ML**: Yes - Uses neural network with backpropagation

### 2. **Naive Bayes** (Classical Algorithm)
- **Training Data**: 12 customer samples
- **Features**: Avg spend, purchases/month, days since last purchase
- **Target**: Customer segment (High Value, Regular, Occasional, New)
- **Training Steps**: 10 (simulated for UX)
- **Real ML**: Yes - Uses probabilistic classification

### 3. **K-Nearest Neighbors** (Classical Algorithm)
- **Training Data**: 10 customer samples
- **Features**: Age, annual spend
- **Target**: Customer segment (Budget, Standard, Premium)
- **Training Steps**: 10 (simulated for UX)
- **Real ML**: Yes - Uses distance-based classification

### 4. **Decision Tree** (Classical Algorithm)
- **Training Data**: 8 credit application samples
- **Features**: Credit score, income, debt ratio, employment years
- **Target**: Decision (Approved, Rejected, Pending Review)
- **Training Steps**: 10 (simulated for UX)
- **Real ML**: Yes - Uses rule-based classification

### 5. **Support Vector Machine** (TensorFlow.js Neural Network)
- **Training Data**: 10 transaction samples
- **Features**: Amount, hour of day, is international, is high risk
- **Target**: Fraud probability (0 = legitimate, 1 = fraudulent)
- **Epochs**: 50
- **Real ML**: Yes - Uses neural network for binary classification

## 🔧 Technical Details

### Technologies Used:
- **TensorFlow.js**: Browser-based machine learning library
- **React**: Frontend framework
- **TypeScript**: Type-safe development
- **Recharts**: Data visualization

### Model Storage:
- Models are stored in browser memory during the session
- Models are disposed when you navigate away from a page
- Training data is embedded in the application

### Performance:
- Training happens entirely in the browser (no server needed!)
- Training time: ~1-10 seconds depending on model complexity
- Predictions are instant after training

## 📝 Notes

- You must train a model before making predictions
- Each page has its own independent model
- Models reset when you refresh the page
- Training progress is shown in real-time

## 🎯 Next Steps

Consider adding:
- Model persistence (save/load trained models)
- Custom dataset upload
- Model comparison features
- Advanced metrics and evaluation
- Export predictions to CSV

---

Built with ❤️ using TensorFlow.js and React
