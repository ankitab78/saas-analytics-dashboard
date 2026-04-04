import React from 'react'
import { CFooter } from '@coreui/react'

const AppFooter = () => {
  return (
    <CFooter className="px-4">
      <div>
        <strong>AI Web Analytics Dashboard</strong>
        <span className="ms-1">© 2026</span>
      </div>

      <div className="ms-auto">
        <span className="me-1">Developed by</span>
        <strong>Ankita Bharti</strong>
      </div>
    </CFooter>
  )
}

export default React.memo(AppFooter)
