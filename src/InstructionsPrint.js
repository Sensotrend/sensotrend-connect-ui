import React, { Fragment, Children, useEffect, useState } from 'react';
import { useLocation } from "react-router-dom";
import useDetectPrinting from './useDetectPrinting';
import { 
  Content as ConnectContent, 
  Header as ConnectHeader,
  ConnectOmatietovaranto,
  Signin,
  Register,
  SigninOmatietovaranto,
  Continue
  } from './Instructions';
  import {
    Content as UploaderContent, 
    Header as UploaderHeader,
    UploaderDeviceOptions,
    UploaderDownload,
    UploaderInstallPhase,
    UploaderUnzip,
    UploaderInstall,
    UploaderCheckbox,
    TransferDataView,
    UploaderStartUp,
    UploaderLogin,
    UploaderChooseDevices,
    DeviceTransferGuidesLinks,
    TransferDoneCheckbox,
  } from './InstructionsUploader'

import { Content as DashboardContent, 
  Header as DashboardHeader,
  Continue as DashboardContinue,
  DashboardSignin,
  DashboardSources,
  OmakantaLogin,
  DashboardSharing,
  DashboardSharingAllow
} from './InstructionsDashboardIntro';

import InstructionBlock from './InstructionBlock';
import './instructions.css';


function InstructionsPrint() {
  
  const isPrinting = useDetectPrinting();

  if (isPrinting) {
    // Cannot override body with @media print {body...} , so override it here
    document.body.style.background = "white";
  } else {
    document.body.style.background = null;
  }
  
  return (
    <main id="instructions" style={{"--startCounterPrevValue": 0}}>
      <ConnectHeader />
      <ConnectContent isPrinting={isPrinting} />

      <UploaderHeader />
      <UploaderContent isPrinting={isPrinting} />

      <DashboardHeader />
      <DashboardContent isPrinting={isPrinting} />

      {/* Separate QA section here */}
      <section id="QAforPrinting">
        <h1>Kysymys & Vastaus -osio</h1>
        {/* Sensotrend Connect */}
        <span>Kohta</span>
          <ConnectOmatietovaranto questionAnswerOnly isPrinting={isPrinting} />
        <span>Kohta</span>
          <Signin questionAnswerOnly isPrinting={isPrinting} />
        <span>Kohta</span>
          <Register questionAnswerOnly isPrinting={isPrinting} />
        <span>Kohta</span>
          <SigninOmatietovaranto questionAnswerOnly isPrinting={isPrinting} />
        <span>Kohta</span>
          <Continue questionAnswerOnly isPrinting={isPrinting} />
        {/* Sensotrend Uploader */}
        <span>Kohta</span>
          <UploaderDeviceOptions questionAnswerOnly isPrinting={isPrinting} />
        <span>Kohta</span>
          <UploaderDownload questionAnswerOnly isPrinting={isPrinting} />
        <span>Kohta</span>
          <UploaderInstallPhase questionAnswerOnly isPrinting={isPrinting} />
        <span>Kohta</span>
          <UploaderUnzip questionAnswerOnly isPrinting={isPrinting} />
        <span>Kohta</span>
          <UploaderInstall questionAnswerOnly isPrinting={isPrinting} />
        <span>Kohta</span>
          <UploaderCheckbox questionAnswerOnly isPrinting={isPrinting} />
        <span>Kohta</span>
          <TransferDataView questionAnswerOnly isPrinting={isPrinting} />
        <span>Kohta</span>
          <UploaderStartUp questionAnswerOnly isPrinting={isPrinting} />
        <span>Kohta</span>
          <UploaderLogin questionAnswerOnly isPrinting={isPrinting} />
        <span>Kohta</span>
          <UploaderChooseDevices questionAnswerOnly isPrinting={isPrinting} />
        <span>Kohta</span>
          <DeviceTransferGuidesLinks questionAnswerOnly isPrinting={isPrinting} />
        <span>Kohta</span>
          <TransferDoneCheckbox questionAnswerOnly isPrinting={isPrinting} />
        {/* Sensotrend Dashboard */}
        <span>Kohta</span>
          <DashboardContinue questionAnswerOnly isPrinting={isPrinting} />
        <span>Kohta</span>
          <DashboardSignin questionAnswerOnly isPrinting={isPrinting} />
        <span>Kohta</span>
          <DashboardSources questionAnswerOnly isPrinting={isPrinting} />
        <span>Kohta</span>
          <OmakantaLogin questionAnswerOnly isPrinting={isPrinting} />
        <span>Kohta</span>
          <DashboardSharing questionAnswerOnly isPrinting={isPrinting} />
        <span>Kohta</span>
          <DashboardSharingAllow questionAnswerOnly isPrinting={isPrinting} />
      </section>
        
    </main>
  );
}

export default InstructionsPrint;
