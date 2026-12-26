/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { HomeView } from './views/HomeView';
import { AislesView } from './views/AislesView';
import { ProductDetailView } from './views/ProductDetailView';
import { CheckoutView } from './views/CheckoutView';

const AppShell: React.FC = () => {
  const { route } = useStore();
  const showFooter = route !== 'checkout' && route !== 'confirmation';

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header />
      {route === 'home' && <HomeView />}
      {route === 'aisles' && <AislesView />}
      {route === 'product' && <ProductDetailView />}
      {(route === 'checkout' || route === 'confirmation') && <CheckoutView />}
      {showFooter && <Footer />}
      <Toast />
    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}
