import 'react-native-gesture-handler'; // MUST be first

import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';

import NavigationWrapper from './src/routes/root-navigation';
import { store, persistor } from './src/redux/store';

function App() {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <NavigationWrapper />
      </PersistGate>
    </Provider>
  );
}

export default App;