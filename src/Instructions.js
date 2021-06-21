import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';

import CallToAction from './CallToAction';
import InstructionBlock from './InstructionBlock';
import emojiSmilingFace from './images/emojiSmilingFaceWithSmilingEyes.png';
import emojiGrinningFace from './images/emojiGrinningFace.png';
import emojiThinkingFace from './images/emojiThinkingFace.png';
import welcomeImage from './images/sensotrend_connect_tervetuloa_fi.png';
import setPwdImage from './images/sensotrend_aseta_salasana_fi.png';
import signupImage from './images/sensotrend_connect_kirjautuminen_fi.png';
import loginImage from './images/sensotrend_connect_kirjaudu_fi.png';
import goToOmakantaImage from './images/sensotrend_siirry_omakantaan.png';
import loginComplete from './images/sensotrend_connect_valmista_tuli_fi.png'
import accountCreationImage from './images/sensotrend_connect_luo_kayttajatunnus_fi.png';
import checkEmailImage from './images/sensotrend_connect_tarkista_sposti_fi.png';
import omakantaIdentificationImage from './images/omakanta_tunnistautuminen_fi.png';
import omakantaApprovalImage from './images/omakanta_Sensotrend_Connect_hyvaksyminen_fi.png';
import pdf from './insructions/Sensotrend_kayttoon-otto.pdf';
import './instructions.css';

export function Header() {
  const { t } = useTranslation('translations');

  return (
    <header>
      <h1>{t('Deployment instructions')}</h1>
      <h3>{t('Connecting the service to Kanta PHR')}</h3>
    </header>
  )
}

export function Intro({isPrinting}) {
  const { t } = useTranslation('translations');

  return (
    <section>
      <p>
        {t('With the help of Sensotrend\'s service package, your information is stored in Kanta PHR and visualized in a way that supports your self-care.')} {t('A pdf version of the instructions can be found')} <a href={
          (isPrinting || navigator.userAgent === 'ReactSnap')
          ? `https://www.sensotrend.fi/connect${pdf}`
          : pdf
        } rel="noopener noreferrer" target="_blank">{t('here')}</a>.
      </p>
      <p className="smiley-helper">
        <span className="smiley-helper-face"><img src={emojiSmilingFace} alt="" /></span>
        {t('These instructions will help you set up a service package that you only need to do once.')}
      </p>
    </section>
  )
}

export function ConnectOmatietovaranto(props) {
  const { t } = useTranslation('translations');

  return (
    <section>
      <InstructionBlock
       {...props}
       instructionText = {
          <Fragment>
            <p>
              <h4>{t('Start by connecting the Sensotrend service to Kanta PHR.')}</h4>
            </p>
            {t('Go to')} <a href={t('https://www.sensotrend.fi/connect')} rel="noopener noreferrer" target="_blank">{t('https://www.sensotrend.fi/connect')}</a> {t('(1). Start deploying the service with the “Let’s continue!” button (2), after which the login page of our service will open for you. At this point, you can log in with your already existing Sensotrend usernames with the “Log in!” button (3) or register as a new user with the “Registration!” button (4).')}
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
              <img src={welcomeImage} alt={t('Welcome-page')} />
            </figure>
            <figure>
              <img src={signupImage} style={{maxWidth:"60%"}} alt={t('Logging in to Sensotrend Connect')} />
            </figure>
          </Fragment>
        }
      />
    </section>
  )
}

export function Signin(props) {
  const { t } = useTranslation('translations');

  return(
    <section>
      <InstructionBlock
       {...props}
        instructionText = {
          <Fragment>
            <h4>{t('If you selected “Log in!” in step 1')}</h4>{t(', you will be redirected to the login page. You can log in with your Sensotrend account by entering your email address and password (1) and then pressing the “OK” button (2).')}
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
            <img src={loginImage} style={{maxWidth:"100%"}} alt={t('Log in')} />
          </figure>
        }
      />
    </section>
  )
}

export function Register(props) {
  const { t } = useTranslation('translations');

  return(
    <section>
      <InstructionBlock
       {...props}
        instructionText = {
          <Fragment>
            <h4>{t('If you selected “Registration!” in step 1')}</h4>{t(', you will be redirected to the registration page. Enter your name, e-mail address and choose a password for yourself (1). Create a new password for this username. Do not use a password that you use to log in to other services. Then press the “OK” button (2). You will receive a confirmation email in your email.')} 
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
              <img src={accountCreationImage} style={{maxWidth:"100%"}} alt={t('Sign up for Sensotrend Connect')} />
            </figure>
            {t('The service will ask you for the verification code you received in your email. You can confirm your login with the link in the email or alternatively enter the code in the “Verification code” field (1) and press the “OK” button (2).')}
            <figure>
              <img src={checkEmailImage} alt={t('Check your email')} />
            </figure>
            {t('Once your username has been successfully registered, a successful registration message will be displayed. Now press “Log in!” button (1), then you can enter your email address and password (2) and press the “OK” button (3).')}
            <figure>
              <img src={loginComplete} style={{maxWidth:"100%"}} alt={t('Everything done')} />
            </figure>
          </Fragment>
        }
      />
    </section>
  )
}

export function SigninOmatietovaranto(props) {
  const { t } = useTranslation('translations');

  return (
    <section>
      <InstructionBlock
       {...props}
        instructionText = {
          <Fragment>
            <h4>{t('Next, you will be directed to My Kanta -Identification so that you can connect the service to Kanta PHR.')}</h4> {t('Now press “Navigate to My Kanta!” button (1).')}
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
          <Fragment>
            <figure>
              <img src={goToOmakantaImage} alt={t('Navigate to My Kanta')} />
            </figure>
            {t('Select the authentication method, perform the authentication and finally press the “Continue to service” button (1) in the authentication window.')}
            <figure>
              <img src={omakantaIdentificationImage} style={{maxWidth:"100%"}} alt="{t('Kanta identification')}" />
            </figure>
          </Fragment>
        }
      />
    </section>
  )
}

export function ApprovalOmatietovaranto(props) {
  const { t } = useTranslation('translations');

  return(
    <section>
      <InstructionBlock
       {...props}
        instructionText = {
          <Fragment>
            <p>
              <h4>{t('If this is the first application you have deployed in Kanta PHR,')}</h4> {t('the service asks you to accept the terms of use of Kanta PHR. Accept the terms of use, after which the service will automatically proceed to accept the access rights to Sensotrend\'s services.')}
            </p>
            {t('the service asks you to accept the terms of use of Kanta PHR. Accept the terms of use, after which the service will automatically proceed to accept the access rights to SensotrendKanta PHR will now ask you to accept the licenses for Sensotrend Connect. Press the “I Agree” button (1).')} 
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
            <img src={omakantaApprovalImage} style={{maxWidth:"100%"}} alt={t('Access rights for Sensotrend Connect')} />
          </figure>
        }
      />
    </section>
  )
}

export function DoneSmiley() {
  const { t } = useTranslation('translations');

  return(
    <section>
      <p className="smiley-helper">
        <span className="smiley-helper-face"><img src={emojiGrinningFace} alt="" /></span>
        {t('The first phase is now complete.')} 
      </p>
      <p>{t('Next, you need apps for data transfer and viewing.')}</p>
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
    </Fragment>
  )
}

function Instructions() {
  const { t } = useTranslation('translations');

  return (
    <Fragment>
      <Header />
      <main id="instructions" style={{"--startCounterPrevValue": 0}}>
        <Content />
        <CallToAction action="/instructions/sensotrend-uploader" style={{float:'right'}}>{t('Next step')} &rarr;</CallToAction>
      </main>
    </Fragment>
  );
}

export default Instructions;
