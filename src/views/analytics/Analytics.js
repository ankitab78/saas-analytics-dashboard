/* eslint-disable prettier/prettier */
import React from 'react'

import {
  CCard,
  CCardBody,
  CCardHeader,
  CCol,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CButtonGroup,
  CButton,
} from '@coreui/react'

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'

import { Line, Bar, Doughnut } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
)

const Analytics = () => {

  // Visitors chart
  const visitorsData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Visitors',
        data: [120, 190, 300, 250, 220, 400, 350],
        borderColor: '#4f46e5',
        backgroundColor: '#4f46e5',
        tension: 0.4,
        fill: false,
      },
    ],
  }

  const visitorsOptions = {
    responsive: true,
    maintainAspectRatio: false,
  }

  // Pageviews chart
  const pageviewsData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Pageviews',
        data: [400, 600, 800, 500, 700, 900, 1000],
        backgroundColor: '#22c55e',
      },
    ],
  }

  const pageviewsOptions = {
    responsive: true,
    maintainAspectRatio: false,
  }

  // Traffic sources
  const trafficSources = {
    labels: ['Google', 'Direct', 'Social', 'Referral'],
    datasets: [
      {
        data: [55, 25, 12, 8],
        backgroundColor: ['#6366f1', '#22c55e', '#f59e0b', '#ef4444'],
      },
    ],
  }

  const topPages = [
    { page: '/', views: 5400 },
    { page: '/pricing', views: 3200 },
    { page: '/blog', views: 2100 },
    { page: '/contact', views: 900 },
  ]

  const countryTraffic = [
    { country: 'India', visitors: 4200 },
    { country: 'USA', visitors: 3100 },
    { country: 'UK', visitors: 1800 },
    { country: 'Germany', visitors: 900 },
  ]

  return (
    <>
      {/* KPI CARDS */}

      <CRow className="mb-4">

        <CCol md={3}>
          <CCard>
            <CCardBody>
              <h6 className="text-medium-emphasis">Visitors</h6>
              <h3 className="fw-bold mb-0">12,430</h3>
            </CCardBody>
          </CCard>
        </CCol>

        <CCol md={3}>
          <CCard>
            <CCardBody>
              <h6 className="text-medium-emphasis">Sessions</h6>
              <h3 className="fw-bold mb-0">9,820</h3>
            </CCardBody>
          </CCard>
        </CCol>

        <CCol md={3}>
          <CCard>
            <CCardBody>
              <h6 className="text-medium-emphasis">Bounce Rate</h6>
              <h3 className="fw-bold mb-0">38%</h3>
            </CCardBody>
          </CCard>
        </CCol>

        <CCol md={3}>
          <CCard>
            <CCardBody>
              <h6 className="text-medium-emphasis">Revenue</h6>
              <h3 className="fw-bold mb-0">$6,240</h3>
            </CCardBody>
          </CCard>
        </CCol>

      </CRow>

      {/* VISITORS CHART */}

      <CRow>

        <CCol md={8}>
          <CCard className="mb-4">

            <CCardHeader className="d-flex justify-content-between align-items-center">

              Visitors Trend

              <CButtonGroup size="sm">
                <CButton color="secondary">Day</CButton>
                <CButton color="secondary">Month</CButton>
                <CButton color="secondary">Year</CButton>
              </CButtonGroup>

            </CCardHeader>

            <CCardBody>
              <div style={{ height: '300px' }}>
                <Line data={visitorsData} options={visitorsOptions} />
              </div>
            </CCardBody>

          </CCard>
        </CCol>

        {/* TRAFFIC SOURCES */}

        <CCol md={4}>

          <CCard className="mb-4">

            <CCardHeader>Traffic Sources</CCardHeader>

            <CCardBody>
              <div style={{ height: '300px' }}>
                <Doughnut data={trafficSources} />
              </div>
            </CCardBody>

          </CCard>

        </CCol>

      </CRow>

      {/* PAGEVIEWS + TABLES */}

      <CRow>

        <CCol md={6}>

          <CCard className="mb-4">

            <CCardHeader>Pageviews</CCardHeader>

            <CCardBody>
              <div style={{ height: '300px' }}>
                <Bar data={pageviewsData} options={pageviewsOptions} />
              </div>
            </CCardBody>

          </CCard>

        </CCol>

        {/* TOP PAGES */}

        <CCol md={6}>

          <CCard className="mb-4">

            <CCardHeader>Top Pages</CCardHeader>

            <CCardBody>

              <CTable hover>

                <CTableHead>
                  <CTableRow>
                    <CTableHeaderCell>Page</CTableHeaderCell>
                    <CTableHeaderCell>Views</CTableHeaderCell>
                  </CTableRow>
                </CTableHead>

                <CTableBody>

                  {topPages.map((page, index) => (
                    <CTableRow key={index}>
                      <CTableDataCell>{page.page}</CTableDataCell>
                      <CTableDataCell>{page.views}</CTableDataCell>
                    </CTableRow>
                  ))}

                </CTableBody>

              </CTable>

            </CCardBody>

          </CCard>

        </CCol>

      </CRow>

      {/* COUNTRY TRAFFIC */}

      <CRow>

        <CCol md={12}>

          <CCard className="mb-4">

            <CCardHeader>Traffic by Country</CCardHeader>

            <CCardBody>

              <CTable hover>

                <CTableHead>
                  <CTableRow>
                    <CTableHeaderCell>Country</CTableHeaderCell>
                    <CTableHeaderCell>Visitors</CTableHeaderCell>
                  </CTableRow>
                </CTableHead>

                <CTableBody>

                  {countryTraffic.map((item, index) => (
                    <CTableRow key={index}>
                      <CTableDataCell>{item.country}</CTableDataCell>
                      <CTableDataCell>{item.visitors}</CTableDataCell>
                    </CTableRow>
                  ))}

                </CTableBody>

              </CTable>

            </CCardBody>

          </CCard>

        </CCol>

      </CRow>
    </>
  )
}

export default Analytics
