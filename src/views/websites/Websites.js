import React, { useState } from 'react'

import {
  CButton,
  CBadge,
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CForm,
  CFormInput,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CFormSwitch,
} from '@coreui/react'

const Websites = () => {
  const [visible, setVisible] = useState(false)
  const [editingSite, setEditingSite] = useState(null)

  const [domain, setDomain] = useState('')
  const [search, setSearch] = useState('')

  const [websites, setWebsites] = useState([
    {
      id: 1,
      domain: 'example.com',
      status: 'Active',
      visitors: 1200,
      pageviews: 3400,
      tracking: true,
    },
    {
      id: 2,
      domain: 'myblog.com',
      status: 'Active',
      visitors: 560,
      pageviews: 1400,
      tracking: true,
    },
  ])

  // ADD / EDIT WEBSITE
  const handleSaveWebsite = () => {
    if (!domain.trim()) return

    if (editingSite) {
      setWebsites(websites.map((site) => (site.id === editingSite.id ? { ...site, domain } : site)))
      setEditingSite(null)
    } else {
      const newWebsite = {
        id: Date.now(),
        domain,
        status: 'Active',
        visitors: Math.floor(Math.random() * 5000),
        pageviews: Math.floor(Math.random() * 10000),
        tracking: true,
      }

      setWebsites([...websites, newWebsite])
    }

    setDomain('')
    setVisible(false)
  }

  // DELETE
  const handleDelete = (id) => {
    setWebsites(websites.filter((site) => site.id !== id))
  }

  // EDIT
  const handleEdit = (site) => {
    setEditingSite(site)
    setDomain(site.domain)
    setVisible(true)
  }

  // TOGGLE TRACKING
  const toggleTracking = (id) => {
    setWebsites(
      websites.map((site) =>
        site.id === id
          ? { ...site, tracking: !site.tracking, status: site.tracking ? 'Paused' : 'Active' }
          : site,
      ),
    )
  }

  // COPY SCRIPT
  const copyScript = (site) => {
    const script = `<script>
(function(){
  var site="${site.id}";
  console.log("Tracking started for", site);
})();
</script>`

    navigator.clipboard.writeText(script)
    alert('Tracking script copied!')
  }

  // SEARCH
  const filteredWebsites = websites.filter((site) =>
    site.domain.toLowerCase().includes(search.toLowerCase()),
  )

  return (
    <>
      <CCard className="mb-4">
        <CCardHeader className="d-flex justify-content-between align-items-center">
          <strong>Tracked Websites</strong>

          <CButton color="primary" onClick={() => setVisible(true)}>
            Add Website
          </CButton>
        </CCardHeader>

        <CCardBody>
          <CRow className="mb-3">
            <CCol md={4}>
              <CFormInput
                placeholder="Search website..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </CCol>
          </CRow>

          <CTable hover striped responsive>
            <CTableHead>
              <CTableRow>
                <CTableHeaderCell>ID</CTableHeaderCell>
                <CTableHeaderCell>Domain</CTableHeaderCell>
                <CTableHeaderCell>Visitors</CTableHeaderCell>
                <CTableHeaderCell>Pageviews</CTableHeaderCell>
                <CTableHeaderCell>Status</CTableHeaderCell>
                <CTableHeaderCell>Tracking</CTableHeaderCell>
                <CTableHeaderCell>Script</CTableHeaderCell>
                <CTableHeaderCell>Action</CTableHeaderCell>
              </CTableRow>
            </CTableHead>

            <CTableBody>
              {filteredWebsites.length === 0 ? (
                <CTableRow>
                  <CTableDataCell colSpan="8" className="text-center">
                    No websites found
                  </CTableDataCell>
                </CTableRow>
              ) : (
                filteredWebsites.map((site) => (
                  <CTableRow key={site.id}>
                    <CTableDataCell>{site.id}</CTableDataCell>

                    <CTableDataCell>{site.domain}</CTableDataCell>

                    <CTableDataCell>{site.visitors}</CTableDataCell>

                    <CTableDataCell>{site.pageviews}</CTableDataCell>

                    <CTableDataCell>
                      <CBadge color={site.status === 'Active' ? 'success' : 'secondary'}>
                        {site.status}
                      </CBadge>
                    </CTableDataCell>

                    <CTableDataCell>
                      <CFormSwitch
                        checked={site.tracking}
                        onChange={() => toggleTracking(site.id)}
                      />
                    </CTableDataCell>

                    <CTableDataCell>
                      <CButton color="secondary" size="sm" onClick={() => copyScript(site)}>
                        Copy Script
                      </CButton>
                    </CTableDataCell>

                    <CTableDataCell>
                      <CButton
                        color="info"
                        size="sm"
                        className="me-2"
                        onClick={() => handleEdit(site)}
                      >
                        Edit
                      </CButton>

                      <CButton color="danger" size="sm" onClick={() => handleDelete(site.id)}>
                        Delete
                      </CButton>
                    </CTableDataCell>
                  </CTableRow>
                ))
              )}
            </CTableBody>
          </CTable>
        </CCardBody>
      </CCard>

      {/* MODAL */}

      <CModal visible={visible} onClose={() => setVisible(false)}>
        <CModalHeader>
          <CModalTitle>{editingSite ? 'Edit Website' : 'Add Website'}</CModalTitle>
        </CModalHeader>

        <CModalBody>
          <CForm>
            <CFormInput
              type="text"
              label="Website Domain"
              placeholder="example.com"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
            />
          </CForm>
        </CModalBody>

        <CModalFooter>
          <CButton color="secondary" onClick={() => setVisible(false)}>
            Cancel
          </CButton>

          <CButton color="primary" onClick={handleSaveWebsite}>
            Save
          </CButton>
        </CModalFooter>
      </CModal>
    </>
  )
}

export default Websites
