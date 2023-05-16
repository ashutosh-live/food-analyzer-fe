import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { PersistGate } from 'redux-persist/integration/react';
import { persistStore } from 'redux-persist';
import { Provider } from 'react-redux';

import { store } from './store';
import App from './App';

import reportWebVitals from './reportWebVitals';
import ToastNotification from './components/ToastNotification';
import Overlay from './components/Overlay';
import { hotjar } from 'react-hotjar';

const container = document.getElementById('root');
// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
const root = createRoot(container!);
const persistor = persistStore(store);
hotjar.initialize(
  Number(process.env.HOTJAR_hjid),
  Number(process.env.HOTJAR_hjsv)
);
root.render(
  <React.StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <BrowserRouter>
          <App />
          <Overlay />
          <ToastNotification />
        </BrowserRouter>
      </PersistGate>
    </Provider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
