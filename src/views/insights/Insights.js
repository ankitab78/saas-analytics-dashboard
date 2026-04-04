/* eslint-disable prettier/prettier */
import React from 'react'

import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
 
  CRow,
  CBadge,
  CProgress,
  CListGroup,
  CListGroupItem,
} from '@coreui/react'

const Insights = () => {
  const suggestions = [
    'Increase blog posting frequency',
    'Improve page load speed (current avg 2.8s)',
    'Optimize mobile experience',
    'Add internal linking between pages',
  ]

  const alerts = [
    { text: 'Traffic dropped 12% this week', type: 'danger' },
    { text: 'Bounce rate increased on /pricing page', type: 'warning' },
  ]

  const opportunities = [
    { text: 'Blog posts driving 40% of traffic', type: 'success' },
    { text: 'India traffic increased by 22%', type: 'info' },
  ]

  const recommendations = [
    'Improve SEO for /pricing page',
    'Add CTA on blog posts',
    'Enable CDN for faster global loading',
  ]

  return (
    <>
      {/* AI SCORE */}

      <CRow className="mb-4">
        <CCol md={4}>
          <CCard>
            <CCardHeader>AI Health Score</CCardHeader>

            <CCardBody>
              <h2 className="mb-3">82 / 100</h2>

              <CProgress value={82} color="success" />

              <p className="mt-3 text-medium-emphasis">
                Your website performance is strong but there is room for improvement.
              </p>
            </CCardBody>
          </CCard>
        </CCol>

        {/* OPPORTUNITIES */}

        <CCol md={8}>
          <CCard>
            <CCardHeader>Growth Opportunities</CCardHeader>

            <CCardBody>
              <CListGroup>
                {opportunities.map((item, index) => (
                  <CListGroupItem
                    key={index}
                    className="d-flex justify-content-between align-items-center"
                  >
                    {item.text}

                    <CBadge color={item.type}>Insight</CBadge>
                  </CListGroupItem>
                ))}
              </CListGroup>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* ALERTS + SUGGESTIONS */}

      <CRow className="mb-4">
        {/* ALERTS */}

        <CCol md={6}>
          <CCard>
            <CCardHeader>Traffic Alerts</CCardHeader>

            <CCardBody>
              <CListGroup>
                {alerts.map((alert, index) => (
                  <CListGroupItem
                    key={index}
                    className="d-flex justify-content-between align-items-center"
                  >
                    {alert.text}

                    <CBadge color={alert.type}>Alert</CBadge>
                  </CListGroupItem>
                ))}
              </CListGroup>
            </CCardBody>
          </CCard>
        </CCol>

        {/* SUGGESTIONS */}

        <CCol md={6}>
          <CCard>
            <CCardHeader>AI Suggestions</CCardHeader>

            <CCardBody>
              <CListGroup>
                {suggestions.map((item, index) => (
                  <CListGroupItem
                    key={index}
                    className="d-flex justify-content-between align-items-center"
                  >
                    {item}

                    <CBadge color="primary">Suggestion</CBadge>
                  </CListGroupItem>
                ))}
              </CListGroup>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* RECOMMENDATIONS */}

      <CRow>
        <CCol md={12}>
          <CCard>
            <CCardHeader>Recommended Actions</CCardHeader>

            <CCardBody>
              <CListGroup>
                {recommendations.map((rec, index) => (
                  <CListGroupItem
                    key={index}
                    className="d-flex justify-content-between align-items-center"
                  >
                    {rec}

                    <CBadge color="success">Action</CBadge>
                  </CListGroupItem>
                ))}
              </CListGroup>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}

export default Insights
