import React from 'react';
import { Link } from 'react-router-dom';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen pt-24 text-center bg-gray-50">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Something went wrong while loading your itinerary.</h2>
          <p className="text-gray-500 mb-8">Try regenerating the itinerary.</p>
          <div className="flex gap-4 justify-center">
            <button 
              onClick={() => window.location.reload()} 
              className="px-6 py-2 bg-brand-blue text-white rounded-lg font-medium"
            >
              Regenerate
            </button>
            <Link 
              to="/" 
              className="px-6 py-2 border border-gray-300 bg-white text-gray-700 rounded-lg font-medium hover:bg-gray-50"
            >
              Back to My Trips
            </Link>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
