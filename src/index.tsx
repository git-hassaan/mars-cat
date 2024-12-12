import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import 'react-app-polyfill/ie11';
import 'react-app-polyfill/stable';
import './i18n';


const container: any = document.getElementById('root');
const root = createRoot(container);

root.render(
  <App />
);

reportWebVitals();