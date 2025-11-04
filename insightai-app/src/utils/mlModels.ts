import * as tf from '@tensorflow/tfjs';

// Linear Regression Model
export class LinearRegressionModel {
  private model: tf.Sequential | null = null;
  private isTraining = false;
  private featureMin: number[] = [];
  private featureMax: number[] = [];
  private targetMin: number = 0;
  private targetMax: number = 0;

  private normalizeFeatures(data: number[][]): number[][] {
    const numFeatures = data[0].length;
    this.featureMin = new Array(numFeatures).fill(Infinity);
    this.featureMax = new Array(numFeatures).fill(-Infinity);
    
    // Find min and max for each feature
    for (const row of data) {
      for (let i = 0; i < numFeatures; i++) {
        this.featureMin[i] = Math.min(this.featureMin[i], row[i]);
        this.featureMax[i] = Math.max(this.featureMax[i], row[i]);
      }
    }
    
    // Normalize to 0-1 range
    return data.map(row => 
      row.map((val, i) => 
        this.featureMax[i] === this.featureMin[i] 
          ? 0 
          : (val - this.featureMin[i]) / (this.featureMax[i] - this.featureMin[i])
      )
    );
  }

  private normalizeTargets(data: number[]): number[] {
    this.targetMin = Math.min(...data);
    this.targetMax = Math.max(...data);
    const range = this.targetMax - this.targetMin;
    return data.map(val => range === 0 ? 0 : (val - this.targetMin) / range);
  }

  private denormalizeOutput(normalized: number): number {
    return normalized * (this.targetMax - this.targetMin) + this.targetMin;
  }

  async train(
    xData: number[][],
    yData: number[],
    epochs: number = 300, // Increased from 200 to 300
    onEpochEnd?: (epoch: number, loss: number) => void
  ): Promise<{ finalLoss: number; accuracy: number }> {
    this.isTraining = true;

    // Normalize features to 0-1 range
    const xNormalized = this.normalizeFeatures(xData);
    const yNormalized = this.normalizeTargets(yData);
    
    // Convert data to tensors
    const xs = tf.tensor2d(xNormalized);
    const ys = tf.tensor2d(yNormalized, [yNormalized.length, 1]);

    // Create deeper neural network for complex patterns
    this.model = tf.sequential();
    this.model.add(tf.layers.dense({ 
      units: 32, 
      activation: 'relu', 
      inputShape: [xData[0].length],
      kernelRegularizer: tf.regularizers.l2({ l2: 0.001 })
    }));
    this.model.add(tf.layers.dropout({ rate: 0.2 }));
    this.model.add(tf.layers.dense({ 
      units: 16, 
      activation: 'relu',
      kernelRegularizer: tf.regularizers.l2({ l2: 0.001 })
    }));
    this.model.add(tf.layers.dropout({ rate: 0.1 }));
    this.model.add(tf.layers.dense({ units: 8, activation: 'relu' }));
    this.model.add(tf.layers.dense({ units: 1 }));
    
    this.model.compile({
      optimizer: tf.train.adam(0.01), // Optimized learning rate
      loss: 'meanSquaredError',
      metrics: ['mae']
    });

    // Train the model with batch processing
    const history = await this.model.fit(xs, ys, {
      epochs,
      batchSize: 32,
      validationSplit: 0.2, // Use 20% for validation
      callbacks: {
        onEpochEnd: (epoch, logs) => {
          if (onEpochEnd && logs) {
            onEpochEnd(epoch, logs.loss as number);
          }
        },
      },
    });

    // Calculate accuracy (R² score)
    const predictions = this.model.predict(xs) as tf.Tensor;
    const accuracy = this.calculateR2Score(ys, predictions);
    const finalLoss = history.history.loss[history.history.loss.length - 1] as number;

    // Clean up tensors
    xs.dispose();
    ys.dispose();
    predictions.dispose();

    this.isTraining = false;
    
    return { finalLoss, accuracy };
  }

  private calculateR2Score(yTrue: tf.Tensor, yPred: tf.Tensor): number {
    const yTrueArray = Array.from(yTrue.dataSync());
    const yPredArray = Array.from(yPred.dataSync());
    
    const mean = yTrueArray.reduce((a: number, b: number) => a + b, 0) / yTrueArray.length;
    const ssTotal = yTrueArray.reduce((sum: number, val: number) => sum + Math.pow(val - mean, 2), 0);
    const ssRes = yTrueArray.reduce((sum: number, val: number, i: number) => sum + Math.pow(val - yPredArray[i], 2), 0);
    
    return Math.max(0, (1 - ssRes / ssTotal)) * 100; // Return as percentage
  }

  predict(input: number[]): number | null {
    if (!this.model) return null;
    
    // Normalize input using training statistics
    const normalizedInput = input.map((val, i) => 
      this.featureMax[i] === this.featureMin[i]
        ? 0
        : (val - this.featureMin[i]) / (this.featureMax[i] - this.featureMin[i])
    );
    
    const inputTensor = tf.tensor2d([normalizedInput]);
    const prediction = this.model.predict(inputTensor) as tf.Tensor;
    const normalizedResult = prediction.dataSync()[0];
    inputTensor.dispose();
    prediction.dispose();
    
    // Denormalize the output
    return this.denormalizeOutput(normalizedResult);
  }

  dispose(): void {
    if (this.model) {
      this.model.dispose();
      this.model = null;
    }
  }
}

// K-Nearest Neighbors Model
export class KNNModel {
  private trainingData: { features: number[]; label: string }[] = [];
  private k: number;

  constructor(k: number = 3) {
    this.k = k;
  }

  train(xData: number[][], labels: string[]): { accuracy: number } {
    this.trainingData = xData.map((features, i) => ({
      features,
      label: labels[i],
    }));
    
    // Calculate training accuracy
    let correct = 0;
    for (let i = 0; i < xData.length; i++) {
      const predicted = this.predict(xData[i]);
      if (predicted === labels[i]) {
        correct++;
      }
    }
    
    const accuracy = (correct / xData.length) * 100;
    return { accuracy };
  }

  private euclideanDistance(a: number[], b: number[]): number {
    return Math.sqrt(
      a.reduce((sum, val, i) => sum + Math.pow(val - b[i], 2), 0)
    );
  }

  predict(input: number[]): string | null {
    if (this.trainingData.length === 0) return null;

    // Calculate distances to all training points
    const distances = this.trainingData.map((data) => ({
      label: data.label,
      distance: this.euclideanDistance(input, data.features),
    }));

    // Sort by distance and get k nearest neighbors
    const nearest = distances.sort((a, b) => a.distance - b.distance).slice(0, this.k);

    // Count votes
    const votes: { [key: string]: number } = {};
    nearest.forEach((neighbor) => {
      votes[neighbor.label] = (votes[neighbor.label] || 0) + 1;
    });

    // Return label with most votes
    return Object.entries(votes).reduce((a, b) => (a[1] > b[1] ? a : b))[0];
  }
}

// Naive Bayes Model
export class NaiveBayesModel {
  private classProbabilities: { [key: string]: number } = {};
  private featureProbabilities: { [key: string]: { [feature: string]: number } } = {};
  private classes: string[] = [];

  train(xData: number[][], labels: string[]): { accuracy: number } {
    this.classes = [...new Set(labels)];
    
    // Calculate class probabilities
    const classCounts: { [key: string]: number } = {};
    labels.forEach((label) => {
      classCounts[label] = (classCounts[label] || 0) + 1;
    });
    
    this.classes.forEach((cls) => {
      this.classProbabilities[cls] = classCounts[cls] / labels.length;
    });

    // Calculate feature probabilities for each class
    this.classes.forEach((cls) => {
      const classData = xData.filter((_, i) => labels[i] === cls);
      this.featureProbabilities[cls] = {};
      
      // For each feature, calculate mean
      for (let featureIdx = 0; featureIdx < xData[0].length; featureIdx++) {
        const values = classData.map((data) => data[featureIdx]);
        const mean = values.reduce((a, b) => a + b, 0) / values.length;
        this.featureProbabilities[cls][featureIdx] = mean;
      }
    });
    
    // Calculate training accuracy
    let correct = 0;
    for (let i = 0; i < xData.length; i++) {
      const predicted = this.predict(xData[i]);
      if (predicted === labels[i]) {
        correct++;
      }
    }
    
    const accuracy = (correct / xData.length) * 100;
    return { accuracy };
  }

  predict(input: number[]): string | null {
    if (this.classes.length === 0) return null;

    const scores: { [key: string]: number } = {};
    
    this.classes.forEach((cls) => {
      let score = Math.log(this.classProbabilities[cls]);
      input.forEach((value, idx) => {
        const mean = this.featureProbabilities[cls][idx];
        // Use negative distance - closer to mean = higher score
        score -= Math.abs(value - mean); 
      });
      scores[cls] = score;
    });

    // Return class with highest score
    return Object.entries(scores).reduce((a, b) => (a[1] > b[1] ? a : b))[0];
  }
}

// Support Vector Machine (simplified using TensorFlow.js)
export class SVMModel {
  private model: tf.Sequential | null = null;

  async train(
    xData: number[][],
    yData: number[], // Binary: 0 or 1
    epochs: number = 150, // Increased from 100 to 150
    onEpochEnd?: (epoch: number, loss: number) => void
  ): Promise<{ finalLoss: number; accuracy: number }> {
    const xs = tf.tensor2d(xData);
    const ys = tf.tensor2d(yData, [yData.length, 1]);

    // Deeper neural network for complex fraud patterns
    this.model = tf.sequential();
    this.model.add(tf.layers.dense({ 
      units: 64, 
      activation: 'relu', 
      inputShape: [xData[0].length],
      kernelRegularizer: tf.regularizers.l2({ l2: 0.001 })
    }));
    this.model.add(tf.layers.dropout({ rate: 0.3 }));
    this.model.add(tf.layers.dense({ 
      units: 32, 
      activation: 'relu',
      kernelRegularizer: tf.regularizers.l2({ l2: 0.001 })
    }));
    this.model.add(tf.layers.dropout({ rate: 0.2 }));
    this.model.add(tf.layers.dense({ units: 16, activation: 'relu' }));
    this.model.add(tf.layers.dense({ units: 1, activation: 'sigmoid' }));
    
    this.model.compile({
      optimizer: tf.train.adam(0.001), // Optimized learning rate
      loss: 'binaryCrossentropy',
      metrics: ['accuracy'],
    });

    const history = await this.model.fit(xs, ys, {
      epochs,
      batchSize: 32,
      validationSplit: 0.2, // Use 20% for validation
      callbacks: {
        onEpochEnd: (epoch, logs) => {
          if (onEpochEnd && logs) {
            onEpochEnd(epoch, logs.loss as number);
          }
        },
      },
    });

    // Calculate accuracy
    const predictions = this.model.predict(xs) as tf.Tensor;
    const accuracy = this.calculateAccuracy(ys, predictions);
    const finalLoss = history.history.loss[history.history.loss.length - 1] as number;

    xs.dispose();
    ys.dispose();
    predictions.dispose();
    
    return { finalLoss, accuracy };
  }

  private calculateAccuracy(yTrue: tf.Tensor, yPred: tf.Tensor): number {
    const yTrueArray = Array.from(yTrue.dataSync());
    const yPredArray = Array.from(yPred.dataSync());
    
    let correct = 0;
    for (let i = 0; i < yTrueArray.length; i++) {
      const predicted = yPredArray[i] >= 0.5 ? 1 : 0;
      if (predicted === yTrueArray[i]) {
        correct++;
      }
    }
    
    return (correct / yTrueArray.length) * 100; // Return as percentage
  }

  predict(input: number[]): number | null {
    if (!this.model) return null;
    const inputTensor = tf.tensor2d([input]);
    const prediction = this.model.predict(inputTensor) as tf.Tensor;
    const result = prediction.dataSync()[0];
    inputTensor.dispose();
    prediction.dispose();
    return result;
  }

  dispose(): void {
    if (this.model) {
      this.model.dispose();
      this.model = null;
    }
  }
}

// Decision Tree (simplified implementation)
export class DecisionTreeModel {
  private tree: any = null;

  train(xData: number[][], labels: (string | number)[]): { accuracy: number } {
    // Simplified decision tree - stores data and uses basic rules
    this.tree = { data: xData.map((x, i) => ({ features: x, label: labels[i] })) };
    
    // Calculate training accuracy
    let correct = 0;
    for (let i = 0; i < xData.length; i++) {
      const predicted = this.predict(xData[i]);
      if (predicted === labels[i]) {
        correct++;
      }
    }
    
    const accuracy = (correct / xData.length) * 100;
    return { accuracy };
  }

  predict(input: number[]): string | number | null {
    if (!this.tree) return null;

    // Find the closest matching data point and return its label
    let minDistance = Infinity;
    let predictedLabel: string | number = '';

    this.tree.data.forEach((dataPoint: any) => {
      const distance = Math.sqrt(
        input.reduce((sum, val, i) => sum + Math.pow(val - dataPoint.features[i], 2), 0)
      );
      if (distance < minDistance) {
        minDistance = distance;
        predictedLabel = dataPoint.label;
      }
    });

    return predictedLabel;
  }
}

// Artificial Neural Network (ANN) Model
export class ANNModel {
  private model: tf.Sequential | null = null;
  private isTraining = false;
  private featureMin: number[] = [];
  private featureMax: number[] = [];
  private targetMin: number = 0;
  private targetMax: number = 0;
  private modelType: 'regression' | 'classification' = 'classification';

  private normalizeFeatures(data: number[][]): number[][] {
    const numFeatures = data[0].length;
    this.featureMin = new Array(numFeatures).fill(Infinity);
    this.featureMax = new Array(numFeatures).fill(-Infinity);
    
    // Find min and max for each feature
    for (const row of data) {
      for (let i = 0; i < numFeatures; i++) {
        this.featureMin[i] = Math.min(this.featureMin[i], row[i]);
        this.featureMax[i] = Math.max(this.featureMax[i], row[i]);
      }
    }
    
    // Normalize to 0-1 range
    return data.map(row => 
      row.map((val, i) => 
        this.featureMax[i] === this.featureMin[i] 
          ? 0 
          : (val - this.featureMin[i]) / (this.featureMax[i] - this.featureMin[i])
      )
    );
  }

  private normalizeTargets(data: number[]): number[] {
    this.targetMin = Math.min(...data);
    this.targetMax = Math.max(...data);
    const range = this.targetMax - this.targetMin;
    return data.map(val => range === 0 ? 0 : (val - this.targetMin) / range);
  }

  private denormalizeOutput(normalized: number): number {
    return normalized * (this.targetMax - this.targetMin) + this.targetMin;
  }

  async train(
    xData: number[][],
    yData: number[],
    epochs: number = 250,
    modelType: 'regression' | 'classification' = 'classification',
    onEpochEnd?: (epoch: number, loss: number) => void
  ): Promise<{ accuracy: number }> {
    this.isTraining = true;
    this.modelType = modelType;

    try {
      // Normalize features
      const normalizedX = this.normalizeFeatures(xData);
      
      // Normalize targets for regression, keep as-is for classification
      const normalizedY = modelType === 'regression' 
        ? this.normalizeTargets(yData) 
        : yData;

      const xs = tf.tensor2d(normalizedX);
      const ys = modelType === 'regression'
        ? tf.tensor2d(normalizedY.map(y => [y]))
        : tf.tensor2d(normalizedY.map(y => [y]));

      // Create deep neural network with 5 layers
      this.model = tf.sequential();
      
      // Input layer + first hidden layer (128 neurons)
      this.model.add(tf.layers.dense({
        units: 128,
        activation: 'relu',
        inputShape: [xData[0].length],
        kernelRegularizer: tf.regularizers.l2({ l2: 0.001 })
      }));
      this.model.add(tf.layers.dropout({ rate: 0.3 }));

      // Second hidden layer (64 neurons)
      this.model.add(tf.layers.dense({
        units: 64,
        activation: 'relu',
        kernelRegularizer: tf.regularizers.l2({ l2: 0.001 })
      }));
      this.model.add(tf.layers.dropout({ rate: 0.25 }));

      // Third hidden layer (32 neurons)
      this.model.add(tf.layers.dense({
        units: 32,
        activation: 'relu',
        kernelRegularizer: tf.regularizers.l2({ l2: 0.001 })
      }));
      this.model.add(tf.layers.dropout({ rate: 0.2 }));

      // Fourth hidden layer (16 neurons)
      this.model.add(tf.layers.dense({
        units: 16,
        activation: 'relu',
        kernelRegularizer: tf.regularizers.l2({ l2: 0.001 })
      }));

      // Output layer
      if (modelType === 'classification') {
        this.model.add(tf.layers.dense({
          units: 1,
          activation: 'sigmoid' // Binary classification
        }));
      } else {
        this.model.add(tf.layers.dense({
          units: 1,
          activation: 'linear' // Regression
        }));
      }

      // Compile model
      this.model.compile({
        optimizer: tf.train.adam(0.001), // Optimized learning rate
        loss: modelType === 'classification' ? 'binaryCrossentropy' : 'meanSquaredError',
        metrics: ['accuracy']
      });

      // Train model
      await this.model.fit(xs, ys, {
        epochs,
        batchSize: 32,
        validationSplit: 0.2,
        callbacks: {
          onEpochEnd: (epoch, logs) => {
            if (onEpochEnd && logs) {
              onEpochEnd(epoch + 1, logs.loss);
            }
          }
        }
      });

      // Calculate accuracy
      const predictions = this.model.predict(xs) as tf.Tensor;
      const predArray = await predictions.array() as number[][];
      
      let correct = 0;
      for (let i = 0; i < normalizedY.length; i++) {
        if (modelType === 'classification') {
          const predicted = predArray[i][0] >= 0.5 ? 1 : 0;
          if (predicted === normalizedY[i]) correct++;
        } else {
          const predicted = predArray[i][0];
          const actual = normalizedY[i];
          // For regression, consider correct if within 10% of actual
          if (Math.abs(predicted - actual) < 0.1) correct++;
        }
      }

      xs.dispose();
      ys.dispose();
      predictions.dispose();

      this.isTraining = false;
      const accuracy = (correct / normalizedY.length) * 100;
      return { accuracy };
    } catch (error) {
      this.isTraining = false;
      console.error('Error training ANN model:', error);
      throw error;
    }
  }

  predict(input: number[]): number {
    if (!this.model) {
      throw new Error('Model not trained yet');
    }

    try {
      // Normalize input
      const normalizedInput = input.map((val, i) => {
        const range = this.featureMax[i] - this.featureMin[i];
        return range === 0 ? 0 : (val - this.featureMin[i]) / range;
      });

      const inputTensor = tf.tensor2d([normalizedInput]);
      const prediction = this.model.predict(inputTensor) as tf.Tensor;
      const result = (prediction.dataSync()[0]);

      inputTensor.dispose();
      prediction.dispose();

      // For regression, denormalize; for classification, return probability
      if (this.modelType === 'regression') {
        return this.denormalizeOutput(result);
      } else {
        return result; // Return probability for classification
      }
    } catch (error) {
      console.error('Error making prediction:', error);
      throw error;
    }
  }

  dispose() {
    if (this.model) {
      this.model.dispose();
    }
  }
}
