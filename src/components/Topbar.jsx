import styles from './Topbar.module.css'

export default function Topbar() {
  return (
    <header className={styles.topbar}>
      <div className={styles.left}>
        <div className={styles.searchWrap}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <circle cx="7" cy="7" r="5.5" stroke="#9CA3AF" strokeWidth="1.3"/>
            <path d="M11 11l2.5 2.5" stroke="#9CA3AF" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
          <input
            className={styles.searchInput}
            type="text"
            placeholder="Find Influencers to collaborate with"
          />
        </div>
      </div>
      <div className={styles.right}>
        <button className={styles.upgradeBtn}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 1l1.5 3h3L8 6.5l1 3L6 8 2.5 9.5l1-3L1 4h3z" fill="#F59E0B"/>
          </svg>
          Upgrade
        </button>
        <button className={styles.createBtn}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 1v10M1 6h10" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          Create Campaign
        </button>
        <div className={styles.avatar}>
          <div className={styles.avatarCircle} />
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M4 6l4 4 4-4" stroke="#6B7280" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
        </div>
      </div>
    </header>
  )
}
