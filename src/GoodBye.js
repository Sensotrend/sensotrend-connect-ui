import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';

function GoodBye() {
  const { t } = useTranslation('translations');
  return (
    <Fragment>
      <main id='privacy' className="textPage">
        <h1>Omatietovarannostä lähteminen</h1>
        <small>Päivitämme tätä sivua säännöllisesti, joten suosittelemme seuraamaan sitä pysyäksesi ajan tasalla muutoksista.</small>
        <hr/>
        <small>Päivitetty 13.10.2023</small>
        <p>
        Siirrämme Sensotrendillä tietojen tallennuspaikan Omatietovarannosta omaan tietovarantoonme. 
        Tämä muutos ei vaikuta Sensotrendin tuotteisiin, ja pyrimme jatkossakin parantamaan palveluitamme 
        – muutos koskee ainoastaan datan tallennuspaikkaa.
        </p>
        <h2>Syyt</h2>
        <p>
        Valitettavasti Omatietovaranto ei ole kehittynyt riittävästi tarjotakseen sujuvaa tietojen käyttöä, 
        ja siellä tehtävät kehityshankkeet ovat viivästyneet useilla vuosilla. 
        Omatietovarannon idea oli, että kansalainen voi hallinnoida monen eri hyvinvointipalvelun 
        tarjoajan sovelluksien tietoja sekä jakaa tietojaa monesta eri lähteestä terveydenhuollon 
        ammattilaisille.  
        </p>
        <p>
        Äskettäin tuli voimaan asiakastietolaki, ja THL asetti sitä täydentäviä määräyksiä, jotka 
        asettavat uusia vaatimuksia Omatietovarannossa oleville sovelluksille. Uudet määräykset 
        sisältävät savutettavuusselvityksiä ja tietoturvallisuuden auditointia. Molemmat ovat erittäin 
        tärkeitä asioita, mutta nämä määräykset koskevat lähinnä näiden dokumentoinnin auditoimista, 
        eikä itse saavutettavuutta ja tietoturvallisuutta. Ulkopuolisten tekemät auditoinnit, ja 
        ylimääräisen dokumentaation tuottaminen loisi merkittäviä kuluja.
        </p>
        <p>
        Olemme pettyneitä nykyiseen tilanteeseen, ja kaiken kaikkiaan Omatietovarannon kehitys on 
        ollut hidasta, ja olemme kohdanneet enemmän esteitä kuin kannustimia. Voit myös lukea lisää 
        päätöksen taustoista
        <a href='https://www.linkedin.com/posts/mikaelrinnetmaki_sote-digitalisaatio-kanta-activity-7114349863919628288-iOUT'> LinkedIn:stä</a>.

        </p>
        <h2>Mikä tulee muuttumaan</h2>
        <p>
        Tämä muutos mahdollistaa meille myös jatkossa paremman palveluiden kehityksen ja mahdollisuuden 
        yhdistellä omia tietojasi turvallisesti. Työskentelemme parhaillaan sen eteen, että voit helposti 
        päättää, mitä tiedoillesi tapahtuu tästä eteenpäin.
        </p>
        <h2>Aikataulu</h2>
        <p>
        Jotta voit jatkaa Sensotrendin palveluiden käyttöä, tiedotamme sinua, milloin voit halutessasi 
        kopioida tietosi Sensotrendin palveluun. Jos et tee mitään, tietosi säilyvät Omatietovarannossa 
        ja voit hallinnoida niitä kanta.fi -palvelun kautta.
        </p>
        <h2>Jatkossa</h2>
        <p>
        Päivitämme tätä sivua ja  jos sinulla on kysyttävää siirtymästä, ole hyvä ja ota yhteyttä 
        osoitteeseen: <a href='mailto: info@sensotrend.com'>info@sensotrend.com</a>. Pyrimme tekemään muutoksesta mahdollisimman saumattoman, 
        mutta jos ilmenee ongelmia, olethan meihin yhteydessä. Arvostamme myös palautettasi.
        </p>
      </main>
    </Fragment>
  );
}

export default GoodBye;
