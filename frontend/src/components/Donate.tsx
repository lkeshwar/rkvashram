import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaGlobeAmericas, FaFlag, FaArrowLeft, FaUniversity, FaQrcode } from 'react-icons/fa';
import './Donate.css';

const Donate = () => {
    const navigate = useNavigate();
    const [selection, setSelection] = useState<null | 'national' | 'foreign'>(null);

    return (
        <div className="donate-page-container fade-in">
            <header className="donate-hero">
                <h1>Support Our Mission</h1>
                <p>Choose your pathway to participate in this divine work.</p>
                <div className="hero-divider-small"></div>
            </header>

            <main className="donate-main">
                {!selection ? (
                    <section className="selection-view">
                        <div className="selection-grid">
                            <div className="selection-card" onClick={() => setSelection('national')}>
                                <div className="card-icon"><FaFlag /></div>
                                <h2>National (India)</h2>
                                <p>For Indian citizens and domestic bank transfers.</p>
                                <button className="select-btn">Select National</button>
                            </div>
                            <div className="selection-card" onClick={() => setSelection('foreign')}>
                                <div className="card-icon"><FaGlobeAmericas /></div>
                                <h2>Foreign (International)</h2>
                                <p>For international citizens and overseas contributions.</p>
                                <button className="select-btn">Select Foreign</button>
                            </div>
                        </div>
                    </section>
                ) : (
                    <section className="detail-view">
                        <button className="back-to-selection" onClick={() => setSelection(null)}>
                            <FaArrowLeft /> Back to Selection
                        </button>

                        <div className="detail-grid">
                            {selection === 'national' ? (
                                <>
                                    <div className="donation-method-card glass-card">
                                        <div className="method-header">
                                            <FaUniversity /> <h3>Domestic Bank Transfer</h3>
                                        </div>
                                        <div className="method-details">
                                            <p><strong>A/C Name:</strong> Ramakrishna Vivekananda Ashrama, Hubballi</p>
                                            <p><strong>A/C Type:</strong> Savings</p>
                                            <p><strong>A/C Number:</strong> 1124101000000</p>
                                            <p><strong>Bank:</strong> Canara Bank, Hubballi Main Branch</p>
                                            <p><strong>IFS Code:</strong> CNRB0011240</p>
                                        </div>
                                    </div>
                                    <div className="donation-method-card glass-card">
                                        <div className="method-header">
                                            <FaQrcode /> <h3>Online & UPI</h3>
                                        </div>
                                        <div className="qr-container-premium">
                                            <div className="placeholder-qr">QR CODE</div>
                                            <p className="upi-id-bold">ashrama@canara</p>
                                            <p className="upi-hint-text">GPay, PhonePe, Paytm accepted</p>
                                        </div>
                                        <div className="online-payment-option razorpay-option">
                                            <button className="payment-gateway-btn razorpay-btn">Pay via Razorpay</button>
                                            <p className="gateway-support">NetBanking, Cards, Wallets</p>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="donation-method-card bg-premium">
                                        <div className="method-header">
                                            <FaGlobeAmericas /> <h3>International (FCRA)</h3>
                                        </div>
                                        <div className="method-details">
                                            <p className="fcra-tagline">Strictly for Foreign Nationals</p>
                                            <p><strong>Bank Name:</strong> State Bank of India</p>
                                            <p><strong>New Delhi Main Branch</strong></p>
                                            <p><strong>SWIFT Code:</strong> SBININBB001</p>
                                            <p><strong>IFSC Code:</strong> SBIN0000691</p>
                                            <p><strong>Account Name:</strong> Ramakrishna Vivekananda Ashrama</p>
                                        </div>
                                    </div>
                                    <div className="donation-method-card glass-card stripe-card">
                                        <div className="method-header">
                                            <FaGlobeAmericas /> <h3>International Online Pay</h3>
                                        </div>
                                        <div className="online-payment-option stripe-option">
                                            <button className="payment-gateway-btn stripe-btn">Pay via Stripe</button>
                                            <p className="gateway-support">International Debit/Credit Cards</p>
                                        </div>
                                    </div>
                                    <div className="info-message">
                                        <h4>FCRA Compliance</h4>
                                        <p>Under the Foreign Contribution (Regulation) Act, please ensure you provide your full passport details and address when contributing via international transfer.</p>
                                    </div>
                                </>
                            )}
                        </div>
                    </section>
                )}
            </main>

            <footer className="donate-tax-footer">
                <div className="badge-80g">Section 80G Compliant</div>
                <p>All contributions are eligible for tax exemption under IT Act 1961.</p>
                <button className="home-link-btn" onClick={() => navigate('/')}>Return to Home Page</button>
            </footer>
        </div>
    );
};

export default Donate;
