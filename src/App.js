import React from 'react';

import Routes from './Routes';
import { UserSettingsContextProvider } from './UserSettingsContext';

function App() {
  return (
    <UserSettingsContextProvider>
      <Routes />
    </UserSettingsContextProvider>
  );
}

export default App;
