import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import ScrollToTop from './components/ScrollToTop'
import WelcomePage from './pages/WelcomePage'
import DashboardPage from './pages/DashboardPage'
import ServicesPage from './pages/ServicesPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import LinearRegressionPage from './pages/LinearRegressionPage'
import NaiveBayesPage from './pages/NaiveBayesPage'
import KNNPage from './pages/KNNPage'
import SVMPage from './pages/SVMPage'
import DecisionTreePage from './pages/DecisionTreePage'
import ANNPage from './pages/ANNPage'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<WelcomePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/linear-regression" element={<LinearRegressionPage />} />
        <Route path="/naive-bayes" element={<NaiveBayesPage />} />
        <Route path="/knn" element={<KNNPage />} />
        <Route path="/svm" element={<SVMPage />} />
        <Route path="/decision-tree" element={<DecisionTreePage />} />
        <Route path="/ann" element={<ANNPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
