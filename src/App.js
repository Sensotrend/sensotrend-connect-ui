import React, { Suspense } from 'react';

import Routes from './Routes';
import { UserSettingsContextProvider } from './UserSettingsContext';
import './i18n';
import {DiabDossierContent} from "./ppx/DiabDossierContent";

function App() {
  return (
    <Suspense fallback={<DiabDossierContent>Loading...</DiabDossierContent>}>
      <UserSettingsContextProvider>
        <Routes />
      </UserSettingsContextProvider>
    </Suspense>
  );
}

export default App;
