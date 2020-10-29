import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';


import './instructions.css';

function InstructionsLanding() {
  
  return (
    <Fragment>
      <header>
        <h1>Ohjeet</h1>
      </header>
      <main  id="instructions">
        <section>
          <h3>Tällä sivulla on koostettuna linkit Sensotrend Hoitopolku -palvelukokonaisuuden käyttöönotto- ja käyttöohjeisiin.</h3>
          <p>
            <Link to="/ohjeet/sensotrend-connect">Käyttöönotto-ohjeet</Link> 
          </p>
          <p>
            <b>Sovellus- ja laitekohtaiset käyttöohjeet</b>
          </p>
          <p>Sensotrend Uploader - Laitteen tietojen purku Omatietovarantoon:</p>
            <ul>
              <li>
                <Link to="/ohjeet/uploader-abbottLibre">Abbott FreeStyle Libre </Link>
              </li>
              <li>
                <Link to="/ohjeet/uploader-abbottLite">Abbott FreeStyle Lite & Freedom Lite </Link>
              </li>
              <li>
                <Link to="/ohjeet/uploader-abbottNeo">Abbott FreeStyle Precision/Optium Neo </Link>
              </li>
              <li>
                <Link to="/ohjeet/uploader-abbottXtra">Abbott Precision Xtra </Link>
              </li>          
              <li>
                <Link to="/ohjeet/uploader-animas">Animas </Link>
              </li>
              <li>
                <Link to="/ohjeet/uploader-ascensiaContourNextMeter">Ascensia (Bayer) Contour Next </Link>
              </li>
              <li>
                <Link to="/ohjeet/uploader-ascensiaContour">Ascensia (Bayer) Contour Next EZ, Contour tai Contour Link </Link>
              </li>
              <li>
                <Link to="/ohjeet/uploader-caresens">CareSens N Premier & Dual </Link>
              </li>
              <li>
                <Link to="/ohjeet/uploader-caresensBt">CareSens N Premier & Dual (Bletoothia käyttäen) </Link>
              </li>
              <li>
                <Link to="/ohjeet/uploader-dexcom">Dexcom </Link>
              </li>
              <li>
                <Link to="/ohjeet/uploader-insuletOmnipod">Insulet OmniPod </Link>
              </li>
              <li>
                <Link to="/ohjeet/uploader-insuletOmnipodDASH">Insulet OmniPod DASH </Link>
              </li>
              <li>
                <Link to="/ohjeet/uploader-medtronic">Medtronic 523, 723, Veo tai 530G (Contour Next Link -mittaria käyttäen) </Link>
              </li>
              <li>
                <Link to="/ohjeet/uploader-medtronic6xG">Medtronic 630G, 640G, 670G (Contour Next Link 2.4 -mittaria käyttäen) </Link>
              </li>
              <li>
                <Link to="/ohjeet/uploader-oneTouchVerio">OneTouch Verio, Verio Flex ja Verio Reflect </Link>
              </li>
              <li>
                <Link to="/ohjeet/uploader-oneTouchVerioIQ">OneTouch VerioIQ </Link>
              </li>
              <li>
                <Link to="/ohjeet/uploader-oneTouchUltraMini">OneTouch UltraMini </Link>
              </li>
              <li>
                <Link to="/ohjeet/uploader-oneTouchUltra2">OneTouch Ultra 2 </Link>
              </li>
              <li>
                <Link to="/ohjeet/uploader-roche">Roche Accu-Chek Aviva Connect, Guide & Guide Me </Link>
              </li>
              <li>
                <Link to="/ohjeet/uploader-tandem">Tandem </Link>
              </li>
              <li>
                <Link to="/ohjeet/uploader-trivia">Trividia Health True Metrix ja True Metrix Air </Link>
              </li>
              <li>
                <Link to="/ohjeet/uploader-triviaGo">Trividia Health True Metrix Go </Link>
              </li>
            </ul>
          <p></p>
          <p>Tietojen tarkastelu:</p>
            <ul>
              <li>
                <Link to="/ohjeet/dashboard">Sensotrend Dashboard</Link>   
              </li>
            </ul>
          <p>
            Kunkin sivun aloituskappaleessa olevasta linkistä on ladattavissa (printattavat) pdf-ohjeet, jos sellainen on saatavilla.
          </p>
        </section>
      </main>
    </Fragment>
  );
}

export default InstructionsLanding;
