import { useState } from 'react'
import styles from './BillingForm.module.css'

const INDIAN_STATES = [
  'Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh',
  'Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka',
  'Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram',
  'Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana',
  'Tripura','Uttar Pradesh','Uttarakhand','West Bengal',
  'Delhi','Jammu & Kashmir','Ladakh','Puducherry'
]

const CITIES = {
  Maharashtra: ['Mumbai','Pune','Nagpur','Nashik','Aurangabad'],
  Karnataka: ['Bengaluru','Mysuru','Hubli','Mangaluru'],
  Delhi: ['New Delhi','Dwarka','Rohini','Saket'],
  default: ['Select city']
}

export default function BillingForm({ onCancel, onSave }) {
  const [form, setForm] = useState({
    companyName: '',
    email: '',
    gst: '',
    pan: '',
    premise: '',
    street: '',
    state: '',
    city: '',
    country: 'India',
    pincode: ''
  })

  const cities = form.state ? (CITIES[form.state] || CITIES.default) : []

  const handleChange = (field) => (e) => {
    setForm(prev => ({
      ...prev,
      [field]: e.target.value,
      ...(field === 'state' ? { city: '' } : {})
    }))
  }

  return (
    <div className={styles.formCard}>
      {/* Back link */}
      <div className={styles.backLink}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M9 2L4 7l5 5" stroke="#6B7280" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        <span>Back to plans</span>
      </div>

      {/* Heading */}
      <div className={styles.headingWrap}>
        <h1 className={styles.heading}>Review your details</h1>
      </div>

      {/* Section label */}
      <div className={styles.sectionLabel}>
        <h2 className={styles.sectionTitle}>Billing Information</h2>
      </div>

      {/* Fields grid */}
      <div className={styles.fieldsGrid}>

        {/* Row 1: Company Name + Email */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Company Name</label>
          <div className={styles.inputWrap}>
            <input
              className={styles.input}
              type="text"
              placeholder="Company Name"
              value={form.companyName}
              onChange={handleChange('companyName')}
            />
          </div>
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label}>Email</label>
          <div className={styles.inputWrap}>
            <input
              className={styles.input}
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange('email')}
            />
          </div>
        </div>

        {/* Row 2: GST + PAN */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>GST Number <span className={styles.optional}>(Optional)</span></label>
          <div className={styles.inputWrap}>
            <input
              className={styles.input}
              type="text"
              placeholder="GST Number"
              value={form.gst}
              onChange={handleChange('gst')}
            />
          </div>
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label}>PAN Number <span className={styles.optional}>(Optional)</span></label>
          <div className={styles.inputWrap}>
            <input
              className={styles.input}
              type="text"
              placeholder="PAN Number"
              value={form.pan}
              onChange={handleChange('pan')}
            />
          </div>
        </div>

        {/* Row 3: Premise + Street */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Premise/House no.</label>
          <div className={styles.inputWrap}>
            <input
              className={styles.input}
              type="text"
              placeholder="Premise/House no."
              value={form.premise}
              onChange={handleChange('premise')}
            />
          </div>
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label}>Street</label>
          <div className={styles.inputWrap}>
            <input
              className={styles.input}
              type="text"
              placeholder="Street"
              value={form.street}
              onChange={handleChange('street')}
            />
          </div>
        </div>

        {/* Row 4: State + City */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>State</label>
          <div className={styles.selectWrap}>
            <select
              className={styles.select}
              value={form.state}
              onChange={handleChange('state')}
            >
              <option value="">Select state</option>
              {INDIAN_STATES.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <svg className={styles.selectIcon} width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 6l4 4 4-4" stroke="#1977F2" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label}>City</label>
          <div className={styles.selectWrap}>
            <select
              className={styles.select}
              value={form.city}
              onChange={handleChange('city')}
              disabled={!form.state}
            >
              <option value="">Select city</option>
              {cities.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <svg className={styles.selectIcon} width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 6l4 4 4-4" stroke="#1977F2" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>

        {/* Row 5: Country + Pincode */}
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Country</label>
          <div className={styles.inputWrap}>
            <input
              className={styles.input}
              type="text"
              value={form.country}
              onChange={handleChange('country')}
            />
          </div>
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label}>Pin Code</label>
          <div className={styles.inputWrap}>
            <input
              className={styles.input}
              type="text"
              placeholder="Pincode"
              maxLength={6}
              value={form.pincode}
              onChange={handleChange('pincode')}
            />
          </div>
        </div>

      </div>

      {/* Action buttons */}
      <div className={styles.actions}>
        <button className={styles.cancelBtn} onClick={onCancel}>Cancel</button>
        <button className={styles.saveBtn} onClick={() => onSave(form)}>Save Details</button>
      </div>
    </div>
  )
}
