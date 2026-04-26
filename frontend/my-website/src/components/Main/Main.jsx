import "./Main.css"; 

const trendingShows = [
  { id: 1, title: "Peaky Blinders", accentClass: "poster-one" },
  { id: 2, title: "Thrash", accentClass: "poster-two" },
  { id: 3, title: "Bridgerton", accentClass: "poster-three" },
  { id: 4, title: "War Machine", accentClass: "poster-four" },
  { id: 5, title: "Dark Files", accentClass: "poster-five" },
  { id: 6, title: "Frontier", accentClass: "poster-six" },
];

const faqItems = [
  "What is Netflix?",
  "How much does Netflix cost?",
  "Where can I watch?",
  "How do I cancel?",
  "What can I watch on Netflix?",
  "Is Netflix good for kids?",
  "Why am I seeing this language?",
];

export default function Main() {
    return (
      <div>
        <main className="main-netflix">
          <div className="main-block">
            <h3>Trending Now</h3>
            <div className="main-card">
              <section className="main-main">
                {trendingShows.map((show) => (
                  <article key={show.id} className="trend-card">
                    <span className="trend-rank">{show.id}</span>

                    <div className={`trend-poster ${show.accentClass}`}>
                      <span className="trend-badge">N</span>
                      <div className="trend-overlay">
                        <p>{show.title}</p>
                      </div>
                    </div>
                  </article>
                ))}
              </section>
            </div>
          </div>

          <section className="features-container">
            <div className="features-grid">

              <div className="feature-card">
                <h3>Enjoy on your TV</h3>
                <p>Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.</p>
               <div className="icon-placeholder">📺</div> 
              </div>

              <div className="feature-card">
               <h3>Download your shows to watch offline</h3>
               <p>Save your favorites easily and always have something to watch.</p>
               <div className="icon-placeholder">⬇️</div>
             </div>

             <div className="feature-card">
              <h3>Watch everywhere</h3>
              <p>Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.</p>
              <div className="icon-placeholder">🔭</div>
            </div>

            <div className="feature-card">
               <h3>Create profiles for kids</h3>
              <p>Send kids on adventures with their favorite characters in a space made just for them — free with your membership.</p>
             <div className="icon-placeholder">🧒</div>
           </div>
            </div>
          </section>

          <section className="main-questions">
            <h3 className="frequently-p">Frequently Asked Questions</h3>

            <div className="faq-list">
              {faqItems.map((item) => (
                <button key={item} type="button" className="faq-item">
                  <span>{item}</span>
                  <span className="faq-plus">+</span>
                </button>
              ))}
            </div>
          </section>
        </main>
      </div>
    )
}
