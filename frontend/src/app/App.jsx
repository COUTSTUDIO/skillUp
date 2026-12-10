import { Outlet, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import DefaultLayout from './layouts/DefaultLayout';
import {
  brand,
  footer,
  navLinks
} from '../features/portfolio';

export default function App() {
  return (
    <DefaultLayout
      brand={brand}
      navLinks={navLinks}
      footer={footer}
    >
      <Outlet />
    </DefaultLayout>
  );
}
