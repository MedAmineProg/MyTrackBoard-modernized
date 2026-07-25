import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import Swal from 'sweetalert2'
import EmployeService from '../service/EmployeService'
import MessageService from '../service/MessageService'
import DocumentService from '../service/DocumentService'
import DemandeService from '../service/DemandeService'
import DemandePService from '../service/DemandePService'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function Home() {
  const navigate = useNavigate()

  const { data: employe = [] } = useQuery({ queryKey: ['employe'], queryFn: () => EmployeService.getAll().then((r) => r.data.data) })
  const { data: messages = [] } = useQuery({ queryKey: ['messages'], queryFn: () => MessageService.getAll().then((r) => r.data.data) })
  const { data: documents = [] } = useQuery({ queryKey: ['documents'], queryFn: () => DocumentService.getAll().then((r) => r.data.data) })
  const { data: conge = [] } = useQuery({ queryKey: ['conge'], queryFn: () => DemandeService.getAll().then((r) => r.data.data) })
  const { data: paiement = [] } = useQuery({ queryKey: ['paiement'], queryFn: () => DemandePService.getAll().then((r) => r.data.data) })

  const onClickHandle = (e) => {
    e.preventDefault()
    Swal.fire({
      title: 'Choisir le type des Requests',
      showDenyButton: true,
      confirmButtonText: 'Leave',
      denyButtonText: `Payment`,
    }).then((result) => {
      if (result.isConfirmed) navigate('/conge')
      else if (result.isDenied) navigate('/paiement')
    })
  }

  return (
    <div>
      <div className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6"><h1 className="m-0">Home</h1></div>
          </div>
        </div>
      </div>
      <section className="content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-3 col-6">
              <div className="small-box bg-success">
                <div className="inner">
                  <h3>{documents.length}</h3>
                  <p>Documents</p>
                </div>
                <div className="icon"><i className="ion ion-folder" /></div>
                <Link to="/getalldoc" className="small-box-footer">More info <i className="fas fa-arrow-circle-right" /></Link>
              </div>
            </div>
            <div className="col-lg-3 col-6">
              <div className="small-box bg-info">
                <div className="inner">
                  <h3>{messages.length}</h3>
                  <p>Messages</p>
                </div>
                <div className="icon"><i className="ion ion-chatbubble" /></div>
                <Link to="/inbox" className="small-box-footer">More info <i className="fas fa-arrow-circle-right" /></Link>
              </div>
            </div>
            <div className="col-lg-3 col-6">
              <div className="small-box bg-warning">
                <div className="inner">
                  <h3>{employe.length}</h3>
                  <p>Employees</p>
                </div>
                <div className="icon"><i className="ion ion-person" /></div>
                <Link to="/employe" className="small-box-footer">More info <i className="fas fa-arrow-circle-right" /></Link>
              </div>
            </div>
            <div className="col-lg-3 col-6">
              <div className="small-box bg-danger">
                <div className="inner">
                  <h3>{paiement.length + conge.length}</h3>
                  <p>Requests</p>
                </div>
                <div className="icon"><i className="ion ion-document" /></div>
                <a href="#" className="small-box-footer" onClick={onClickHandle}>More info <i className="fas fa-arrow-circle-right" /></a>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-8">
              <div className="card">
                <div className="card-header border-transparent">
                  <h3 className="card-title">Employees List</h3>
                </div>
                <div className="card-body p-0">
                  <div className="table-responsive">
                    <table className="table m-0">
                      <thead>
                        <tr>
                          <th>Image</th>
                          <th>Nom</th>
                          <th>Prenom</th>
                          <th>Télephone</th>
                        </tr>
                      </thead>
                      <tbody>
                        {employe.slice(0, 3).map((item) => (
                          <tr key={item._id}>
                            <td>{item.file && <img className="direct-chat-img" src={`${API_URL}/getImage/${item.file}`} alt={item.nom} />}</td>
                            <td>{item.nom}</td>
                            <td>{item.prenom}</td>
                            <td><span className="badge badge-success">{item.tel}</span></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="card-footer clearfix">
                  <Link to="/employe" className="btn btn-sm btn-info float-right">View Complete List</Link>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Latest Messages</h3>
                </div>
                <div className="card-body p-0">
                  <ul className="products-list product-list-in-card pl-2 pr-2">
                    {messages.slice(0, 4).map((item) => (
                      <li className="item" key={item._id}>
                        <div className="product-info">
                          <Link to={`/read/${item._id}`} className="product-title">{item.title}
                            <span className="badge badge-info float-right">{item.par}</span></Link>
                          <span className="product-description">{item.description}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="card-footer text-center">
                  <Link to="/inbox" className="uppercase">View Inbox</Link>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-md-4">
              <div className="card">
                <div className="card-header border-transparent">
                  <h3 className="card-title">Latest Documents</h3>
                </div>
                <div className="card-body p-0">
                  <div className="table-responsive">
                    <table className="table m-0">
                      <thead>
                        <tr>
                          <th>File</th>
                          <th>Type</th>
                        </tr>
                      </thead>
                      <tbody>
                        {documents.slice(0, 3).map((item) => (
                          <tr key={item._id}>
                            <td><a href={`${API_URL}/getImage/${item.file}`} target="_blank" rel="noreferrer">{item.file}</a></td>
                            <td>{item.type}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
                <div className="card-footer clearfix">
                  <Link to="/getalldoc" className="btn btn-sm btn-info float-right">View Complete List</Link>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card">
                <div className="card-header">
                  <h3 className="card-title">Latest Members</h3>
                </div>
                <div className="card-body p-0">
                  <ul className="users-list clearfix">
                    {employe.slice(0, 8).map((item) => (
                      <li key={item._id}>
                        <div>{item.file && <img style={{ height: '55px', width: '55px' }} src={`${API_URL}/getImage/${item.file}`} alt={item.nom} />}</div>
                        <a className="users-list-name" href="#">{item.nom}&nbsp;{item.prenom}</a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="card-footer text-center">
                  <Link to="/employe">View All Users</Link>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <Link to="/compose" className="info-box mb-3 bg-maroon">
                <span className="info-box-icon"><i className="far fa-comment" /></span>
                <div className="info-box-content">
                  <span className="info-box-text">Compose a new message</span>
                </div>
              </Link>
              <Link to="/horaire" className="info-box mb-3 bg-gradient-success">
                <span className="info-box-icon"><i className="far fa-calendar-alt" /></span>
                <div className="info-box-content">
                  <span className="info-box-text">Events</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
