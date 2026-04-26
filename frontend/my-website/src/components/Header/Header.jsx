import { useState } from "react";
import "./Header.css";

export default function Header() {
   const [email, setEmail] = useState("");

   const handleGetStarted = () => {
      if (!email.trim()) {
         alert("Please enter your email address.");
         return;
      }

      alert(`Your email address is: ${email}`);
   };

   return (
    <div>
      <div className="header">
          <header className="netflix-header">
             <h1>Unlimited movies TV, shows, and more</h1>
             <p>Starts at EUR 4.99 Cancel anytime.</p>
             <p className="ready-p">Ready to watch? Enter your email to create or restart your membership.</p>
          

          <div className="email-form">
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <button type="button" onClick={handleGetStarted}>Get Started  {'>'}</button>
          </div>

          </header>
      </div>
    </div>
   )
}
