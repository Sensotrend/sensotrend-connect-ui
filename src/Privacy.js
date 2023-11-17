import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';

function Privacy() {
  const { t } = useTranslation('translations');
  return (
    <Fragment>
      <header>
        <h1 id="tietosuoja">{t('Privacy')}</h1>
        <small>{t('Updated')} 13.10.2022</small>
      </header>
      <main id="eula">
        <p>
          {t('On this page, we explain how and why we collect information about you as a user of the Sensotrend services and how we take care of your privacy.')}
        </p>
        <p>
          {t('Sensotrend services includes Sensotrend Uploader, Sensotrend Connect and Sensotrend Dashboard software products.')}
        </p>
        <h2 id="mitatietojakeraamme">{t('What information do we collect?')}</h2>
        <p>
          {t('We only collect information from you that is relevant to the implementation of the service. We do not store your health data at all, but only pass it on to the MyKanta service, where it is available using access keys.')}
        </p>
        <p>
          {t('We collect the following information:')}
        </p>
        <ul>
          <li>
            {t('Your email address so that we can inform you about exceptional situations related to the use of the service and changes to the terms of use or this privacy statement.')}
          </li>
          <li>
            {t('The technical logs of the Internet server so that we can monitor the reliability of the operation of the service and find out the causes of possible errors.')}
          </li>
          <li>
            {t('Access tokens that allow the service to retrieve information from various data sources. These access tokens are created when you connect data sources to the service.')}
          </li>
          <li>
            {t('Possible fault notification permit, if you have issued it separately, as well as the time of granting the permit, so that we know whether you want us to notify you of service faults.')}
          </li>
          <li>
            {t('Possible data sharing permit, if you have given the healthcare provider permission to view your data, and the date of granting and possible revocation of the permission. In this regard, we also record information about healthcare professionals who have visited your information with your permission.')}
          </li>
          <li>
            {t('Possible communication permit, if you have issued it separately, as well as the time of granting the permit, so that we know if you want us to inform you about the development of the service and the opportunities to participate in the further development of the service.')}
          </li>
          <li>
            {t('Other possible information collected with your separate consent.')}
          </li>
        </ul>
        <h2 id="miksikeraammetietoja">{t('Why do we collect information?')}</h2>
        <p>
          {t('We collect information to implement a service that is valuable to you and to better develop our services to meet the needs of diabetics, their relatives and the professionals who care for them.')}
        </p>
        <h2 id="mitenkeraammejakasittelemmetietoja">
          {t('How do we collect and process information?')}
        </h2>
        <p>
          {t('In addition to the automatic data collection required for the technical implementation of the service, we only collect personal data when the service asks you for your information. We take the protection of your privacy seriously and will only collect and process your information when required to do so.')}
        </p>
        <p>{t('Your information will not be used for automated decision making or profiling.')}</p>
        <h2 id="automaattinentietojenkeraaminen">{t('Automatic data collection')}</h2>
        <p>
        {t('Information we collect automatically:')}
        </p>
        <ul>
          <li>{t('Internet server technical logs')}</li>
          <li>{t('Access tokens')}</li>
          <li>
            {t('Permissions you have given to view your information and information about when your information is viewed on the basis of the permission.')}
          </li>
        </ul>
        <h2 id="mitenvarmistammehenkilotietojentietosuojan">
          {t('How do we ensure the privacy of personal information?')}
        </h2>
        <p>
          {t('We comply with the appropriate administrative and IT measures required by the EU General Data Protection Regulation (GDPR) to protect your personal information. Each of our IT systems is evaluated from a security perspective and our security policies are constantly evolving.')}
        </p>
        <h2 id="oikeutesipalvelunkayttajana">{t('Your rights as a user of the service')}</h2>
        <p>
          {t('You have all the rights under the general EU data protection regulation, such as the right to have your data checked and to correct any errors, as well as the right to delete your data.')}
        </p>
        <p>
          {t('Requests regarding your rights should be sent to our Data Protection Officer, whose contact information can be found below.')}
        </p>
        <h2 id="tietojenpoistaminen">{t('Deleting the data')}</h2>
        <p>
          {t('Deleting the data is done by terminating the use of the service through the service interface. In this situation, the data stored about you will be deleted automatically and immediately, except for the technical logs.')}
        </p>
        <p>
          {t('Requests regarding your rights should be sent to our Data Protection Officer, whose contact information can be found below.')}
        </p>
        <h2 id="yhteystiedot">{t('Contact information')}</h2>
        <address>
          Sensotrend Oy<br />
          Tampellan esplanadi 19 A 55<br />
          33180 Tampere.
        </address>
        <p>
          {t('Data protection officer')} Mikael Rinnetmäki, <a
          href="mailto:privacy@sensotrend.com">privacy@sensotrend.com</a>.
        </p>
        <h2 id="muutoksetjapaivitykset">{t('Changes and updates')}</h2>
        <p>
          {t('We will update this privacy statement from time to time and notify you of any changes made if they in any way affect your rights or the processing of your information.')}
        </p>
      </main>
    </Fragment>
  );
}

export default Privacy;
