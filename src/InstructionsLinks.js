import React, { Fragment, useEffect } from 'react';
import { Link, useLocation } from "react-router-dom";
import CallToAction from './CallToAction';
import InstructionBlock from './InstructionBlock';
import './instructions.css';

function InstructionsLinks() {

  // Quick fix for scrolltotop
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return (  
    <Fragment>
      <header>
        <h1>Käyttöohjeet</h1>
        <h3>Kooste linkeistä</h3>
      </header>
      <main id="instructions">
      <section>
          <p class="smiley-helper">
            <span class="smiley-helper-face">😊</span>
            Tässä linkit ohjeisiin, jotka auttavat sinua palveluidemme käytössä.
          </p>
        </section>

        <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <b>Laitekohtaiset ohjeet laitteen tietojen purkamiseen Omatietovarantoon</b>
                <ul>
                  <li>
                    <Link to="/ohjeet/uploader-abbottLibre">Abbott FreeStyle Libre</Link>
                  </li>
                  <li>
                    <Link to="/ohjeet/uploader-abbottLite">Abbott FreeStyle Lite & Freedom Lite</Link>
                  </li>
                  <li>
                    <Link to="/ohjeet/uploader-abbottNeo">Abbott FreeStyle Precision/Optium Neo</Link>
                  </li>
                  <li>
                    <Link to="/ohjeet/uploader-abbottXtra">Abbott Precision Xtra</Link>
                  </li>          
                  <li>
                    Animas
                  </li>
                  <li>
                    <Link to="/ohjeet/uploader-ascensiaContourNextMeter">Ascensia (Bayer) Contour Next</Link>
                  </li>
                  <li>
                    <Link to="/ohjeet/uploader-ascensiaContour">Ascensia (Bayer) Contour Next EZ, Contour or Contour Link</Link>
                  </li>
                  <li>
                    <Link to="/ohjeet/uploader-caresens">CareSens N Premier & Dual</Link>
                  </li>
                  <li>
                    <Link to="/ohjeet/uploader-caresensBt">CareSens N Premier & Dual (Bletoothia käyttäen)</Link>
                  </li>
                  <li>
                    <Link to="/ohjeet/uploader-dexcom">Dexcom</Link>
                  </li>
                  <li>
                    Insulet OmniPod
                  </li>
                  <li>
                    <Link to="/ohjeet/uploader-medtronic">Medtronic 523, 723, Veo or 530G (using Contour Next Link)</Link>
                  </li>
                  <li>
                    <Link to="/ohjeet/uploader-medtronic6xG">Medtronic 630G, 640G, 670G (Contour Next Link 2.4 -mittaria käyttäen)</Link>
                  </li>
                  <li>
                    <Link to="/ohjeet/uploader-oneTouchVerio">OneTouch Verio, Verio Flex ja Verio Reflect</Link>
                  </li>
                  <li>
                    <Link to="/ohjeet/uploader-oneTouchVerioIQ">OneTouch VerioIQ</Link>
                  </li>
                  <li>
                    <Link to="/ohjeet/uploader-oneTouchUltraMini">OneTouch UltraMini</Link>
                  </li>
                  <li>
                    <Link to="/ohjeet/uploader-oneTouchUltra2">OneTouch Ultra 2</Link>
                  </li>
                  <li>
                    <Link to="/ohjeet/uploader-roche">Roche Accu-Chek Aviva Connect, Guide & Guide Me</Link>
                  </li>
                  <li>
                    <Link to="/ohjeet/uploader-tandem">Tandem</Link>
                  </li>
                  <li>
                    Trividia Health True Metrix
                  </li>
                </ul>
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Käyttämälleni laitteelle ei löydy ohjetta" :
                  <span>
                    😊 Valitettavasti kaikille laitteille ei löydy vielä yksittäisiä ohjeita. Toistaiseksi voit katsoa esimerkkiä jo olemassa olevista ohjeista, ja soveltaa niitä omaan laitteeseesi, jos siitä on apua. Jos jäät asennuksessa jumiin, voit ottaa yhteyttä <a href="mailto:support@sensoternd.com" target="_blank">tuotetukeemme.</a>
                  </span>
              }
            }
          />
        </section>

        <section>
        <Fragment>
          <b>Katso myös ohje Omatietovarantoon tallennettujen tietojen katseluun ja hyödyntämiseen</b>
          <ul>          
            <li>
              <Link to="/ohjeet/dashboard">Sensotrend Dashboardissa.</Link>
            </li>
          </ul>
        </Fragment>
        </section>

        <section>
          <p class="smiley-helper">
            <span class="smiley-helper-face">🤗</span>
            Tietosi ovat nyt hyötykäytössä!
            <br/><br/>
            Isot kiitokset yhteistyöstä ja palveluidemme käytöstä!
          </p>
        </section>

        <CallToAction action="/ohjeet/sensotrend-dashboard-intro">&larr; Takaisin</CallToAction>
      </main>
    </Fragment>
  );
}

export default InstructionsLinks;
