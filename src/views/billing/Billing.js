/* eslint-disable prettier/prettier */
import React from 'react'
import { CCard, CCardBody, CCardHeader } from '@coreui/react'

const Billing = () => {
  return (
    <CCard>
      <CCardHeader>
        <strong>Billing & Plans</strong>
      </CCardHeader>

      <CCardBody>
        <p>Your current subscription plan and billing details.</p>
      </CCardBody>
    </CCard>
  )
}

export default Billing
