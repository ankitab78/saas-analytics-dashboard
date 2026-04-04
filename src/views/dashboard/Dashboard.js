/* eslint-disable prettier/prettier */
import React, { useEffect, useState } from 'react'
import classNames from 'classnames'

import {
  CCard,
  CCardBody,
  CCardFooter,
  CCardHeader,
  CCol,
  CProgress,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'

import { db } from '../../firebase'
import { collection, getDocs, addDoc, query, where } from 'firebase/firestore'

// 🔐 AUTH
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../firebase";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts'

const Dashboard = () => {

  const [data, setData] = useState([])
  const [user, setUser] = useState(null)

  const [form, setForm] = useState({
    website: '',
    visitors: '',
    pageviews: '',
    bounceRate: ''
  })

  // ✅ FETCH USER-WISE DATA
  const fetchData = async (currentUser) => {
    try {
      if (!currentUser) return

      const q = query(
        collection(db, 'analytics'),
        where("userId", "==", currentUser.uid)
      )

      const querySnapshot = await getDocs(q)

      const result = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }))

      setData(result || [])
    } catch (error) {
      console.error("Fetch error:", error)
      setData([])
    }
  }

  useEffect(() => {

    // 🔐 AUTH LISTENER
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)

      if (currentUser) {
        fetchData(currentUser)
      } else {
        setData([])
      }
    })

    return () => unsubscribe()

  }, [])

  // ✅ INPUT HANDLE
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  // ✅ ADD DATA (USER-SPECIFIC)
  const handleSubmit = async () => {

    if (!user) {
      window.location.hash = "/login"
      return
    }

    if (!form.website) return alert("Enter website")

    try {
      await addDoc(collection(db, "analytics"), {
        website: form.website,
        visitors: Number(form.visitors),
        pageviews: Number(form.pageviews),
        bounceRate: Number(form.bounceRate),
        userId: user.uid   // 🔥 IMPORTANT
      })

      setForm({ website: '', visitors: '', pageviews: '', bounceRate: '' })

      fetchData(user) // 🔥 refresh only current user data

    } catch (error) {
      console.error("Add error:", error)
    }
  }

  const progressExample = [
    { title: 'Visits', value: '29,703 Users', percent: 40 },
    { title: 'Unique', value: '24,093 Users', percent: 20 },
    { title: 'Pageviews', value: '78,706 Views', percent: 60 },
    { title: 'New Users', value: '22,123 Users', percent: 80 },
  ]

  return (
    <>
      <CCard className="mb-4">
        <CCardHeader>
          <strong>Traffic Overview</strong>
        </CCardHeader>

        <CCardBody>

          {/* CHART */}
          {Array.isArray(data) && data.length > 0 ? (
            <LineChart width={600} height={250} data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="website" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="visitors" stroke="#8884d8" />
            </LineChart>
          ) : (
            <p>No data available</p>
          )}

          {/* FORM */}
          <div style={{ marginTop: "20px" }}>

            {!user && (
              <p style={{ color: "red" }}>
                🔒 Login required to add data
              </p>
            )}

            <input name="website" placeholder="Website" value={form.website} onChange={handleChange} />
            <input name="visitors" placeholder="Visitors" value={form.visitors} onChange={handleChange} />
            <input name="pageviews" placeholder="Pageviews" value={form.pageviews} onChange={handleChange} />
            <input name="bounceRate" placeholder="Bounce %" value={form.bounceRate} onChange={handleChange} />

            <button onClick={handleSubmit}>
              {user ? "Add Data" : "Login to Add Data"}
            </button>

          </div>

        </CCardBody>

        <CCardFooter>
          <CRow className="text-center">
            {progressExample.map((item, index) => (
              <CCol key={index}>
                <div>{item.title}</div>
                <div>{item.value}</div>
                <CProgress thin value={item.percent} />
              </CCol>
            ))}
          </CRow>
        </CCardFooter>
      </CCard>

      {/* TABLE */}
      <CRow>
        <CCol xs={12}>
          <CCard>
            <CCardHeader>
              <strong>Website Activity</strong>
            </CCardHeader>

            <CCardBody>
              <CTable>
                <CTableHead>
                  <CTableRow>
                    <CTableHeaderCell>Website</CTableHeaderCell>
                    <CTableHeaderCell>Visitors</CTableHeaderCell>
                    <CTableHeaderCell>Pageviews</CTableHeaderCell>
                    <CTableHeaderCell>Bounce Rate</CTableHeaderCell>
                  </CTableRow>
                </CTableHead>

                <CTableBody>

                  {Array.isArray(data) && data.length > 0 ? (
                    data.map((site) => (
                      <CTableRow key={site.id}>
                        <CTableDataCell>{site.website}</CTableDataCell>
                        <CTableDataCell>{site.visitors}</CTableDataCell>
                        <CTableDataCell>{site.pageviews}</CTableDataCell>
                        <CTableDataCell>{site.bounceRate}%</CTableDataCell>
                      </CTableRow>
                    ))
                  ) : (
                    <CTableRow>
                      <CTableDataCell colSpan="4">
                        No data available
                      </CTableDataCell>
                    </CTableRow>
                  )}

                </CTableBody>

              </CTable>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}

export default Dashboard