import React from 'react'
import {Link,useLocation} from 'react-router-dom'
const Footer = () => {
    const location = useLocation();
    const isHomePage = location.pathname === '/';
  return (
    <>
     <footer 
     className={
        isHomePage ? "homePage_footer otherPage_footer" :"otherPage_footer" 
        }
        >
          <div className="container">
            <h4> PREMEMIUM RENTALS</h4>
            <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sed eaque beatae quod id iusto maxime ad earum. Molestias, facilis aut.</p>
            <ul>
                <li>
                    <Link to = {'/'}>Home</Link>
                </li>
                 <li>
                    <Link to = {'/termsandconditions'}>Terms And Conditions</Link>
                </li>
                 <li>
                    <Link to = {'/contact'}>Contact</Link>
                </li>
            </ul>
            </div> 
            <div className="container">
                <h4>Connect with us</h4>
                <p>+1234567890</p>
                <p>leetcode@gmail.com</p>
                
                </div> 
            </footer> 
    </>
  )
}

export default Footer
