import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

import "./styles/polish.css";

import Layout from "./components/layout/Layout";
import PageLoader from "./components/ui/PageLoader";
import HomePage from "./pages/HomePage";

const ShopPage = lazy(() => import("./pages/ShopPage"));
const ProductDetailPage = lazy(() => import("./pages/ProductDetailPage"));
const CollectionsPage = lazy(() => import("./pages/CollectionsPage"));
const CheckoutPage = lazy(() => import("./pages/CheckoutPage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const WishlistPage = lazy(() => import("./pages/WishlistPage"));
const AccountPage = lazy(() => import("./pages/AccountPage"));
const InfoPage = lazy(() => import("./pages/InfoPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

function Lazy({ children }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />

        <Route path="shop" element={<Lazy><ShopPage /></Lazy>} />
        <Route path="new-arrivals" element={<Lazy><ShopPage preset="new" /></Lazy>} />
        <Route path="collections" element={<Lazy><CollectionsPage /></Lazy>} />
        <Route path="product/:slug" element={<Lazy><ProductDetailPage /></Lazy>} />
        <Route path="checkout" element={<Lazy><CheckoutPage /></Lazy>} />
        <Route path="about" element={<Lazy><AboutPage /></Lazy>} />
        <Route path="wishlist" element={<Lazy><WishlistPage /></Lazy>} />
        <Route path="account" element={<Lazy><AccountPage /></Lazy>} />

        <Route path="support" element={<Lazy><InfoPage page="support" /></Lazy>} />
        <Route path="shipping-returns" element={<Lazy><InfoPage page="shipping" /></Lazy>} />
        <Route path="privacy-policy" element={<Lazy><InfoPage page="privacy" /></Lazy>} />
        <Route path="terms" element={<Lazy><InfoPage page="terms" /></Lazy>} />

        <Route path="*" element={<Lazy><NotFound /></Lazy>} />
      </Route>
    </Routes>
  );
}