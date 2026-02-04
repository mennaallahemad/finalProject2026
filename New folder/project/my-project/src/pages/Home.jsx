import Navbar from "../components/Navbar";
import plantImage from "../assets/images/unnamed.png";
import { Zap, Leaf, BarChart2 } from "lucide-react";
import "./Home.css";

function Home() {
  return (
    <>
      {}
      <Navbar />

      {}
      <div className="home-container">
        <div className="home-text">
          <h1>AI Plant</h1>
          <h1>Disease</h1>
          <h1 className="detection">Detection</h1>
        </div>

        <div className="home-image">
          <img src={plantImage} alt="Plant AI" />
        </div>
      </div>

      {}
      <div className="section-wrapper">
        <div className="section-container">
          <div className="section-content">
            <h1>Advanced Botanical Analysis</h1>
           
          </div>

          <div className="cards-container">
            {}
            <div className="card">
              <div className="card-icon-circle">
                <Zap size={40} color="#006400" />
              </div>
              <h2>Instant Analysis</h2>
              <p>
                Upload photos and get diagnostics in under 3 seconds using our edge computing.
              </p>
            </div>

            {}
            <div className="card">
              <div className="card-icon-circle">
                <Leaf size={40} color="#006400" />
              </div>
              <h2>Treatment Plans</h2>
              <p>
                Receive detailed guides, recommended fertilizers, and organic cures for your plants.
              </p>
            </div>

            {}
            <div className="card">
              <div className="card-icon-circle">
                <BarChart2 size={40} color="#006400" />
              </div>
              <h2>Crop Monitoring</h2>
              <p>
                Historical health tracking and local environment analysis via satellite data.
              </p>
            </div>
          </div>
        </div>
      </div>

       {}
      <section className="cta-section">
        <div className="cta-container">
          {}
          <span className="cta-decor-circle circle-1"></span>
          <span className="cta-decor-circle circle-2"></span>
          <span className="cta-decor-circle circle-3"></span>
          <span className="cta-decor-circle circle-4"></span>
          <span className="cta-decor-circle circle-5"></span>

          <h2>Ready to heal your plants?</h2>
          <p>
Upload a photo of your plant and get an instant AI-powered health analysis with care tips!          </p>
          <button className="cta-btn">Start Upload</button>
        </div>
      </section>
    {}
<footer className="footer-section">
  <div className="footer-container">
    <div className="footer-icons">
      <div className="footer-icon-circle">
        {}
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#006400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="18" cy="5" r="3"></circle>
          <circle cx="6" cy="12" r="3"></circle>
          <circle cx="18" cy="19" r="3"></circle>
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
        </svg>
      </div>

      <div className="footer-icon-circle">
        {}
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#006400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="2" y1="12" x2="22" y2="12"></line>
          <path d="M12 2a15.3 15.3 0 0 1 0 20"></path>
          <path d="M12 2a15.3 15.3 0 0 0 0 20"></path>
        </svg>
      </div>

      <div className="footer-icon-circle">
        {}
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#006400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"></path>
        </svg>
      </div>
    </div>

    <p>© 2024 PlantAI. All rights reserved.</p>
  </div>
</footer>



    </>
  );
}

export default Home;
