/* eslint-disable prettier/prettier */
import React from 'react'
import {
  CAvatar,
  CDropdown,
  CDropdownDivider,
  CDropdownHeader,
  CDropdownItem,
  CDropdownMenu,
  CDropdownToggle,
} from '@coreui/react'

import {
  cilUser,
  cilSettings,
  cilCreditCard,
  cilShieldAlt,
  cilExitToApp,
  cilPuzzle,
} from '@coreui/icons'

import CIcon from '@coreui/icons-react'
import { NavLink } from 'react-router-dom'

import avatar8 from './../../assets/images/avatars/8.jpg'

const AppHeaderDropdown = () => {
  return (
    <CDropdown variant="nav-item">
      <CDropdownToggle placement="bottom-end" className="py-0 pe-0" caret={false}>
        <CAvatar src={avatar8} size="md" />
      </CDropdownToggle>

      <CDropdownMenu className="pt-0 shadow" placement="bottom-end">
        {/* ACCOUNT */}

        <CDropdownHeader className="bg-body-secondary fw-semibold mb-2">Account</CDropdownHeader>

        <CDropdownItem component={NavLink} to="/profile">
          <CIcon icon={cilUser} className="me-2" />
          Profile
        </CDropdownItem>

        <CDropdownItem component={NavLink} to="/websites">
          <CIcon icon={cilPuzzle} className="me-2" />
          Workspace
        </CDropdownItem>

        <CDropdownItem component={NavLink} to="/billing">
          <CIcon icon={cilCreditCard} className="me-2" />
          Billing & Plans
        </CDropdownItem>

        <CDropdownDivider />

        {/* SETTINGS */}

        <CDropdownHeader className="bg-body-secondary fw-semibold my-2">Settings</CDropdownHeader>

        <CDropdownItem component={NavLink} to="/settings">
          <CIcon icon={cilSettings} className="me-2" />
          Account Settings
        </CDropdownItem>

        <CDropdownItem component={NavLink} to="/security">
          <CIcon icon={cilShieldAlt} className="me-2" />
          Security
        </CDropdownItem>

        <CDropdownDivider />

        {/* LOGOUT */}

        <CDropdownItem>
          <CIcon icon={cilExitToApp} className="me-2" />
          Logout
        </CDropdownItem>
      </CDropdownMenu>
    </CDropdown>
  )
}

export default AppHeaderDropdown
