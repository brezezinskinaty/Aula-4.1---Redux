import { registerRootComponent } from 'expo';
import { Provider } from 'react-redux';

import App from './App';
import { store } from './src/store';

function Root() {
  return (
    <Provider store={store}>
      <App />
    </Provider>
  );
}

registerRootComponent(Root);
