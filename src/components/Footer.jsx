import React from 'react'
import '../style/Footer.css'

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-item">
          <label>Name</label>
          <p>Kunsang Lama</p>
        </div>
        <div className="footer-item">
          <label>Course</label>
          <p>MCA</p>
        </div>
        <div className="footer-item">
          <label>Semester</label>
          <p>First sem</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
