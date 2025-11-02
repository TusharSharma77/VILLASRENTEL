// import React from "react";
// import { RiFacebookBoxLine } from "react-icons/ri";
// import { RiTwitterLine } from "react-icons/ri";
// import { RiInstagramLine } from "react-icons/ri";
// import { RiLinkedinLine } from "react-icons/ri";    

// import { Link } from "react-router-dom";
// const Contact = () => {
//   return (
//     <>
//       <section id="contact">
//         <h1>CONTACT OUR TEAM</h1>
        
//         {/* Replacement for first p tag */}
//         <p>
//           We're here to assist you with any inquiries regarding our exclusive property listings or specialized services.
//         </p>
        
//         {/* Replacement for second p tag */}
//         <p>
//           Your next luxury home acquisition begins with a conversation. Reach out to our dedicated team of experts today.
//         </p>

//         <div className="container">
//           <img src="/about.jpg" alt="Luxury Home Exterior" />
//           <div className="content">
//             <h3>Let's connect</h3>
//             <div>
//               <p>Phone</p>
//               <span>+001 1234 999</span>
//             </div>
//             <div>
//               <p>Email</p>
//               <span>inquire@luxuryrealty.com</span> {/* Changed to a professional email */}
//             </div>
//             <div>
//               <p>Address</p>
//               <span>123 Executive Drive, Suite 100, Sector A-1, City</span> {/* Enhanced address detail */}
//             </div>
//             <ul>
//               {/* NOTE: You should update the 'to' props with actual social media URLs */}
//               <Link to={"/twitter"} target="_blank">
//                 <RiTwitterLine />
//               </Link>
//               <Link to={"/instagram"} target="_blank">
//                 <RiInstagramLine />
//               </Link>
//               <Link to={"/linkedin"} target="_blank">
//                 <RiLinkedinLine />
//               </Link>
//             </ul>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// };

// export default Contact;
import React from "react";
// 1. IMPORT RiGithubLine
import { RiGithubLine, RiTwitterLine, RiInstagramLine, RiLinkedinLine } from "react-icons/ri"; 
import { Link } from "react-router-dom"; 

const Contact = () => {
  return (
    <>
      <section id="contact">
        <h1>CONTACT OUR TEAM</h1>
        <p>
          We're here to assist you with any inquiries regarding our exclusive property listings or specialized services.
        </p>
        <p>
          Your next luxury home acquisition begins with a conversation. Reach out to our dedicated team of experts today.
        </p>

        <div className="container">
          <img src="/about.jpg" alt="Luxury Home Exterior" />
          <div className="content">
            <h3>Let's connect</h3>
            <div>
              <p>Phone</p>
              <span>+9897198971</span>
            </div>
            <div>
              <p>Email</p>
              <span>inquire@luxuryrealty.com</span>
            </div>
            <div>
              <p>Address</p>
              <span>123 Executive Drive, Suite 100, Sector A-1, City</span>
            </div>
            
            <ul>
              
              {/* 2. REPLACED FACEBOOK WITH GITHUB */}
              <a href="https://github.com/TusharSharma77" target="_blank" rel="noopener noreferrer">
                <RiGithubLine />
              </a>

              {/* TWITTER / X */}
              <a href="https://twitter.com/YourRealEstateHandle" target="_blank" rel="noopener noreferrer">
                <RiTwitterLine />
              </a>
              
              {/* INSTAGRAM */}
              <a href="https://www.instagram.com/zenitsu_7864" target="_blank" rel="noopener noreferrer">
                <RiInstagramLine />
              </a>
              
              {/* LINKEDIN */}
              <a href="https://www.linkedin.com/in/tushar-sharma-702069305?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer">
                <RiLinkedinLine />
              </a>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;