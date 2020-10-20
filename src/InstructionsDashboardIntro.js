import React, { Fragment, useEffect } from 'react';
import { useLocation } from "react-router-dom";

import CallToAction from './CallToAction';
import InstructionBlock from './InstructionBlock';
import dashboardHomepageImage from './images/sensotrend_dashboard_homepage.png';
import sensotrendConnectLoginImage from './images/sensotrend_connect_kirjaudu_fi.png';
import dashboardSourcesImage from './images/sensotrend_dashboard_tietolahteet_fi.png';
import omakantaLoginImage from './images/omakanta_tunnistautuminen_fi.png';
import dashboardSharingLinkImage from './images/sensotrend_dashboard_linkki_tietojen_jakamiseen.png';
import dashboardSharingImage from './images/sensotrend_dashboard_tietojen_jakaminen.png';
import './instructions.css';

function InstructionsDashboardIntro({isPrinting = false}) {
  
  // Quick fix for scrolltotop
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Fragment>
      <header>
        <h1>Käyttöohjeet</h1>
        <h3>Sensotrend Dashboard käyttöönotto</h3>
      </header>
      <main id="instructions" className="pg3">
        <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Otamme vielä käyttöön Sensotrend Dashboard -sovelluksen tietojesi katselua varten.</h4> Sovelluksen löydät osoitteesta <a href="https://www.sensotrend.fi/dashboard">https://www.sensotrend.fi/dashboard</a>.
                <p>Paina “Aloita käyttö tästä!” -painiketta (1) aloitussivulla.</p>
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Linkki ei aukea." :
                  <span>
                    😊 Yritä kopioida tai kirjoittaa osoite internet-selaimen osoitekenttään.
                  </span>
              }
            }
          />
        <figure>
          <img src={dashboardHomepageImage} alt="Dashboard etusivu" />
        </figure>
        </section>

        <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Seuraavaksi sinut ohjataan kirjautumissivulle.</h4> Voit kirjautua Sensotrend-tunnuksillasi antamalla sähköpostiosoitteesi ja salasanasi (1) ja painamalla tämän jälkeen “OK”-painiketta (2). 
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Olen jo kirjautunut/rekisteröitynyt käyttöönoton aiemmissa vaiheissa. Miksi minun pitää kirjautua/rekisteröityä uudelleen?" :
                  <span>
                    😊 Tämä onkin hyvä kysymys! Tällä hetkellä palvelumme on toteutettu niin, että jokainen sovellus vaatii omaa kirjautumistaan. Kehitämme kuitenkin jatkuvasti palveluitamme entistä käyttäjäystävällisemmiksi ja sisäänkirjautumisen sujuvoittaminen on yksi tulevaisuuden kehitysideoistamme.
                  </span>
              }
            }
          />
          <figure>
            <img src={sensotrendConnectLoginImage} alt="Sensotrend Connect Login" />
          </figure>
        </section>

        <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Kirjautumisen jälkeen avautuu tietolähteiden valintaikkuna.</h4> Valitse tietolähteeksi Omatietovaranto (1). 
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Mitä näkymässä olevat ensisijaiset ja toissijaiset tietolähteet ovat?" :
                  <Fragment>
                    <span>
                      😊 Ensisijaisilla tietolähteillä tarkoitamme tietolähteitä, joista varsinainen terveystiedot tulevat. Tätä tietoa voidaan rikastaa hyvinvointisovellusten ja laitteiden tuottamalla tiedolla, joka auttaa sinua oppimaan entistä enemmän hoitotasapainoosi vaikuttavista asioista. Tällaista hyvinvointitietoa välittäviä palveluita ja sovelluksia me nimitämme toissijaisiksi tietolähteiksi.
                    </span>
                  </Fragment>,
                  "Miten saan liitettyä palveluun muita tietolähteitä, kuten ravintopäiväkirjan tai urheilusovelluksia?" :
                  <span>
                    😊 Ohje/vastaus tähän….
                  </span>
              }
            }
          />
          <figure>
            <img src={dashboardSourcesImage} alt="Dashboard tietolähteet" />
          </figure>
        </section>

        <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Nyt Kanta-palvelu pyytää sinua tunnistautumaan Omakantaan.</h4> Valitse seuraavaksi tunnistustapa, suorita tunnistautuminen ja paina lopuksi tunnistautumisikkunan “Jatka palveluun” -painiketta (1). 
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Miksi taas pitää kirjautua Omatietovarantoon?" :
                <Fragment>
                  <span>
                    😊 Omatietovarannon näkökulmasta tietojasi näyttävä sovellus on eri asia kuin tietoja sinne kirjoittava sovellus. Molemmilla sovelluksilla on oma käyttölupansa, joita sinä voit hallita itsenäisesti. Tämän vuoksi toinen kirjautuminen Omatietovarantoon on tarpeen. Tämä kirjaantuminen on tarpeen vain palvelun käyttöönottovaiheessa. Palvelua käyttäessäsi sinun ei tarvitse kirjautua Omatietovarantoon enää uudelleen.
                  </span>
                </Fragment>
              }
            }
          />
          <figure>
            <img src={omakantaLoginImage} alt="Omakanta login" />
          </figure>
        </section>

        <section>
          <p class="smiley-helper">
            <span class="smiley-helper-face">😊</span>
            Enää yksi asetus ja sitten on valmista! 
          </p>
        </section>

        <section>
        <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Käyttöönotto on nyt valmis ja voit alkaa hyödyntää laitteidesi keräämiä tietoja.</h4> Tätä ennen on kuitenkin hyvä käydä antamassa sinua hoitavalle ammattilaiselle lupa tietojesi katseluun. Tätä varten sinua hoitava terveydenhuollon yksikkö on lähettänyt sinulle pyynnön saada katsella tietojasi. Pyynnöt pääset näkemään klikkaamalla näkymän oikeassa yläkulmassa olevaa nimeäsi (1) ja valitsemalla “Tietojen jakaminen” (2).
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Kenelle tietoni päätyvät, jos annan terveydenhuollon yksikölle luvan katsella niitä?" :
                <span>
                  😊 Ainoastaan sinua hoitava terveydenhuollon ammattilainen pystyy katselemaan tietojasi hänen käytössään olevan potilastietojärjestelmän avulla. Tähän pätevät aivan samat käytännön kuin muihinkin tietoihisi, joita sinua hoitava ammattilainen joutuu käsittelemään sinua hoitaessaan.
                </span>
              }
            }
          />
          <figure>
            <img src={dashboardSharingLinkImage} alt="Dashboard Sharing" />
          </figure>
        </section>

        <section>
        <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Kun klikkaat sinua hoitavan terveydenhuollon yksikön lähettämän luvituspyynnön “Salli”-painiketta (1),</h4> saa kyseinen terveydenhuollon yksikkö luvan katsella tietojasi. 
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Onko minulla mahdollisuus perua antamani lupa?" :
                <Fragment>
                  <span>
                  😊 Kyllä on. Pystyt hallitsemaan antamiasi lupi tämän käyttöliittymän kautta. Pystyt perumaan luvan ja antamaan sen taas uudelleen aina kun haluat. Sinua hoitava terveydenhuollon ammattilainen ei pysty näkemään tietoja palvelumme kautta jos perut hänelle antamasi luvan. Huomioitahan kuitenkin, että palveluidemme kautta välitettävät tiedot eivät ole käytettävissä ammattilaisen hoitaessa sinua, jos lupa ei ole voimassa..
                  </span>
                </Fragment>
              }
            }
          />
          <figure>
            <img src={dashboardSharingImage} alt="Dashboard Sharing" />
          </figure>
        </section>

        
        <section>
          <p class="smiley-helper">
            <span class="smiley-helper-face">🤗</span>
            Valmista tuli! <br/><br/>Palvelukokonaisuus on nyt otettu onnistuneesti käyttöösi! 
          </p>
        </section>

        {isPrinting ?
          null :
          <Fragment>
            <CallToAction action="/ohjeet/sensotrend-uploader">&larr; Takaisin</CallToAction>
            <CallToAction action="/ohjeet/linkit" style={{float:'right'}}>Seuraava &rarr;</CallToAction>
          </Fragment>
        }
      </main>
    </Fragment>
  );
}

export default InstructionsDashboardIntro;
