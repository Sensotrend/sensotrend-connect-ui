import React, { Fragment } from 'react';

import CallToAction from './CallToAction';
import InstructionBlock from './InstructionBlock';
import emojiSmilingFace from './images/emojiSmilingFaceWithSmilingEyes.png';
import emojiGrinningFace from './images/emojiGrinningFace.png';
import emojiThinkingFace from './images/emojiThinkingFace.png';
import welcomeImage from './images/sensotrend_connect_tervetuloa_fi.png';
import setPwdImage from './images/sensotrend_aseta_salasana_fi.png';
import signupImage from './images/sensotrend_connect_kirjautuminen_fi.png';
import loginImage from './images/sensotrend_connect_kirjaudu_fi.png';
import loginComplete from './images/sensotrend_connect_valmista_tuli_fi.png'
import accountCreationImage from './images/sensotrend_connect_luo_kayttajatunnus_fi.png';
import checkEmailImage from './images/sensotrend_connect_tarkista_sposti_fi.png';
import omakantaIdentificationImage from './images/omakanta_tunnistautuminen_fi.png';
import omakantaApprovalImage from './images/omakanta_Sensotrend_Connect_hyvaksyminen_fi.png';
import connectedImage from './images/sensotrend_connect_liitetty_fi.png';
import './instructions.css';
import pdf from './insructions/Sensotrend_kayttoon-otto.pdf'

export function Header() {
  return (
    <header>
      <h1>Käyttöönotto-ohjeet</h1>
      <h3>Palvelun liittäminen Omatietovarantoon</h3>
    </header>
  )
}

export function Intro({isPrinting}) {
  return (
    <section>
      <p>
        Sensotrend Hoitopolku -palvelukokonaisuuden avulla tietosi tallennetaan Omatietovarantoon ja visualisoidaan omahoitoasi tukevalla tavalla. Ohjeiden pdf-versio löytyy { !isPrinting ? 
                <a href={pdf} rel="noopener noreferrer" target="_blank">täältä!</a> 
                : 
                <span>osoitteesta <a href="https://www.sensotrend.fi/connect/static/media/Sensotrend_kayttoon-otto.18d775d9.pdf" rel="noopener noreferrer" target="_blank" className="forceWrap">https://www.sensotrend.fi/connect/static/media/Sensotrend_kayttoon-otto.18d775d9.pdf</a></span>}
      </p>
      <p className="smiley-helper">
        <span className="smiley-helper-face"><img src={emojiSmilingFace} alt="" /></span>
        Nämä ohjeet auttavat sinua palvelukokonaisuuden käyttöönotossa, joka sinun pitää tehdä vain tämän yhden kerran.
      </p>
    </section>
  )
}

export function ConnectOmatietovaranto(props) {
  return (
    <section>
      <InstructionBlock
       {...props}
       instructionText = {
          <Fragment>
            <p>
              <h4>Aloita liittämällä Sensotrendin palvelu Omatietovarantoon.</h4>
            </p>
            Mene osoitteeseen <a href="https://www.sensotrend.fi/connect" rel="noopener noreferrer" target="_blank">https://www.sensotrend.fi/connect</a> (1).
            Aloita palvelun käyttöönotto "Aloitetaan!" -painikkeella (2), jonka jälkeen sinulle avataan palvelumme kirjautumissivu.
            Tässä vaiheessa voit kirjautua sisään sinulla jo olevilla Sensotrend-käyttäjätunnuksilla “Kirjaudu sisään!” painikkeella (3)
            tai rekisteröityä uutena käyttäjänä “Rekisteröidy!”-painikkeella (4).
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "Linkki ei aukea." :
              <span className="answers"><img src={emojiSmilingFace} alt="" /> Yritä kopioida tai kirjoittaa osoite internet-selaimen osoitekenttään."</span>,
            "Minulla on ohje paperilla, enkä tiedä miten pääsen osoitteeseen." :
            <span className="answers"><img src={emojiSmilingFace} alt="" /> Kyseessä on internet-osoite. Käynnistä tietokoneesi, avaa internet-selain ja kirjoita osoite selaimen osoitekenttään.</span>,
            "Saan virheilmoituksen 404, vaikka internet-yhteyteni toimii muuten normaalisti. " :
              <span className="answers"><img src={emojiThinkingFace} alt="" /> Outoa, näin ei pitäisi tapahtua. Olisikohan palvelussamme nyt jotain vialla. Olisitko ystävällinen, ja ottaisit yhteyttä tuotetukeemme sähköpostilla<a href="mailto:tuki@sensotrend.com">tuki@sensotrend.com</a>, niin yritämme selvittää ongelmaa.</span>
          }
        }
        restContent = {
          <Fragment>
            <figure>
              <img src={welcomeImage} alt="Tervetuloa-sivu" />
            </figure>
            <figure>
              <img src={signupImage} style={{maxWidth:"60%"}} alt="Kirjautuminen Sensotrend Connect palveluun" />
            </figure>
          </Fragment>
        }
      />
    </section>
  )
}

export function Signin(props) {
  return(
    <section>
      <InstructionBlock
       {...props}
        instructionText = {
          <Fragment>
            <h4>Jos valitsit kohdassa 1 “Kirjaudu sisään!”</h4>, sinut ohjataan kirjautumissivulle. Voit kirjautua Sensotrend-tunnuksillasi antamalla sähköpostiosoitteesi ja salasanasi (1) ja painamalla tämän jälkeen “OK”-painiketta (2).
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "Minulla on Sensotrend-käyttäjätunnus, mutta olen unohtanut salasanani." :
              <Fragment>
                <span className="answers"><img src={emojiSmilingFace} alt="" /> Ei hätää. Kirjautumis-sivulta löytyy linkki (1) uuden salasanan asettamista varten.</span>
                <figure>
                  <img src={setPwdImage} alt="Kirjautuminen Sensotrend Connect palveluun" />
                </figure>
              </Fragment>
          }
        }
        restContent = {
          <figure>
            <img src={loginImage} style={{maxWidth:"100%"}} alt="Kirjaudu sisään" />
          </figure>
        }
      />
    </section>
  )
}

export function Register(props) {
  return(
    <section>
      <InstructionBlock
       {...props}
        instructionText = {
          <Fragment>
            <h4>Jos valitsit kohdassa 1 “Rekisteröidy!”</h4>, sinut ohjataan rekisteröitymissivulle. Anna sivulle nimesi, sähköpostiosoitteesi ja valitse itsellesi salasana (1). Luo uusi salasana tätä käyttäjätunnusta varten. Älä käytä sellaista salasanaa, jota käytät muihin palveluihin kirjautuessasi. Paina tämän jälkeen “OK”-painiketta (2). Saat sähköpostiisi vahvistusviestin. 
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "En saa sähköpostiviestiä, missä vahvistuskoodi pitäisi olla." :
              <span className="answers">
                <img src={emojiSmilingFace} alt="" /> Oletko katsonut roskaposteja? Joskus palvelumme lähettämät viestit valitettavasti ohjautuvat sinne. 
                <br/><br/>
                Sähköpostien välittämisessä voi myös olla pieni viive. Kannattaa siis odotella hetki, jos viestiä ei heti tule.
              </span>
          }
        }
        restContent = {
          <Fragment>
            <figure>
              <img src={accountCreationImage} style={{maxWidth:"100%"}} alt="Rekisteröidy Sensotrend Connect palveluun" />
            </figure>
            Palvelu pyytää sinulta vahvistuskoodia, jonka sait sähköpostiisi. Voit vahvistaa kirjautumisesi sähköpostiviestissä olevalla linkillä tai vaihtoehtoisesti kirjoittaa koodin “Vahvistuskoodi”-kenttään (1) ja painaa “OK”-painiketta (2). 
            <figure>
              <img src={checkEmailImage} alt="Tarkista sähköposti" />
            </figure>
            Kun käyttäjätunnuksesi on rekisteröity onnistuneesta, näkyy onnistuneesta rekisteröitymisestä kertova viesti. Paina nyt "Eteenpäin!" -painiketta (1). 
            <figure>
              <img src={loginComplete} style={{maxWidth:"50%"}} alt="Valmista tuli" />
            </figure>
          </Fragment>
        }
      />
    </section>
  )
}

export function SigninOmatietovaranto(props) {
  return (
    <section>
      <InstructionBlock
       {...props}
        instructionText = {
          <Fragment>
            <h4>Seuraavaksi sinut ohjataan Omatietovarannon kirjautumiseen.</h4> Valitse tunnistustapa, suorita tunnistautuminen ja paina lopuksi tunnistautumisikkunan “Jatka palveluun” -painiketta (1).
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "Miksi minun pitää kirjautua erikseen Omatietovarantoon ja Sensotrend-palveluihin? Miksi yksi kirjautuminen ei riitä?" :
              <span className="answers">
                <img src={emojiSmilingFace} alt="" /> Omatietovaranto on Kanta-palveluihin kuuluva palvelu, jota ylläpitää Kela. Tämän vuoksi erillinen kirjautuminen Omatietovarantoon on tarpeen. Tunnistautuminen tarvitsee kuitenkin tehdä ainoastaan Sensotrend-palveluiden käyttöönoton yhteydessä. Palveluitamme käyttäessäsi sinun ei enää tarvitse huolehtia Omatietovarantoon kirjautumisesta.
              </span>
          }
        }
        restContent = {
          <figure>
            <img src={omakantaIdentificationImage} style={{maxWidth:"100%"}} alt="Omakanta tunnistautuminen" />
          </figure>
        }
      />
    </section>
  )
}

export function ApprovalOmatietovaranto(props) {
  return(
    <section>
      <InstructionBlock
       {...props}
        instructionText = {
          <Fragment>
            <h4>Jos tämä on ensimmäinen sovellus, jonka otat käyttöön Omatietovarannossa,</h4> pyytää palvelu sinua hyväksymään Omatietovarannon käyttöehdot. Lopuksi Omatietovaranto pyytää sinua hyväksymään Sensotrend Connect -sovelluksen käyttöoikeudet. Merkitse rasti käyttöehtojen hyväksymisen merkiksi (1) ja paina sen jälkeen “Hyväksyn”-painiketta (2). 
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "Mihin tietoni päätyvät, jos annan Sensotrend Connectille luvan käsitellä tietojani?" :
              <span className="answers">
                <img src={emojiSmilingFace} alt="" /> Palvelumme ei luovuta tietojasi eteenpäin ilman lupaasi. Emme myöskään tallenna itse tietojasi tai käytä niitä profilointiin.
                <br/>
                <br/>
                Sensotrend Connect -palvelu tallentaa tietojasi Omatietovarantoon, josta muut palvelut voivat hyödyntää niitä. Tämäkin tapahtuu kuitenkin vain sinun luvallasi. Jokainen palvelu pyytää erikseen lupaa tietojesi käsittelyyn.
              </span>
          }
        }
        restContent = {
          <figure>
            <img src={omakantaApprovalImage} style={{maxWidth:"100%"}} alt="Omakanta Sensotrend Connectin oikeuksien hyväksyminen" />
          </figure>
        }
      />
    </section>
  )
}

export function DoneSmiley() {
  return(
    <section>
      <p className="smiley-helper">
        <span className="smiley-helper-face"><img src={emojiGrinningFace} alt="" /></span>
        Ensimmäinen vaihe on nyt valmis. 
      </p>
      <p>Tarvitset seuraavaksi sovellukset tietojen siirtoon ja katseluun.</p>
    </section>
  )
}

export function Continue(props) {
  return(
    <section>
      <InstructionBlock
       {...props}
        instructionText = {
          <Fragment>
            <h4>Paina "Jatketaan!" -painiketta (1) jatkaaksesi.</h4> 
          </Fragment>
        }
        questionsAndAnswers = {
          {
            "Mitä voin tehdä nyt käyttöönotetulla Sensotrend Connect -palvelulla?" :
            <span className="answers">
                <img src={emojiSmilingFace} alt="" /> Sensotrend Connect on tietojen välityspalvelu, joka mahdollistaa tietojesi siirron Omatietovarantoon ja niiden lukemisen muita Sensotrend-palveluita käyttäen. Tämä palvelu ei toimi itsenäisesti, vaan on edellytys tietojesi siirtämiseen Omatietovarantoon ja niiden tehokkaaseen hyödyntämiseen sieltä.
              </span>
          }
        }
        restContent = {
          <figure>
            <img src={connectedImage} style={{maxWidth:"50%"}} alt="Sensotrend Connect liitetty" />
          </figure>
        }
        />
    </section>
  )
}

export function Content(props) {
  return (
    <Fragment>
      <Intro {...props} />
      <ConnectOmatietovaranto {...props} />
      <Signin {...props} />
      <Register {...props} />
      <SigninOmatietovaranto {...props} />
      <ApprovalOmatietovaranto {...props} />
      <DoneSmiley />
      <Continue {...props} />
    </Fragment>
  )
}

function Instructions() {

  return (
    <Fragment>
      <Header />
      <main id="instructions" style={{"--startCounterPrevValue": 0}}>
        <Content />
        <CallToAction action="/ohjeet/sensotrend-uploader" style={{float:'right'}}>Seuraava &rarr;</CallToAction>
      </main>
    </Fragment>
  );
}

export default Instructions;
