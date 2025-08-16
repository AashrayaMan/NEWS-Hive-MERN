import React, { useEffect } from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import './FakeNewsClassifier.css';

const FakeNewsClassifier = () => {
  useEffect(() => {
    // This function will open the Streamlit app in an iframe or redirect to it
    const loadStreamlitApp = () => {
      // Assuming you're running the Streamlit app on port 8501 (default)
      // You can adjust this URL based on how you're hosting the Streamlit app
      const streamlitAppUrl = 'http://localhost:8501';
      
      // Option 1: Open in iframe (if CORS allows)
      // If CORS issues occur, you might need to use Option 2 instead
      
      const iframe = document.getElementById('streamlit-iframe');
      if (iframe) {
        iframe.src = streamlitAppUrl;
      }
    };

    loadStreamlitApp();
  }, []);

  return (
    <>
      <div className="fake-news-classifier-page">
        <Navbar />
        <div className="fake-news-container">
          <h1>Fake News Classifier</h1>
          <p>Using Machine Learning to detect Fake News.</p>
          
          {/* Option 1: Embed in iframe */}
          <div className="streamlit-wrapper">
            <iframe 
              id="streamlit-iframe"
              title="Fake News Classifier"
              width="100%" 
              height="800px"
              frameBorder="0"
            ></iframe>
          </div>
          
          {/* Option 2: Button to open in new window */}
          <div className="external-link-wrapper">
            <p>If the application doesn't load properly above, you can:</p>
            <button 
              className="open-external-btn"
              onClick={() => window.open('http://localhost:8501', '_blank')}
            >
              Open Fake News Classifier in New Window
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default FakeNewsClassifier;