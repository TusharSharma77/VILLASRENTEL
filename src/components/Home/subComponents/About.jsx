import React from "react";

const About = () => {
  return (
    <>
      <section id="aboutUs_Mini">
        <div className="first_container">
          <div className="content">
            <h1>ABOUT OUR FIRM</h1>
            <p>
              {/* First Paragraph (Main Intro) */}
              **Welcome to a new standard in luxury living.** We specialize in curating an exclusive portfolio of the finest real estate available, connecting discerning clients with properties that define elegance, comfort, and prime location.
            </p>
            <p>
              {/* Second Paragraph (Mission/Values) */}
              Our mission extends beyond transactions. We are dedicated to providing a personalized, transparent, and seamless experience from the initial search to the final closing. We handle every detail with discretion and professionalism, ensuring your journey to a new home is effortless.
            </p>
            <p>
              {/* Third Paragraph (Team/Expertise) */}
              Our team of seasoned real estate professionals possesses unparalleled market knowledge and a passion for architectural excellence. We serve as your trusted advisors, offering insights that go beyond the listing to secure properties that truly match your aspirational lifestyle.
            </p>
            <p>
              {/* Fourth Paragraph (Call to Action Soft) */}
              Discover the difference that dedicated expertise makes. Whether you are buying, selling, or simply exploring the possibilities, we are here to guide your next move in the luxury property market.
            </p>
          </div>
          <button>We strive to offer you the best possible homes to stay!</button>
        </div>
        <div className="second_container">
          <div className="image_1">
            <img src="/people.jpg" alt="Our dedicated real estate team" />
          </div>
          <div className="image_2">
            <img src="people2.jpg" alt="Client consultation" />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;