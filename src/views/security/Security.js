/* eslint-disable prettier/prettier */
import React from 'react'

import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CForm,
  CFormInput,
  CFormLabel,
  CRow,
  CBadge,
} from '@coreui/react'

const Security = () => {
  return (
    <>
      <CRow className="mb-4">
        <CCol md={12}>
          <CCard>
            <CCardHeader>
              <strong>Account Security</strong>
            </CCardHeader>

            <CCardBody>
              <h6 className="mb-3">Two-Factor Authentication</h6>

              <p className="text-medium-emphasis">
                Protect your account with an extra layer of security.
              </p>

              <CBadge color="warning" className="mb-3">
                Disabled
              </CBadge>

              <div>
                <CButton color="primary">Enable 2FA</CButton>
              </div>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* PASSWORD */}

      <CRow>
        <CCol md={6}>
          <CCard className="mb-4">
            <CCardHeader>
              <strong>Change Password</strong>
            </CCardHeader>

            <CCardBody>
              <CForm>
                <div className="mb-3">
                  <CFormLabel>Current Password</CFormLabel>
                  <CFormInput type="password" />
                </div>

                <div className="mb-3">
                  <CFormLabel>New Password</CFormLabel>
                  <CFormInput type="password" />
                </div>

                <div className="mb-3">
                  <CFormLabel>Confirm Password</CFormLabel>
                  <CFormInput type="password" />
                </div>

                <CButton color="primary">Update Password</CButton>
              </CForm>
            </CCardBody>
          </CCard>
        </CCol>

        {/* LOGIN ACTIVITY */}

        <CCol md={6}>
          <CCard className="mb-4">
            <CCardHeader>
              <strong>Login Activity</strong>
            </CCardHeader>

            <CCardBody>
              <p className="text-medium-emphasis">Last login activity on your account.</p>

              <ul>
                <li>India • Chrome • 3 hours ago</li>

                <li>India • Edge • Yesterday</li>

                <li>USA • Chrome • 3 days ago</li>
              </ul>

              <CButton color="danger">Logout All Devices</CButton>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}

export default Security
