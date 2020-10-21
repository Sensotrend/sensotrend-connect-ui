import React, { Fragment, useEffect } from 'react';
import { Link, useLocation } from "react-router-dom";

import CallToAction from './CallToAction';
import InstructionBlock from './InstructionBlock';
import dashboardHomepageImage from './images/sensotrend_tarkastele_tietojasi_fi.png';
import sensotrendConnectLoginImage from './images/sensotrend_connect_kirjaudu_fi.png';
import dashboardSourcesImage from './images/sensotrend_dashboard_tietolahteet_fi.png';
import omakantaLoginImage from './images/omakanta_tunnistautuminen_fi.png';
import dashboardSharingLinkImage from './images/sensotrend_dashboard_linkki_tietojen_jakamiseen.png';
import dashboardSharingImage from './images/sensotrend_dashboard_tietojen_jakaminen.png';
import './instructions.css';

function InstructionsDashboardIntro() {
  
  // Quick fix for scrolltotop
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Fragment>
      <header>
        <h1>Käyttöönotto-ohjeet</h1>
        <h3>Tietojen tarkastelu</h3>
      </header>
      <main id="instructions" className="pg3">
        <section>
          <InstructionBlock
            instructionText = {
              <Fragment>
                <h4>Ota tietojesi tarkastelua varten käyttöön Sensotrend Dashboard -sovellus.</h4>
                <p>Pääset sovellukseen painamalla “Tarkastele tietoja!” -painiketta (1).</p>
              </Fragment>
            }
            questionsAndAnswers = {
              {
                "Onko minulla muita tapoja nähdä Sensotrend Uploaderilla Omatietovarantoon lataamiani tietoja?" :
                  <span>
                    😊 Tietoja pystyy tarkastelemaan myös Omatietovarannon käyttöliittymän kautta kirjautumalla Kanta-palveluihin.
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
                <h4>Seuraavaksi sinut ohjataan kirjautumissivulle.</h4> Kirjaudu Sensotrend-tunnuksillasi antamalla sähköpostiosoitteesi ja salasanasi (1) ja paina tämän jälkeen “OK”-painiketta (2). 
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
                      😊 Ensisijaisilla tietolähteillä tarkoitamme tietolähteitä, joista varsinaiset terveystiedot tulevat. Tätä tietoa voidaan rikastaa hyvinvointisovellusten ja -laitteiden tuottamalla tiedolla, mikä auttaa sinua oppimaan entistä enemmän hoitotasapainoosi vaikuttavista asioista. Tällaista hyvinvointitietoa välittäviä palveluita ja sovelluksia me nimitämme toissijaisiksi tietolähteiksi.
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
                <h4>Nyt Kanta-palvelu pyytää sinua tunnistautumaan Omakantaan.</h4> Valitse seuraavaksi tunnistautumistapa, suorita tunnistautuminen ja paina lopuksi tunnistautumisikkunan “Jatka palveluun” -painiketta (1). 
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
                <h4>Käyttöönotto on nyt valmis ja voit alkaa hyödyntämään laitteidesi keräämiä tietoja.</h4> Tätä ennen on kuitenkin hyvä käydä antamassa sinua hoitaville ammattilaisille lupa tietojesi katseluun. Tätä varten sinua hoitava terveydenhuollon yksikkö on lähettänyt sinulle pyynnön saada katsella tietojasi. Pyynnöt pääset näkemään klikkaamalla näkymän oikeassa yläkulmassa olevaa nimeäsi (1) ja valitsemalla “Tietojen jakaminen” (2).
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
                  😊 Kyllä on. Pystyt hallitsemaan antamiasi lupia tämän käyttöliittymän kautta. Pystyt perumaan luvan ja antamaan sen taas uudelleen aina kun haluat. Sinua hoitava terveydenhuollon ammattilainen ei pysty näkemään tietoja palvelumme kautta jos perut hänelle antamasi luvan. Huomioithan kuitenkin, että palveluidemme kautta välitettävät tiedot eivät ole käytettävissä ammattilaisen hoitaessa sinua, jos lupa ei ole voimassa.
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

        <section>
        <Fragment>
          <b>Ohjeita Omatietovarantoon tallennettujen tietojen katseluun ja hyödyntämiseen löydät <Link to="/ohjeet/dashboard">täältä</Link>.</b>
          <p></p>
        </Fragment>
        </section>

        <CallToAction action="/ohjeet/sensotrend-uploader">&larr; Edellinen</CallToAction>
      </main>
    </Fragment>
  );
}

export default InstructionsDashboardIntro;
