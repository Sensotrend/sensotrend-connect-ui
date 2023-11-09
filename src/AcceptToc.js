import { Link } from "react-router-dom";
import { useState } from "react";

const AcceptToc = () => {
  const [clickedAccept, setClickedAccept] = useState(false);
  const [clickedTransfer, setClickedTransfer] = useState(false);
  function clickAccept(e) {
    setClickedAccept(true);
    e.preventDefault();
    console.log('submit');
  }

  function clickTransfer(event) {
    event.preventDefault()
    setClickedTransfer(true);
  }

  return (
    <div>
      <h1>Päivitetyt käyttöehdot</h1>
      <p>
        Omatietovarannon käyttö osana Sensotrendin palveluita päättyy ja 1.12.2023 alkaen tallennamme tietosi omalle palvelimelleen.
        Hyväksymällä uudet käyttöehdot, pystyt jatkamaan Sensotrendin palveluita.
        Omatietovarannosta ei poisteta tietojasi tämän muutoksen yhteydessä.
        Kokonaisuudessaan löydät uudet käyttöehdot <a href="https://dev.sensotrend.fi/dashboard/eula">täältä</a>.
      </p>
      <p>
        Tulemme jatkossakin kunnioittamaan kansalaisen oikeuksia käsitellessämme terveys- ja hyvinvointitietoja.
        Panostamme vahvasti tietoturvaan ja -suojaan.
        Kaikki tulevaisuudessa eri pilvipalveluihin (kuten Google Fit, Dropbox, Wellmo jne.) tallennetut tiedot pysyvät kyseisissä palveluissa.
        Tarvittaessa haemme näitä tietoja omaan palveluumme esimerkiksi visualisointeja varten.
      </p>
      <p>
        Jatkossa Sensotrend Uploader -sovelluksella ladatut tiedot tallentuvat Sensotrendin palveluun,
        kun kyse on tähän mennessä ladatuista omatietovarantoon tallennetuista tiedoista.
      </p>
      <p>
        Lisää tietoa muutokseen johtaneista syistä löydät
        <Link style={{ 'marginLeft': '5px' }} to="/goodbye">
          täältä
        </Link>
      </p>

      {!clickedAccept && <>
        <p style={{ 'fontWeight': 'bold' }}>Painamalla tästä hyväksyn päivitetyt käyttöehdot</p>
        <a onClick={clickAccept} href="#" className="button primary">
          Hyväksy
        </a>
        <br />
        <p>Jos hyväksyt käyttöehdot, voit:
          <ul>
            <li>Jatkaa Sensotrendin palveluita aikaisempaan tapaan.</li>
            <li>Halutessasi ilmoittaa seuraavalla sivulla että siirrämme olemassaolevat tietosi Omatietovarannosta Sensotrendin palveluun</li>
            {/* <li>Ilmoittaa meille haluatko että siirrämme olemassaolevat tietosi Omatietovarannosta Sensotrendin palveluun</li> */}
          </ul>
        </p>
        <p>Mikäli et hyväksy uusia käyttöehtoja, voit myös poistaa käyttäjätilisi ja kaikki siihen liitetyt tiedot Sensotrendin palveluista <a href="https://sensotrend.com/dashboard/account">täältä</a></p>
      </>}
      {
        clickedAccept && !clickedTransfer &&
        <>
          <p style={{ 'fontWeight': 'bold' }}>Jos haluat, että siirrämme nykyiset tietosi Omatietovarannosta uuteen palveluun, paina alla olevasta napista</p>
          <a onClick={clickTransfer} href="#" className="button primary">
            Siirrä tiedot
          </a>
          <p>Kun olet painanut tästä, pyrimme siirtämään tietosi Omatietovarannosta ennen kuin yhteydet sinne katkeavat.</p>
        </>
      }
      {
        clickedAccept && clickedTransfer && 
        <>
          <p style={{ 'fontWeight': 'bold' }}>Kaikki kunnossa, pyrimme siirtämään tietosi Omatietovarannosta ennen kuin yhteydet sinne katkeavat, ja ilmoitamme prosessin etenemisestä.</p>
        </>
      }
    </div >
  );
};

export default AcceptToc;