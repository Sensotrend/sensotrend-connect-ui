import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';

import i18n from './i18n.js';
import emojiSmilingFace from './images/emojiSmilingFaceWithSmilingEyes.png';
import emojiHuggingFace from './images/emojiHuggingFace.png';
import emojiGrinningSweat from './images/emojiGrinningSweat.png';

import InstructionBlock from './InstructionBlock';
import { uploaderLogin2Image } from './imageLanguageHandler/uploaderLogin2.js';
import { uploaderSelectDeviceImage } from './imageLanguageHandler/uploaderAnimas1.js';
import { uploaderSendDeviceImage } from './imageLanguageHandler/uploaderAnimas2.js';
import { uploaderUploadingImage } from './imageLanguageHandler/uploaderAnimas3.js';
import { uploaderFinishImage } from './imageLanguageHandler/uploaderAnimas4.js';
import { uploaderChooseDevicesImage } from './imageLanguageHandler/uploaderAnimasProblem1.js';
import { uploaderTryAgainImage } from './imageLanguageHandler/uploaderAnimasProblem2.js';
import { uploaderScrollImage } from './imageLanguageHandler/uploaderScroll.js';
import { uploaderSearchWinImage } from './imageLanguageHandler/uploaderSearchWin.js';
import omatietovarantoImage from './images/omatietovaranto.png';
import animasCableImage from './images/animas_cable.png';
import animasIRImage from './images/animas_IR.png';
import './instructions.css';

export function UploaderLogin(props) {
  const { t } = useTranslation('translations');
  
  return(
    <section>
      <InstructionBlock
      {...props}
        instructionText = {
          <Fragment>
            <h4>{t('When launched, the Sensotrend Uploader will open a login page for you if you are not already logged in to our service.')}</h4> 
            <p>{t('Enter the email address that serves as your username and the password for Sensotrend services (1) and then press the “Log in” button (2). If you select “Remember me” (3) on this page, you will be logged in automatically in the future.')}</p>
          </Fragment>
        }
        questionsAndAnswers = {
          {
            [t('How do I start the Sensotrend Uploader?')] :
              <Fragment>
                <span className="answers">
                  <img src={emojiSmilingFace} alt="Emoji Smiling Face" /> {t('The Sensotrend Uploader is installed on your computer if you have completed the steps in our installation instructions. If the Sensotrend Uploader is not found on your desktop, you can try to search for it using the search function in the lower left corner of the screen (Windows).')}
                </span>
                <figure>
                  <img 
                    src={uploaderSearchWinImage[i18n.language]?.() || uploaderSearchWinImage['en']()}
                    alt={t('Search function')} 
                  />
                </figure>
              </Fragment>
          }
        }
        restContent = {
          <figure>
            <img 
              src={uploaderLogin2Image[i18n.language]?.() || uploaderLogin2Image['en']()}
              alt={t('Sensotrend Uploader, login view')} 
            />
          </figure>
        }
      />
    </section>
  )
}

export function UploaderChooseDevices(props) {
  const { t } = useTranslation('translations');
  
  return(
    <section>
      <InstructionBlock
      {...props}
        instructionText = {
          <Fragment>
            <h4>{t('On first use, the Sensotrend Uploader will ask you to select the devices you are using.')}</h4> 
            <p>{t('Select')} "Animas" {t('from the list (1) and press the “Done” button (2).')}</p>
          </Fragment>
        }
        questionsAndAnswers = {
          {
            [t('I cannot find Animas on the list.')] :
              <Fragment>
                <span className="answers">
                  <img src={emojiSmilingFace} alt="Emoji Smiling Face" /> {t('The list is so long that it does not fit on the screen at once. You can scroll through the list in the bar on the right side of the view (1).')}
                </span>
                <figure>
                  <img 
                    src={uploaderScrollImage[i18n.language]?.() || uploaderScrollImage['en']()}
                    alt={t('Searching the right device from the list')} 
                  />
                </figure>
              </Fragment>
          }
        }
        restContent = {
          <figure>
            <img 
              src={uploaderSelectDeviceImage[i18n.language]?.() || uploaderSelectDeviceImage['en']()}
              alt={t('Device selection view')} 
            />
          </figure>
        }
      />
    </section>
  )
}

export function UploaderOmatietovaranto(props) {
  const { t } = useTranslation('translations');
  
  return(
    <section>
      <InstructionBlock
      {...props}
        instructionText = {
          <Fragment>
            <h4>{t('The Sensotrend Uploader application window should look like this.')}</h4> 
            <p>{t('To upload your data, connect the IR cable to a USB port on your computer. Then disconnect the insulin pump and switch it to “Suspend” mode. Insert the IR cable and insulin pump as shown so that the infrared connection is established. Finally, press the “Submit” button (1).')}</p>
          </Fragment>
        }
        questionsAndAnswers = {
          {
            [t('Animas does not appear in the Sensotrend Uploader application window.')] :
              <Fragment>
                <span className="answers">
                  <img src={emojiSmilingFace} alt="Emoji Smiling Face" /> {t('To display it, select “Choose Devices” (1) from the drop-down menu in the upper right corner, then select from the list')} Animas {t('(2) and by pressing the “Done” button (3).')}
                </span>
                <figure>
                  <img 
                    src={uploaderChooseDevicesImage[i18n.language]?.() || uploaderChooseDevicesImage['en']()}
                    style={{ maxWidth: '100%' }}
                    alt={t('Select devices')} 
                  />
                </figure>
              </Fragment>,
            [t('What is an IR cable?')] :
              <Fragment>
                <span className="answers">
                  <img src={emojiSmilingFace} alt="Emoji Smiling Face" /> {t('The required cable is an IR cable for infrared connection, as shown, which is typically supplied with the insulin pump. Without this cable, you will not be able to unload data from your Animas insulin pump.')}
                </span>
                <figure>
                  <img src={animasCableImage} alt={t('Animas cable')} />
                </figure>              
              </Fragment>,
            [t('I can\'t make an infrared connection between my computer and my insulin pump.')] :
              <Fragment>
                <span className="answers">
                <img src={emojiSmilingFace} alt="Emoji Smiling Face" /> {t('Align the back of the pump with the end of the infrared cable as shown. Ideally, the cable and device are a few inches apart. If the pump and IR adapter do not communicate, try turning the cable end to the side or lifting the IR adapter to get the pump and cable more focused.')}
              </span>             
              </Fragment>,
            [t('Unable to upload data. An error message is displayed.')] :
              <Fragment>
                <span className="answers">
                  <img src={emojiSmilingFace} alt="Emoji Smiling Face" /> {t('The application cannot connect to your device for some reason. Try reconnecting')} {t('your insulin pump')} {t('to your computer and then press the “Try again” button (1). If that doesn’t help either, go through the checklist below.')}
                </span>
                <figure>
                  <img 
                    src={uploaderTryAgainImage[i18n.language]?.() || uploaderTryAgainImage['en']()}
                    alt={t('Retry')} 
                  />
                </figure>
                <span>
                  <p><b>{t('Checklist to diagnose the problem')}</b></p>
                  <p>1. {t('Make sure you have installed the latest version of Sensotrend Uploader.')}</p>
                  <p>2. {t('Disconnect the IR cable from the computer and reconnect it. Please wait a moment before pressing the “Upload” button again.')}</p>
                  <p>3. {t('If you are using a USB hub, disconnect it and reconnect it to the computer. Wait a moment before pressing the “Upload” button again.')}</p>
                  <p>4. {t('If you\'re using a Windows computer, make sure you\'ve installed the latest Windows updates, as a lack of updates can prevent your computer from recognizing your device correctly.')}</p>                 
                </span>
              </Fragment>
          }
        }
        restContent = {
          <Fragment>
            <figure>
              <img 
              src={uploaderSendDeviceImage[i18n.language]?.() || uploaderSendDeviceImage['en']()}
              alt={t('Upload')} 
            />
            </figure>
            <figure>
              <img src={animasIRImage} alt={t('Animas IR connection')} />
            </figure> 
          </Fragment>
        }
      />   
    </section>
  )
}

export function UploaderTransfer(props) {
  const { t } = useTranslation('translations');

  return(
    <section>
      <InstructionBlock
      {...props}
        instructionText = {
          <Fragment>
            <h4>{t('After starting the data transfer, the “Upload” button will be replaced by a message (1) indicating the progress of the data transfer.')}</h4>
          </Fragment>
        }
        questionsAndAnswers = {
          {
            [t('Data transmission stops and does not appear to continue at all.')] :
              <span className="answers">
                <img src={emojiGrinningSweat} alt="Emoji Grinning Face with Sweat" /> {t('Unfortunately, the data transfer takes a while. So wait for a moment. If the data is not sent in 10 minutes, there is probably something really wrong.')}

              </span>
          }
        }
        restContent = {
          <figure>
            <img 
              src={uploaderUploadingImage[i18n.language]?.() || uploaderUploadingImage['en']()}
              alt={t('Uploading')} 
            />
          </figure>
        }
      />
    </section>
  )
}

export function UploaderComplete(props) {
  const { t } = useTranslation('translations');
  
  return(
    <section>
      <InstructionBlock
      {...props}
        instructionText = {
          <Fragment>
            <h4>{t('When the upload is complete, the Sensotrend Uploader application window will look like this.')}</h4> 
            <p>{t('The data has now been uploaded successfully. Transferring a large amount of data takes a while, so in some cases the data sent to it will not appear for half an hour. Once the data has been transferred, you can view it by clicking the “See data” button (1).')}</p>
          </Fragment>
        }
        questionsAndAnswers = {
          {
            [t('I uploaded my data to the PHR, but it doesn\'t appear there.')] :
              <span className="answers">
                <img src={emojiSmilingFace} alt="Emoji Smiling Face" /> {t('When there is a lot of data to send, it does not immediately appear in the PHR. You should check back in half an hour. Then they will probably already show up.')}
              </span>
          }
        }
        restContent = {
          <figure>
            <img 
              src={uploaderFinishImage[i18n.language]?.() || uploaderFinishImage['en']()}
              alt={t('Ready')} 
            />
          </figure>
        }
      />
    </section>
  )
}

export function Content(props) {
  return(
    <Fragment>
      <UploaderLogin {...props}/>
      <UploaderChooseDevices {...props} />
      <UploaderOmatietovaranto {...props} />
      <UploaderTransfer {...props} />
      <UploaderComplete {...props} />
    </Fragment>
  )
}

function InstructionsUploaderAnimas(props) {
  const { t } = useTranslation('translations');

  const isPrinting = (window.location.search.slice(1) === 'print');
  document.body.style.background = (isPrinting) ? "white" : null;
  
  return (
    <Fragment>
      <header>
        <h1>{t('User Instructions')}</h1>
        <h3>Sensotrend Uploader - Animas</h3>
      </header>
      <main id="instructions" style={{"--startCounterPrevValue": 0}}>
        <section>
          <p className="smiley-helper">
            <span className="smiley-helper-face"><img src={emojiHuggingFace} alt="Emoji Hugging Face" /></span>
            {t('Here are instructions for you to upload the data from Animas Ping and Vibe insulin pumps to the PHR!')}
          </p>
        </section>

        <Content isPrinting={isPrinting} />

        <section>
          <p className="smiley-helper">
            <span className="smiley-helper-face"><img src={emojiHuggingFace} alt="Emoji Hugging Face" /></span>
            {t('The data has now been successfully uploaded! You can view them with Sensotrend Dashboard application or directly from the user interface in the PHR.')}
          </p>
          <h4>{t('Instructions and tips for viewing and utilizing your information with Sensotrend Dashboard application can be found from this')} <a href="https://www.sensotrend.fi/dashboard/helpIntro"> {t('instruction.')}</a></h4>
          <p />
          <h4>{t('LocalPHRInstruction-BoldText')}</h4>
          <p>
          {t('LocalPHRInstruction-TextPart1')} <a href="{t('LocalPHRInstruction-Link')}" rel="noopener noreferrer" target="_blank">{t('LocalPHRInstruction-Link')}</a> {t('LocalPHRInstruction-TextPart2')}
          </p>
          <figure>
            <img src={omatietovarantoImage} alt={t('LocalPHRInstruction-Alt')} />
          </figure>
        </section>
        
        {isPrinting ?
        /* Separate QA section here */
        <section id="QAforPrinting">
          <Fragment>
            <h1>{t('Questions and answers')}</h1>
            <UploaderLogin questionAnswerOnly isPrinting />
            <span>{t('section')}</span>
            <UploaderChooseDevices questionAnswerOnly isPrinting />
            <span>{t('section')}</span>
            <UploaderOmatietovaranto questionAnswerOnly isPrinting />
            <span>{t('section')}</span>
            <UploaderTransfer questionAnswerOnly isPrinting />
            <span>{t('section')}</span>
            <UploaderComplete questionAnswerOnly isPrinting />
          </Fragment>
        </section>
          : null 
        }
      </main>
    </Fragment>
  );
}

export default InstructionsUploaderAnimas;
