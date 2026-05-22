import { useState } from 'react'
import styles from './OrderSummary.module.css'

const PLAN = {
  name: 'Startup',
  price: 4999,
  period: '/month',
  tag: 'SELECTED PLAN',
  credits: 'Includes 5,000 credits/mo.',
  subtotal: 14999.00,
  tax: 1079.64,
  total: 16078.64
}

const COUPONS = [
  { code: 'WELCOME20', desc: '20% off on your first month' },
  { code: 'ANNUAL50',  desc: '50% off on annual plans' },
]

export default function OrderSummary({ onProceed }) {
  const [couponInput, setCouponInput] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState(null)
  const [selectedCoupon, setSelectedCoupon] = useState('WELCOME20')
  const [walletApplied, setWalletApplied] = useState(false)
  const [couponOpen, setCouponOpen] = useState(true)

  const handleApplyCoupon = () => {
    const found = COUPONS.find(c => c.code === couponInput.toUpperCase())
    if (found) setAppliedCoupon(found)
  }

  const discount = appliedCoupon
    ? appliedCoupon.code === 'WELCOME20' ? PLAN.subtotal * 0.2 : PLAN.subtotal * 0.5
    : 0
  const walletDiscount = walletApplied ? 500 : 0
  const finalTotal = PLAN.subtotal + PLAN.tax - discount - walletDiscount

  return (
    <div className={styles.sidebar}>

      {/* ── Card 1: Plan Summary ── */}
      <div className={styles.card}>
        <h3 className={styles.cardTitle}>Order Summary</h3>

        {/* Plan box */}
        <div className={styles.planBox}>
          {/* blur glow */}
          <div className={styles.planGlow} />

          <div className={styles.planRow}>
            {/* Price */}
            <div className={styles.planPriceBlock}>
              <div className={styles.planPricePara}>
                <span className={styles.planAmount}>₹{PLAN.price.toLocaleString('en-IN')}</span>
                <span className={styles.planPeriod}>{PLAN.period}</span>
              </div>
            </div>

            {/* Plan name + tag */}
            <div className={styles.planMeta}>
              <div className={styles.planMetaInner}>
                <div className={styles.planContainer}>
                  <div className={styles.planTagRow}>
                    <span className={styles.planTag}>{PLAN.tag}</span>
                  </div>
                  <div className={styles.planNameRow}>
                    <span className={styles.planName}>{PLAN.name}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className={styles.planCredits}>{PLAN.credits}</p>
        </div>

        {/* Upgrade button */}
        <button className={styles.upgradeBtn}>
          <span className={styles.upgradeBtnIcon}>
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <rect x="1" y="1" width="11" height="11" rx="2" stroke="#1977F2" strokeWidth="1.33"/>
              <rect x="4.5" y="4.5" width="4" height="4" rx="1" stroke="#1977F2" strokeWidth="1.33"/>
            </svg>
          </span>
          <span className={styles.upgradeBtnText}>Upgrade to Growth Plan</span>
        </button>
      </div>

      {/* ── Card 2: Wallet + Coupon + Summary ── */}
      <div className={styles.card2}>

        {/* Wallet Balance */}
        <div className={styles.walletRow}>
          <div className={styles.walletLeft}>
            <div className={styles.walletIcon}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 3.5h12v8a1 1 0 01-1 1H2a1 1 0 01-1-1v-8z" stroke="#1977F2" strokeWidth="1.33"/>
                <path d="M1 3.5l1.5-2h9l1.5 2" stroke="#1977F2" strokeWidth="1.33" strokeLinecap="round"/>
                <circle cx="9.5" cy="8" r="1" fill="#1977F2"/>
              </svg>
            </div>
            <div className={styles.walletInfo}>
              <span className={styles.walletTitle}>Wallet Balance</span>
              <span className={styles.walletAmt}>₹500.00 available</span>
            </div>
          </div>
          <button
            className={styles.applyBtn}
            onClick={() => setWalletApplied(v => !v)}
          >
            {walletApplied ? 'Remove' : 'Apply'}
          </button>
        </div>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Apply Coupon section */}
        <div className={styles.couponSection}>
          {/* Header toggle */}
          <div className={styles.couponHeader} onClick={() => setCouponOpen(v => !v)}>
            <div className={styles.couponHeaderLeft}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 8.5l5.5-5.5 6 6-5.5 5.5-6-6z" stroke="#6B7280" strokeWidth="1.5"/>
                <circle cx="5.5" cy="5.5" r="1" fill="#6B7280"/>
              </svg>
              <span className={styles.couponTitle}>Apply Coupon</span>
            </div>
            <svg
              width="16" height="16" viewBox="0 0 16 16" fill="none"
              style={{ transform: couponOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: '0.2s' }}
            >
              <path d="M4 6l4 4 4-4" stroke="#6B7280" strokeWidth="1.33" strokeLinecap="round"/>
            </svg>
          </div>

          {couponOpen && (
            <div className={styles.couponBody}>
              {/* Input row */}
              <div className={styles.couponInputRow}>
                <input
                  className={styles.couponInput}
                  type="text"
                  placeholder="Enter coupon code"
                  value={couponInput}
                  onChange={e => setCouponInput(e.target.value)}
                />
                <button className={styles.applyBtn} onClick={handleApplyCoupon}>Apply</button>
              </div>

              {/* Coupon list */}
              {COUPONS.map((c) => (
                <div
                  key={c.code}
                  className={`${styles.couponItem} ${selectedCoupon === c.code ? styles.couponItemActive : ''}`}
                  onClick={() => { setSelectedCoupon(c.code); setCouponInput(c.code); }}
                >
                  <div className={styles.couponItemLeft}>
                    <div className={styles.couponItemText}>
                      <span className={styles.couponCode}>{c.code}</span>
                      <span className={styles.couponDesc}>{c.desc}</span>
                    </div>
                  </div>
                  <div className={`${styles.radioOuter} ${selectedCoupon === c.code ? styles.radioOuterActive : ''}`}>
                    {selectedCoupon === c.code && <div className={styles.radioInner} />}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Price breakdown */}
        <div className={styles.breakdown}>
          <div className={styles.breakRow}>
            <span className={styles.breakLabel}>Subtotal</span>
            <span className={styles.breakValue}>₹{PLAN.subtotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
          </div>
          <div className={styles.breakRow}>
            <span className={styles.breakLabel}>Tax (18% GST)</span>
            <span className={styles.breakValue}>₹{PLAN.tax.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
          </div>
          {(discount > 0 || walletApplied) && (
            <div className={styles.breakRow}>
              <span className={styles.breakLabel} style={{ color: '#16A34A' }}>Discount</span>
              <span className={styles.breakValue} style={{ color: '#16A34A' }}>
                − ₹{(discount + walletDiscount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </span>
            </div>
          )}
          <div className={styles.totalRow}>
            <span className={styles.totalLabel}>Total due today</span>
            <span className={styles.totalValue}>₹
              {finalTotal.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        {/* Proceed button */}
        <button className={styles.proceedBtn} onClick={onProceed}>
          Proceed to Payment
        </button>
      </div>

    </div>
  )
}
