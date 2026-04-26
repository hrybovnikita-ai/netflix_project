import "./Footer.css";

export default function Footer() {
    return (
       <div>
          <footer className="main-footer">
              <div className="footer-form">
                 <p>Ready to watch? Enter your email to create or restart your membership.</p>
                 <input type="email" placeholder="Email address"/>
                 <button type="send" className="footer-send">Get Started</button>
              </div>

              <div className="footer-quetions">
                 <p>Quetions? call <a>0800 609 226</a></p>
              </div>

              <div className="footer-center">
                 <ul>
                   <li><a>FAQ</a></li>
                   <li><a>Media Center</a></li>
                   <li><a>Wavs to Watch</a></li>
                   <li><a>Cookie Prefences</a></li>
                   <li><a>Soeed Test</a></li>
                </ul>    

                <ul>
                   <li><a>Help Center</a></li>
                   <li><a>Ivestor Relations</a></li>
                   <li><a>Terms of Use</a></li>
                   <li><a>Corporate Informatio</a></li>
                   <li><a>Legal Notices</a></li>
                </ul>   

                <ul>
                   <li><a>Account</a></li>
                   <li><a>Jobs</a></li>
                   <li><a>Privacy</a></li>
                   <li><a>Cotact Us</a></li>
                   <li><a>Only on Netflix</a></li>
                </ul>   
              </div>

              <div className="footer-translate">
                  <button className="translate-btn">Eglish</button>
              </div>

              <div className="footer-region">
                 <p>Netflix Ukraine</p>
                 <h4>This page protected by Google reCAPTCHA to ensure you're not a bot.</h4>
              </div>
          </footer>
       </div>
    )
}