import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import EmployeService from '../../service/EmployeService'
import { employeSchema } from '../../validators/schemas'
import Swal from 'sweetalert2'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

function GetAllEmploye() {
  const qc = useQueryClient()
  const [searchTerm, setSearchTerm] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [file, setFile] = useState(null)

  const { data: employe = [], isLoading } = useQuery({
    queryKey: ['employe'],
    queryFn: () => EmployeService.getAll().then((r) => r.data.data),
  })

  const remove = useMutation({
    mutationFn: (id) => EmployeService.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['employe'] }),
  })

  const create = useMutation({
    mutationFn: (formData) => EmployeService.create(formData),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['employe'] })
      Swal.fire('Saved!', '', 'success')
      setShowModal(false)
      reset()
      setFile(null)
    },
    onError: () => Swal.fire('Something went wrong', '', 'error'),
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(employeSchema) })

  const onDelete = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085D6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!',
    }).then((result) => {
      if (result.isConfirmed) {
        remove.mutate(id, {
          onSuccess: () => Swal.fire('Deleted!', 'Your employee has been deleted.', 'success'),
        })
      }
    })
  }

  const onSubmit = (values) => {
    const formdata = new FormData()
    if (file) formdata.append('file', file)
    Object.entries(values).forEach(([k, v]) => formdata.append(k, v))
    create.mutate(formdata)
  }

  const term = searchTerm.toLowerCase()
  const filtered = employe.filter((item) => {
    if (!term) return true
    return (
      (item.nom || '').toLowerCase().includes(term) ||
      (item.prenom || '').toLowerCase().includes(term) ||
      (item.adresse || '').toLowerCase().includes(term) ||
      (item.email || '').toLowerCase().includes(term) ||
      String(item.tel || '').includes(term) ||
      (item.situ_fam || '').toLowerCase().includes(term)
    )
  })

  return (
    <div>
      <section className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6"><h1>Employees List</h1></div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                <li className="breadcrumb-item active">Employees List</li>
              </ol>
            </div>
          </div>
        </div>
      </section>
      <section className="content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <div className="form-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search Here"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                />
              </div>
              <div className="card">
                <div className="card-body">
                  {isLoading ? (
                    <p>Loading…</p>
                  ) : (
                    <table className="table table-bordered table-hover">
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Image</th>
                          <th>Nom</th>
                          <th>Prenom</th>
                          <th>Email</th>
                          <th>Adresse</th>
                          <th>Situ Fami</th>
                          <th>Téléphone</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filtered.map((item, index) => (
                          <tr key={item._id}>
                            <td>{index + 1}</td>
                            <td>
                              {item.file && (
                                <img className="direct-chat-img" src={`${API_URL}/getImage/${item.file}`} alt={item.nom} />
                              )}
                            </td>
                            <td>{item.nom}</td>
                            <td>{item.prenom}</td>
                            <td>{item.email}</td>
                            <td>{item.adresse}</td>
                            <td>{item.situ_fam}</td>
                            <td>{item.tel}</td>
                            <td className="project-state">
                              <span className="badge badge-success">{item.loginStatus}</span>
                            </td>
                            <td>
                              <Link to={`/updateemploye/${item._id}`} className="btn btn-info btn-sm">
                                <i className="fas fa-pencil-alt" />
                              </Link>
                              <button type="button" className="btn btn-danger btn-sm" onClick={() => onDelete(item._id)}>
                                <i className="fas fa-trash" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
              <div className="row">
                <div className="col-12">
                  <button type="button" className="btn btn-primary float-right" onClick={() => setShowModal(true)}>
                    Ajouter un employé
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* React-state modal (replaces the jQuery data-toggle Bootstrap modal). */}
      {showModal && (
        <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h4 className="modal-title">Ajouter un employé</h4>
                <button type="button" className="close" onClick={() => setShowModal(false)}>
                  <span>&times;</span>
                </button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="card-body">
                    <div className="form-group">
                      <label>Nom</label>
                      <input type="text" className="form-control" placeholder="Enter name" {...register('nom')} />
                      {errors.nom && <small className="text-danger">{errors.nom.message}</small>}
                    </div>
                    <div className="form-group">
                      <label>Prenom</label>
                      <input type="text" className="form-control" placeholder="Enter lastname" {...register('prenom')} />
                      {errors.prenom && <small className="text-danger">{errors.prenom.message}</small>}
                    </div>
                    <div className="form-group">
                      <label>Email</label>
                      <input type="email" className="form-control" placeholder="Enter email" {...register('email')} />
                      {errors.email && <small className="text-danger">{errors.email.message}</small>}
                    </div>
                    <div className="form-group">
                      <label>Password</label>
                      <input type="password" className="form-control" placeholder="Enter password" {...register('password')} />
                      {errors.password && <small className="text-danger">{errors.password.message}</small>}
                    </div>
                    <div className="form-group">
                      <label>Adresse</label>
                      <input type="text" className="form-control" placeholder="Enter adresse" {...register('adresse')} />
                      {errors.adresse && <small className="text-danger">{errors.adresse.message}</small>}
                    </div>
                    <div className="form-group">
                      <label>Téléphone</label>
                      <input type="number" className="form-control" placeholder="Telephone" {...register('tel')} />
                      {errors.tel && <small className="text-danger">{errors.tel.message}</small>}
                    </div>
                    <div className="form-group">
                      <label>Situation Familiale</label>
                      <select className="form-control" {...register('situ_fam')}>
                        <option value="">--</option>
                        <option value="marié">Marié</option>
                        <option value="divorcé">Divorcé</option>
                        <option value="séparé">Séparé</option>
                        <option value="célibataire">Célibataire</option>
                        <option value="veuf">Veuf</option>
                      </select>
                    </div>
                    <div className="custom-file">
                      <input type="file" className="custom-file-input" id="exampleInputFile" name="file" onChange={(e) => setFile(e.target.files[0])} />
                      <label className="custom-file-label" htmlFor="exampleInputFile">Choose file</label>
                    </div>
                  </div>
                  <div className="modal-footer justify-content-between">
                    <button type="button" className="btn btn-default" onClick={() => setShowModal(false)}>Close</button>
                    <button type="submit" className="btn btn-primary" disabled={isSubmitting || create.isPending}>Submit</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default GetAllEmploye
