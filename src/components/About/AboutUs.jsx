import React from "react"
import About from "../Home/subComponents/About";

const AboutUs = () => {
  return (
    <section id="aboutPage" className="page">
      <div className="container">
        {/* The image is likely the one you imported earlier: about.jpg */}
        <img src="/about.jpg" alt="Elegant home interior view" />
        <div className="content">
          {/* Main Heading/Slogan */}
          <h3>Your peace of mind, our priority in luxury real estate.</h3>
          
          {/* First Paragraph (Expanding on the Slogan) */}
          <p>
            **We are the dedicated partner you need** when navigating the exclusive world of high-end property. Our approach is centered on a deep understanding of your unique requirements, ensuring every detail of your real estate journey is handled with exceptional care and professionalism.
          </p>
          
          {/* Second Paragraph (Commitment to Service) */}
          <p>
            Our commitment to you goes beyond finding a structure; it's about securing a legacy. We offer meticulous guidance, market expertise, and personalized service, allowing you to move through the process with absolute confidence and ease. We believe the process of acquiring or selling a luxury home should be as refined as the property itself.
          </p>
          
          {/* Third Paragraph (The Future/What we provide) */}
          <p>
            Whether you are expanding your portfolio or seeking your next primary residence, trust us to provide discreet access to off-market listings and superior representation, defining the ultimate in luxury property partnership.
          </p>
        </div>
      </div>
      
      {/* This renders the previously updated About component */}
      <About />
    </section>
  );
};

export default AboutUs;