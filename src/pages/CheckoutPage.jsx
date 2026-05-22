import { useState } from 'react'
import Topbar from '../components/Topbar'
import BillingForm from '../components/BillingForm'
import OrderSummary from '../components/OrderSummary'
import styles from './CheckoutPage.module.css'

export default function CheckoutPage() {
  const [saved, setSaved] = useState(false)
  const [paid, setPaid] = useState(false)

  if (paid) {
    return (
      <div className={styles.successOverlay}>
        <div className={styles.successCard}>
          <div className={styles.successIcon}>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
              <circle cx="20" cy="20" r="20" fill="#1977F2" opacity="0.1"/>
              <path d="M12 20l6 6 10-12" stroke="#1977F2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2 className={styles.successTitle}>Payment Successful!</h2>
          <p className={styles.successSub}>Your Startup plan is now active. Welcome to Reelax!</p>
          <button className={styles.successBtn} onClick={() => setPaid(false)}>
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <Topbar />
      <div className={styles.body}>
        <div className={styles.main}>
          <BillingForm
            onCancel={() => window.history.back()}
            onSave={(data) => { console.log('Saved:', data); setSaved(true); }}
          />
          <OrderSummary onProceed={() => setPaid(true)} />
        </div>
      </div>
    </div>
  )
}
