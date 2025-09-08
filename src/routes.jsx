import React from 'react';
import { Routes, Route } from 'react-router-dom';
import UrlShortener from './components/UrlShortener';
import Statistics from './components/Statistics';
import RedirectHandler from './components/RedirectHandler';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<UrlShortener />} />
      <Route path="/stats" element={<Statistics />} />
      <Route path=":shortcode" element={<RedirectHandler />} />
    </Routes>
  );
}
