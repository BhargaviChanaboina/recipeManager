import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter } from 'react-router-dom'; 
import { RecipeProvider } from './ctxt';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    <RecipeProvider>
  <BrowserRouter>
      <App />
  </BrowserRouter>
     </RecipeProvider>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
