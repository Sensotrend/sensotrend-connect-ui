import React, { Suspense } from 'react';

import Routes from './Routes';
import { UserSettingsContextProvider } from './UserSettingsContext';
import { DiabDossierContent } from "./ppx/DiabDossierContent";
import './i18n';

function App() {
  return (
    <DiabDossierContent>
      <Suspense fallback={<div>Laden...</div>}>
        <UserSettingsContextProvider>
          <Routes />
        </UserSettingsContextProvider>
      </Suspense>
    </DiabDossierContent>
  );
}

export default App;
