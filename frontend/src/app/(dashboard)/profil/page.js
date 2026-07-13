'use client';
import { useState } from 'react';
import styles from './Profile.module.css';

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('profile'); // 'profile' or 'security'
  const [expandedSection, setExpandedSection] = useState('Personal Information');

  const profileSections = [
    'Personal Information',
    'Communication Preferences',
    'Partner Information',
    'Investor Information and Economic Profile',
    'Trading Knowledge and Experience',
    'Declarations'
  ];

  return (
    <div className={styles.container}>
      {/* Tabs */}
      <div className={styles.tabs}>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'profile' ? styles.active : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          Profile
        </button>
        <button 
          className={`${styles.tabBtn} ${activeTab === 'security' ? styles.active : ''}`}
          onClick={() => setActiveTab('security')}
        >
          Security Settings
        </button>
      </div>

      {/* Profile Tab Content */}
      {activeTab === 'profile' && (
        <div className={styles.profileContent}>
          <div className={styles.profileList}>
            {profileSections.map((item, idx) => (
              <div key={idx} className={styles.accordionGroup}>
                <div 
                  className={`${styles.profileItem} ${expandedSection === item ? styles.expanded : ''}`}
                  onClick={() => setExpandedSection(expandedSection === item ? null : item)}
                >
                  <span className={styles.profileItemText}>{item}</span>
                  <span className={styles.profileItemArrow}>
                    {expandedSection === item ? '˅' : '›'}
                  </span>
                </div>
                
                {expandedSection === item && item === 'Personal Information' && (
                  <div className={styles.accordionContent}>
                    <div className={styles.formGrid}>
                      {/* Row 1 */}
                      <div className={styles.field} style={{ justifyContent: 'center' }}>
                        <div className={styles.avatarRow}>
                          <div className={styles.avatarBox}>
                            <svg viewBox="0 0 24 24" fill="#9ca3af" width="100%" height="100%"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                          </div>
                          <div className={styles.avatarActions}>
                            <button className={styles.changeAvatarBtn}>
                              <span style={{ fontSize: '14px', transform: 'rotate(180deg)' }}>⬇</span> Change Profile Picture
                            </button>
                            <span className={styles.avatarHint}>* The avatar will be resized to 80x80 pixels, only the following extensions are allowed (jpg, jpeg, JPG, JPEG)</span>
                          </div>
                        </div>
                      </div>
                      <div className={styles.field}>
                        <label className={styles.label}>Country of Residence</label>
                        <input className={styles.input} type="text" value="Indonesia" readOnly />
                      </div>

                      {/* Row 2 */}
                      <div className={styles.field}>
                        <label className={styles.label}>Town / City</label>
                        <input className={styles.input} type="text" value="KOTA CIMAHI" readOnly />
                      </div>
                      <div className={styles.field}>
                        <label className={styles.label}>Postal / Zip Code</label>
                        <input className={styles.input} type="text" value="40551" readOnly />
                      </div>

                      {/* Row 3 */}
                      <div className={`${styles.field} ${styles.fullWidth}`}>
                        <label className={styles.label}>Address</label>
                        <input className={styles.input} type="text" value="KP. SUKARESMI" readOnly />
                      </div>

                      {/* Row 4 */}
                      <div className={styles.field}>
                        <label className={styles.label}>Nickname</label>
                        <input className={`${styles.input} ${styles.editable}`} type="text" defaultValue="Andri Melandi" />
                      </div>
                      <div className={styles.field}>
                        <label className={styles.label}>Client Type</label>
                        <input className={styles.input} type="text" value="Individual" readOnly />
                      </div>

                      {/* Row 5 */}
                      <div className={styles.field}>
                        <div className={styles.labelRow}>
                          <label className={styles.label}>Phone Number</label>
                          <span className={styles.actionLink}>✎ Change Phone Number</span>
                        </div>
                        <input className={styles.input} type="text" value="+62 85158774801" readOnly />
                      </div>
                      <div className={styles.field}>
                        <label className={styles.label}>First Name</label>
                        <input className={styles.input} type="text" value="Andri" readOnly />
                      </div>

                      {/* Row 6 */}
                      <div className={styles.field}>
                        <label className={styles.label}>Email</label>
                        <input className={styles.input} type="text" value="an*****@gmail.com" readOnly />
                      </div>
                      <div className={styles.field}>
                        <label className={styles.label}>Last Name</label>
                        <input className={styles.input} type="text" value="Melandi" readOnly />
                      </div>
                    </div>
                  </div>
                )}

                {expandedSection === item && item === 'Communication Preferences' && (
                  <div className={styles.accordionContent}>
                    <div className={styles.commSection}>
                      <div className={styles.commTitle}>Preferred Email Language</div>
                      <div className={styles.commDesc}>You can set your preferred language for automated emails.</div>
                      
                      <select className={styles.selectInput}>
                        <option value="en">English</option>
                        <option value="id">Indonesian</option>
                      </select>

                      <div className={styles.commDesc} style={{ marginTop: '16px' }}>
                        Indicate the type of notification you wish to receive by checking or unchecking the boxes below then click on the 'Save Changes' button to save your modifications. Some services require additional information, so follow the 'Edit preference' link to define your preference.
                      </div>
                      <div className={styles.commDesc}>
                        For the text messages (SMS) service please ensure that you have verified your phone number.
                      </div>
                      <div className={styles.commDesc}>
                        Note that it may take up to 24 hours for the changes to take effect.
                      </div>

                      {/* Preferences Grid */}
                      <div className={styles.prefGrid}>
                        <div className={styles.prefItemLabel}>Promotional emails (product updates, company news, etc.)</div>
                        <label className={styles.checkboxWrap}>
                          <input type="checkbox" className={styles.checkboxInput} /> E-mail
                        </label>
                        <label className={styles.checkboxWrap}>
                          <input type="checkbox" className={styles.checkboxInput} /> SMS
                        </label>
                        <div></div> {/* Empty for alignment */}

                        <div className={styles.prefItemLabel}>Daily Market Analysis reports</div>
                        <label className={styles.checkboxWrap}>
                          <input type="checkbox" className={styles.checkboxInput} /> E-mail
                        </label>
                        <label className={styles.checkboxWrap}>
                          <input type="checkbox" className={styles.checkboxInput} /> SMS
                        </label>
                        <a className={styles.editPrefLink}>Edit preference</a>

                        <div className={styles.prefItemLabel}>Autochartist Market reports</div>
                        <label className={styles.checkboxWrap}>
                          <input type="checkbox" className={styles.checkboxInput} /> E-mail
                        </label>
                        <label className={styles.checkboxWrap}>
                          <input type="checkbox" className={styles.checkboxInput} /> SMS
                        </label>
                        <a className={styles.editPrefLink}>Edit preference</a>
                      </div>

                    </div>
                  </div>
                )}

                {expandedSection === item && item === 'Partner Information' && (
                  <div className={styles.accordionContent}>
                    <div className={styles.field} style={{ maxWidth: '480px' }}>
                      <label className={styles.label}>Will you be using website/social media to source your leads?</label>
                      <select className={styles.selectInput} defaultValue="no">
                        <option value="no">No</option>
                        <option value="yes">Yes</option>
                      </select>
                    </div>
                  </div>
                )}

                {expandedSection === item && item === 'Investor Information and Economic Profile' && (
                  <div className={styles.accordionContent}>
                    <div className={styles.formGrid}>
                      <div className={styles.field}>
                        <label className={styles.label}>Estimated net worth</label>
                        <select className={styles.selectInput} defaultValue="50-100k">
                          <option value="50-100k">50,000 - 100,000 (USD)</option>
                          <option value="100-250k">100,000 - 250,000 (USD)</option>
                          <option value="250k+">250,000+ (USD)</option>
                        </select>
                      </div>
                      <div className={styles.field}>
                        <label className={styles.label}>Education</label>
                        <select className={styles.selectInput} defaultValue="undergraduate">
                          <option value="highschool">High School</option>
                          <option value="undergraduate">Undergraduate</option>
                          <option value="postgraduate">Postgraduate</option>
                        </select>
                      </div>
                      <div className={styles.field}>
                        <label className={styles.label}>Source of Funds</label>
                        <select className={styles.selectInput} defaultValue="savings">
                          <option value="savings">Savings</option>
                          <option value="employment">Employment / Salary</option>
                          <option value="business">Business</option>
                        </select>
                      </div>
                      <div className={styles.field}>
                        <label className={styles.label}>Employment Status</label>
                        <select className={styles.selectInput} defaultValue="employed">
                          <option value="employed">Employed</option>
                          <option value="self-employed">Self-Employed</option>
                          <option value="unemployed">Unemployed</option>
                          <option value="retired">Retired</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {expandedSection === item && item === 'Trading Knowledge and Experience' && (
                  <div className={styles.accordionContent}>
                    <div className={styles.field} style={{ width: '100%' }}>
                      <label className={styles.label}>Experience in trading CFDs (Forex, Metal, Commodities)</label>
                      <select className={styles.selectInput} defaultValue="" style={{ maxWidth: '100%' }}>
                        <option value="" disabled>Choose...</option>
                        <option value="none">No Experience</option>
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                      </select>
                    </div>
                  </div>
                )}

                {expandedSection === item && item === 'Declarations' && (
                  <div className={styles.accordionContent}>
                    <div className={styles.commSection}>
                      <div className={styles.field} style={{ marginBottom: '16px' }}>
                        <div className={styles.commDesc} style={{ color: '#475569', fontWeight: '500', marginBottom: '12px' }}>
                          Have you ever been convicted of a crime or have any outstanding criminal charges against you?
                        </div>
                        <div className={styles.radioGroup}>
                          <label className={styles.radioWrap}>
                            <input type="radio" name="crime" defaultChecked className={styles.radioInput} /> No
                          </label>
                          <label className={styles.radioWrap}>
                            <input type="radio" name="crime" className={styles.radioInput} /> Yes
                          </label>
                        </div>
                      </div>

                      <div className={styles.field}>
                        <div className={styles.commDesc} style={{ color: '#475569', fontWeight: '500', marginBottom: '12px' }}>
                          Are you a U.S citizen or U.S. resident for <span style={{ color: '#ef4444' }}>tax purposes</span>?
                        </div>
                        <div className={styles.radioGroup}>
                          <label className={styles.radioWrap}>
                            <input type="radio" name="us_citizen" defaultChecked className={styles.radioInput} /> No
                          </label>
                          <label className={styles.radioWrap}>
                            <input type="radio" name="us_citizen" className={styles.radioInput} /> Yes
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
          <button className={styles.saveBtn}>Save Changes</button>
        </div>
      )}

      {/* Security Settings Tab Content */}
      {activeTab === 'security' && (
        <div className={styles.securityCard}>
          {/* Item 1 */}
          <div className={styles.securityItem}>
            <div className={styles.securityItemLeft}>
              <div className={styles.securityIcon}>🔒</div>
              <div className={styles.securityText}>
                <div className={styles.securityTitleRow}>
                  <span className={styles.securityTitle}>Wallet Password</span>
                </div>
                <span className={styles.securitySub}>Change password of myHF area</span>
              </div>
            </div>
            <button className={styles.actionBtn}>Change</button>
          </div>

          {/* Item 2 */}
          <div className={styles.securityItem}>
            <div className={styles.securityItemLeft}>
              <div className={styles.securityIcon}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><rect x="7" y="7" width="3" height="3"/><rect x="14" y="7" width="3" height="3"/><rect x="7" y="14" width="3" height="3"/><rect x="14" y="14" width="3" height="3"/></svg>
              </div>
              <div className={styles.securityText}>
                <div className={styles.securityTitleRow}>
                  <span className={styles.securityTitle}>Two-Factor Authentication (2FA)</span>
                  <span className={styles.badge}>Disabled</span>
                </div>
                <span className={styles.securitySub}>Secure web login of myHF area</span>
              </div>
            </div>
            <button className={`${styles.actionBtn} ${styles.red}`}>Activate</button>
          </div>

          {/* Item 3 */}
          <div className={styles.securityItem}>
            <div className={styles.securityItemLeft}>
              <div className={styles.securityIcon}>💻</div>
              <div className={styles.securityText}>
                <div className={styles.securityTitleRow}>
                  <span className={styles.securityTitle}>My Devices</span>
                </div>
                <span className={styles.securitySub}>View and manage the devices connected to your account.</span>
              </div>
            </div>
            <button className={styles.actionBtn}>Manage</button>
          </div>

          {/* Item 4 */}
          <div className={styles.securityItem}>
            <div className={styles.securityItemLeft}>
              <div className={styles.securityIcon}>🔗</div>
              <div className={styles.securityText}>
                <div className={styles.securityTitleRow}>
                  <span className={styles.securityTitle}>Social Login Settings</span>
                  <span className={styles.badge}>Inactive</span>
                </div>
                <span className={styles.securitySub}>Link your social accounts</span>
              </div>
            </div>
            <button className={styles.actionBtn}>Manage</button>
          </div>
        </div>
      )}
    </div>
  );
}
