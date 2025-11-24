import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Home from './Home';
import LatestPhotos from "./LatestPhotos";
import ImageDetail from './ImageDetails';

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <BrowserRouter>
    <App/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/latest" element={<LatestPhotos/>} />
      <Route path="/image/:date" element={<ImageDetail/>} />

    </Routes>
      </BrowserRouter> 
   
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
