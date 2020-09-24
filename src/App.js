import React from 'react';
import './App.css';

function App() {
  return (
    <article>
      <header>
        <h1>Tervetuloa!</h1>
      </header>
      <main>
        <section>
          <h2>Onko sinulla jo Sensotrendin käyttäjätunnus?</h2>
          <a href="">
            <button>Kirjaudu sisään!</button>
          </a>
        </section>
        <section>
          <h2>Jos sinulla ei vielä ole käyttäjätunnusta</h2>
          <a href="">
            <button>Rekisteröidy!</button>
          </a>
        </section>
      </main>
      <footer>
        <span>v.1.0.1 &copy;2020 Sensotrend Oy</span> &middot; <span><a className="inline"
        href="">Käyttöehdot</a></span> &middot; <span><a className="inline" href="">Tietosuoja</a>
        </span> &middot; <span><a className="inline" href="">Ohjeet</a></span>
      </footer>
    </article>
  );
}

export default App;
