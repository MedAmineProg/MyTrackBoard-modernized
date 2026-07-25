import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Sidebar() {
  // React-driven treeview (replaces AdminLTE's jQuery data-widget="treeview").
  const [openMenu, setOpenMenu] = useState(null)
  const toggle = (name) => setOpenMenu((cur) => (cur === name ? null : name))
  const menuClass = (name) => `nav-item${openMenu === name ? ' menu-open' : ''}`

  return (
    <aside className="main-sidebar sidebar-dark-primary elevation-4">
      <Link to="/" className="brand-link">
        <img src={'/dist/img/output-onlinepngtools.png'} alt="AdminLTE Logo" className="brand-image img-circle elevation-3" style={{ opacity: '.8' }} />
        <span className="brand-text font-weight-light">MyTrackBoard</span>
      </Link>
      <div className="sidebar">
        <div className="user-panel mt-3 pb-3 mb-3 d-flex">
          <div className="image">
            <img src={'/dist/img/user2-160x160.jpg'} className="img-circle elevation-2" alt="User" />
          </div>
          <div className="info">
            <Link to="/" className="d-block">Mohamed Amine Abid</Link>
          </div>
        </div>
        <nav className="mt-2">
          <ul className="nav nav-pills nav-sidebar flex-column" role="menu">
            <li className="nav-item">
              <Link to="/" className="nav-link">
                <i className="nav-icon fas fa-tachometer-alt" />
                <p>Home</p>
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/employe" className="nav-link">
                <i className="nav-icon fas fa-th" />
                <p>Employees</p>
              </Link>
            </li>
            <li className={menuClass('requests')}>
              <a href="#" className="nav-link" onClick={(e) => { e.preventDefault(); toggle('requests') }}>
                <i className="nav-icon fas fa-copy" />
                <p>
                  Requests
                  <i className="fas fa-angle-left right" />
                </p>
              </a>
              <ul className="nav nav-treeview" style={{ display: openMenu === 'requests' ? 'block' : 'none' }}>
                <li className="nav-item">
                  <Link to="/conge" className="nav-link">
                    <i className="far fa-circle nav-icon" />
                    <p>Leave</p>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/paiement" className="nav-link">
                    <i className="far fa-circle nav-icon" />
                    <p>Payment</p>
                  </Link>
                </li>
              </ul>
            </li>
            <li className="nav-item">
              <Link to="/getalldoc" className="nav-link">
                <i className="nav-icon fas fa-book" />
                <p>Documents</p>
              </Link>
            </li>
            <li className={menuClass('messages')}>
              <a href="#" className="nav-link" onClick={(e) => { e.preventDefault(); toggle('messages') }}>
                <i className="nav-icon far fa-envelope" />
                <p>
                  Messages
                  <i className="fas fa-angle-left right" />
                </p>
              </a>
              <ul className="nav nav-treeview" style={{ display: openMenu === 'messages' ? 'block' : 'none' }}>
                <li className="nav-item">
                  <Link to="/inbox" className="nav-link">
                    <i className="far fa-circle nav-icon" />
                    <p>Inbox</p>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link to="/compose" className="nav-link">
                    <i className="far fa-circle nav-icon" />
                    <p>Send</p>
                  </Link>
                </li>
              </ul>
            </li>
            <li className="nav-item">
              <Link to="/horaire" className="nav-link">
                <i className="nav-icon fas fa-calendar-alt" />
                <p>Calendar</p>
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </aside>
  )
}

export default Sidebar
