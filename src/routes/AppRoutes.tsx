import { Route, Routes } from 'react-router-dom'
import { ScrollToTop } from '../components/ScrollToTop'
import { DataDeletionPage } from '../pages/DataDeletionPage'
import { PrivacyPolicyPage } from '../pages/PrivacyPolicyPage'
import { ProductPage } from '../pages/ProductPage'
import { TermsOfServicePage } from '../pages/TermsOfServicePage'

export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<ProductPage />} />
        <Route path="/data-deletion" element={<DataDeletionPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-of-service" element={<TermsOfServicePage />} />
      </Routes>
    </>
  )
}
