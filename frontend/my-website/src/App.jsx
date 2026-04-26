import React from "react"; 
import Header from "./components/Header/Header";
import Main from "./components/Main/Main";
import Footer from "./components/Footer/Footer";
import { useState, useEffect } from "react";
import "./App.css"; 

export default function App() {
  const [data, setData] = useState(null); 

  useEffect(() => {
    fetch('http://localhost:3000/users')
      .then(res => res.json())
      .then(data => setData(data))
  }, []);

  return (
    <div>
       <nav className="netflix-menu">
        <img className="netflix-img" src="https://images.ctfassets.net/y2ske730sjqp/1aONibCke6niZhgPxuiilC/2c401b05a07288746ddf3bd3943fbc76/BrandAssets_Logos_01-Wordmark.jpg?w=940" alt="netflix"/>
        
        <div className="nav-actions">
         <input type="text" placeholder="English" required/>
         <button onClick={() => {console.log("Button is click!"); alert("You want a Login?")}} type="button" className="signin-btn">Sign In</button>
        </div>
       </nav>

       <div>
        {data && data.Name && data.Name.map((name, index) => (
         <p key={index}>{name}</p>
        ))}
      </div>

       <Header />
       <Main />
       <Footer />
    </div>
  )
}