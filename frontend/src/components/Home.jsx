
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Dashboard from './Dashboard';
import Registration from './Registration/RegistrationPage';
import ReRegistrationPage from './ReRegistration/ReRegistrationPage';
import CancelRegistrationPage from './CancelRegistration/CancelRegistrationPage';
import ForgetRegistrationPage from './ForgetRegistration/ForgetRegistrationPage';
import PrintCertificatePage from './PrintCertificate/PrintCertificatePage';
import UpdateCertificatePage from './UpdateCertificate/UpdateCertificatePage';
import SampleCertificate from './SampleCertificate';
import UdyogPrintCertificate from './UdyogPrintCertificate/UdyogPrintCertificate';
import ContactUs from './ContactUs';
import Blogs from './Blogs';
import TermsCondition from './TermsCondition';
import PrivacyPolicy from './PrivacyPolicy';
import CancellationPolicy from './CancellationPolicy';
import BlogsDetails from './BlogsDetails';

function Home() {
    return (
        <>
            <Router>
                <Header />
                <Routes>
                    <Route path='/' element={<Dashboard />} />
                    <Route path="/udyam-registration" element={<Registration />} />
                    <Route path="/udyam-re-registration" element={<ReRegistrationPage />} />
                    <Route path="/udyam-cancel" element={<CancelRegistrationPage />} />
                    <Route path="/udyam-forgot" element={<ForgetRegistrationPage />} />
                    <Route path="/udyam-print" element={<PrintCertificatePage />} />
                    <Route path="/udyam-update" element={<UpdateCertificatePage />} />
                    <Route path="/udyog-print" element={<UdyogPrintCertificate />} />
                    <Route path="/sample" element={<SampleCertificate />} />
                    <Route path="/contact-us" element={<ContactUs />} />
                    <Route path="/blogs" element={<Blogs />} />
                    <Route path="/blog-details/:id" element={<BlogsDetails />} />
                    <Route path='/terms-conditions' element={<TermsCondition />} />
                    <Route path='/privacy-policy' element={<PrivacyPolicy />} />
                    <Route path='/cancellation-policy' element={<CancellationPolicy />} />
                </Routes>
                <Footer />
            </Router>
        </>
    );
}



export default Home;
