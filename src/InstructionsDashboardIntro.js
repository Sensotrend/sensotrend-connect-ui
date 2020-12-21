import React, { Fragment } from 'react';
import { Link } from 'react-router-dom';

import CallToAction from './CallToAction';
import InstructionBlock from './InstructionBlock';
import emojiSmilingFace from './images/emojiSmilingFaceWithSmilingEyes.png';
import emojiHuggingFace from './images/emojiHuggingFace.png';
import dashboardHomepageImage from './images/sensotrend_tarkastele_tietojasi_fi.png';
import dashboardAGPImage from './images/sensotrend_dashboard.png';
import dashboardSharingLinkImage from './images/sensotrend_dashboard_linkki_tietojen_jakamiseen.png';
import dashboardSharingImage from './images/sensotrend_dashboard_tietojen_jakaminen.png';
import './instructions.css';

export function Header() {
  return (
    <header>
      <h1>Käyttöönotto-ohjeet</h1>
      <h3>Tietojen tarkastelu</h3>
    </header>
  )
}

export function Continue(props) {
  return (
    <section>
      <InstructionBlock
       {...props} 
        instructionText = {
          <Fragment>
            <h4>Ota tietojesi tarkastelua varten käyttöön Sensotrend Dashboard -sovellus.</h4>
            <p>Pääset sovellukseen painamalla “Tarkastele tietoja!” -painiketta (1).</p>
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "Onko minulla muita tapoja nähdä Sensotrend Uploaderilla Omatietovarantoon lataamiani tietoja?" :
              <span className="answers">
                <img src={emojiSmilingFace} alt="" /> Tietoja pystyy tarkastelemaan myös Omatietovarannon käyttöliittymän kautta kirjautumalla Kanta-palveluihin.
              </span>
          }
        }
        restContent = {
          <Fragment>
            <figure>
              <img src={dashboardHomepageImage} alt="Tarkastele tietojasi" />
            </figure>
            Sinulle pitäisi nyt avautua tämän kaltainen näkymä.
            <figure>
              <img src={dashboardAGPImage} style={{maxWidth:"100%"}} alt="AGP näkymä" />
            </figure>
          </Fragment>
        }
      />
    </section>
  )
}

export function DashboardSharing(props) {
  return (
    <section>
      <InstructionBlock
       {...props} 
        instructionText = {
          <Fragment>
            <h4>Tässä vaiheessa on hyvä käydä antamassa sinua hoitaville ammattilaisille lupa tietojesi katseluun.</h4> Tätä varten sinua hoitava terveydenhuollon yksikkö on lähettänyt sinulle pyynnön saada katsella tietojasi. Pyynnöt pääset näkemään klikkaamalla näkymän oikeassa yläkulmassa olevaa nimeäsi (1) ja valitsemalla “Tietojen jakaminen” (2).
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "Kenelle tietoni päätyvät, jos annan terveydenhuollon yksikölle luvan katsella niitä?" :
            <span className="answers">
              <img src={emojiSmilingFace} alt="" /> Ainoastaan sinua hoitava terveydenhuollon ammattilainen pystyy katselemaan tietojasi hänen käytössään olevan potilastietojärjestelmän avulla. Tähän pätevät aivan samat käytännön kuin muihinkin tietoihisi, joita sinua hoitava ammattilainen joutuu käsittelemään sinua hoitaessaan.
            </span>
          }
        }
        restContent = {
          <figure>
            <img src={dashboardSharingLinkImage} style={{maxWidth:"100%"}} alt="Tietojen jakaminen" />
          </figure>
        }
      />
    </section>
  )
}
 
export function DashboardSharingAllow(props) {
  return (
    <section>
      <InstructionBlock
       {...props} 
        instructionText = {
          <Fragment>
            <h4>Kun klikkaat sinua hoitavan terveydenhuollon yksikön lähettämän luvituspyynnön “Salli”-painiketta (1),</h4> saa kyseinen terveydenhuollon yksikkö luvan käyttää tietojasi osana sinulle tarjottavaa hoitoa. 
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "Onko minulla mahdollisuus perua antamani lupa?" :
              <span className="answers">
              <img src={emojiSmilingFace} alt="" /> Kyllä on. Pystyt hallitsemaan antamiasi lupia tämän käyttöliittymän kautta. Pystyt perumaan luvan ja antamaan sen taas uudelleen aina kun haluat. Sinua hoitava terveydenhuollon ammattilainen ei pysty näkemään tietoja palvelumme kautta jos perut hänelle antamasi luvan. Huomioithan kuitenkin, että palveluidemme kautta välitettävät tiedot eivät ole käytettävissä ammattilaisen hoitaessa sinua, jos lupa ei ole voimassa.
              </span>
            ,
            "Minne tietoni välitetään, jos annan luvan niiden käyttöön?" :
              <span className="answers">
                <img src={emojiSmilingFace} alt="" /> Luvan perusteella tietojasi ei siirretä minnekään. Kun annat luvan, on kyseisellä terveydenhuollon yksiköllä oikeus tarkastella tietojasi osana sinulle tarjottavaa hoitoa.
              </span> 
            ,
            "Onko minulla mahdollisuus poistaa tiedot, joita hoidossani on käytetty?" :
              <span className="answers">
                <img src={emojiSmilingFace} alt="" /> Sinulla on tietoihisi eurooppalaisen tietosuoja-asetuksen (GDPR) mukaiset oikeudet. Jos haluat käyttää näitä oikeuksia saamasi hoidon yhteydessä tallennettujen tietojesi osalta, voit ottaa yhteyttä siihen terveydenhuollon yksikköön, jossa tietojasi on käsitelty.
              </span>          
          }
        }
        restContent = {
          <figure>
            <img src={dashboardSharingImage} style={{maxWidth:"100%"}} alt="Tietojen jakaminen" />
          </figure>
        }
      />
  </section>
  )
}

export function SmileyDone () {
  return (
    <section>
      <p class="smiley-helper">
        <span class="smiley-helper-face"><img src={emojiHuggingFace} alt="" /></span>
        Valmista tuli! <br/><br/>Palvelukokonaisuus on nyt otettu onnistuneesti käyttöösi! 
      </p>
    </section>
  )
}

export function LinkToDashboardGuide({isPrinting}) {
  return (
    <section>
        <b>Ohjeita Omatietovarantoon tallennettujen tietojen katseluun ja hyödyntämiseen löydät 
          { !isPrinting ? <Link to="/instructions/dashboard"> täältä.</Link>
          :
          <a href="https://www.sensotrend.fi/connect/instructions/dashboard" className="forceWrap"> https://www.sensotrend.fi/connect/instructions/dashboard</a>
          }
        </b>   
        <p></p>
    </section>
  )
}

export function Content(props) {
  return (
    <Fragment>
      <Continue  {...props} />
      <DashboardSharing  {...props} />
      <DashboardSharingAllow  {...props} />
      <SmileyDone />
      <LinkToDashboardGuide  {...props} />
    </Fragment>
  )
}

function InstructionsDashboardIntro() {
  
  return (
    <Fragment>
      <Header />
      <main id="instructions" style={{"--startCounterPrevValue": 17}}>
        <Content />
        <CallToAction action="/instructions/sensotrend-uploader">&larr; Edellinen</CallToAction>
      </main>
    </Fragment>
  );
}

export default InstructionsDashboardIntro;
