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
import { useNavigate } from 'react-router-dom'

// 🔐 FIREBASE LOGOUT
import { signOut } from "firebase/auth";
import { auth } from "../../firebase";

import avatar8 from './../../assets/images/avatars/8.jpg'

const AppHeaderDropdown = () => {
  const navigate = useNavigate()

  // 🔥 LOGOUT FUNCTION
  const handleLogout = async () => {
    try {
      await signOut(auth)   // 🔐 actual logout
      window.location.hash = "/login"  // redirect
    } catch (error) {
      console.error("Logout error:", error)
    }
  }

  return (
    <CDropdown variant="nav-item">
      <CDropdownToggle placement="bottom-end" className="py-0 pe-0" caret={false}>
        <CAvatar src={avatar8} size="md" />
      </CDropdownToggle>

      <CDropdownMenu className="pt-0 shadow" placement="bottom-end">

        <CDropdownHeader className="bg-body-secondary fw-semibold mb-2">
          Account
        </CDropdownHeader>

        <CDropdownItem onClick={() => navigate('/profile')}>
          <CIcon icon={cilUser} className="me-2" />
          Profile
        </CDropdownItem>

        <CDropdownItem onClick={() => navigate('/websites')}>
          <CIcon icon={cilPuzzle} className="me-2" />
          Workspace
        </CDropdownItem>

        <CDropdownItem onClick={() => navigate('/billing')}>
          <CIcon icon={cilCreditCard} className="me-2" />
          Billing & Plans
        </CDropdownItem>

        <CDropdownDivider />

        <CDropdownHeader className="bg-body-secondary fw-semibold my-2">
          Settings
        </CDropdownHeader>

        <CDropdownItem onClick={() => navigate('/settings')}>
          <CIcon icon={cilSettings} className="me-2" />
          Account Settings
        </CDropdownItem>

        <CDropdownItem onClick={() => navigate('/security')}>
          <CIcon icon={cilShieldAlt} className="me-2" />
          Security
        </CDropdownItem>

        <CDropdownDivider />

        {/* 🔥 FIXED LOGOUT */}
        <CDropdownItem onClick={handleLogout}>
          <CIcon icon={cilExitToApp} className="me-2" />
          Logout
        </CDropdownItem>

      </CDropdownMenu>
    </CDropdown>
  )
}

export default AppHeaderDropdown
