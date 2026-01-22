import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { createHashRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom';

import ErrorPage from './pages/Error.jsx'; 
import { Welcome, ContactsList, AdminArea, contactsListLoader } from './pages/Static.jsx'; 
import ContactPage, { contactLoader, ContactHistory } from './pages/Contact.jsx'; 

const router = createHashRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />} errorElement={<ErrorPage />}>
      
      <Route index element={<Welcome />} />

      <Route 
        path="contacts" 
        element={<ContactsList />} 
        loader={contactsListLoader} 
      />

      <Route 
        path="contact/:contactId" 
        element={<ContactPage />} 
        loader={contactLoader}
        errorElement={<ErrorPage />}
      >
          <Route path="history" element={<ContactHistory />} />
      </Route>

      <Route path="admin" element={<AdminArea />} />
      
      <Route path="*" element={<ErrorPage />} />
    </Route>
  )
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);