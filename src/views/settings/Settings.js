/* eslint-disable prettier/prettier */
import React, { useState } from 'react'

import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
  CForm,
  CFormInput,
  CFormSwitch,
  CButton,
} from '@coreui/react'

const Settings = () => {

  const [name, setName] = useState('John Doe')
  const [email, setEmail] = useState('john@example.com')
  const [company, setCompany] = useState('My SaaS Company')

  const [tracking, setTracking] = useState(true)
  const [autoTracking, setAutoTracking] = useState(false)

  const [emailAlerts, setEmailAlerts] = useState(true)
  const [weeklyReports, setWeeklyReports] = useState(false)

  const handleSave = () => {
    alert('Settings saved successfully!')
  }

  return (
    <>

      {/* PROFILE SETTINGS */}

      <CRow className="mb-4">

        <CCol md={6}>

          <CCard>

            <CCardHeader>Profile Settings</CCardHeader>

            <CCardBody>

              <CForm>

                <CFormInput
                  label="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mb-3"
                />

                <CFormInput
                  label="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mb-3"
                />

                <CFormInput
                  label="Company"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />

              </CForm>

            </CCardBody>

          </CCard>

        </CCol>

        {/* TRACKING SETTINGS */}

        <CCol md={6}>

          <CCard>

            <CCardHeader>Tracking Settings</CCardHeader>

            <CCardBody>

              <CFormSwitch
                label="Enable Tracking"
                checked={tracking}
                onChange={() => setTracking(!tracking)}
                className="mb-3"
              />

              <CFormSwitch
                label="Auto Tracking New Pages"
                checked={autoTracking}
                onChange={() => setAutoTracking(!autoTracking)}
              />

            </CCardBody>

          </CCard>

        </CCol>

      </CRow>

      {/* NOTIFICATIONS */}

      <CRow className="mb-4">

        <CCol md={6}>

          <CCard>

            <CCardHeader>Notifications</CCardHeader>

            <CCardBody>

              <CFormSwitch
                label="Email Alerts"
                checked={emailAlerts}
                onChange={() => setEmailAlerts(!emailAlerts)}
                className="mb-3"
              />

              <CFormSwitch
                label="Weekly Analytics Report"
                checked={weeklyReports}
                onChange={() => setWeeklyReports(!weeklyReports)}
              />

            </CCardBody>

          </CCard>

        </CCol>

        {/* THEME SETTINGS */}

        <CCol md={6}>

          <CCard>

            <CCardHeader>Theme</CCardHeader>

            <CCardBody>

              <p className="text-medium-emphasis">
                Theme settings are controlled from the top navigation bar.
              </p>

            </CCardBody>

          </CCard>

        </CCol>

      </CRow>

      {/* SAVE BUTTON */}

      <CRow>

        <CCol md={12}>

          <CButton color="primary" onClick={handleSave}>
            Save Settings
          </CButton>

        </CCol>

      </CRow>

    </>
  )
}

export default Settings
