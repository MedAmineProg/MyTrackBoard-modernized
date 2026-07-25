import React from 'react'
import { Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import DemandeService from '../../service/DemandeService'
import Swal from 'sweetalert2'
import moment from 'moment'

function Conge() {
  const qc = useQueryClient()

  const { data: demandes = [], isLoading } = useQuery({
    queryKey: ['conge'],
    queryFn: () => DemandeService.getAll().then((r) => r.data.data),
  })

  const remove = useMutation({
    mutationFn: (id) => DemandeService.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['conge'] }),
  })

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
          onSuccess: () =>
            Swal.fire('Deleted!', 'Your Demande has been deleted.', 'success'),
        })
      }
    })
  }

  return (
    <div>
      <section className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6">
              <h1>Leave Requests List</h1>
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                <li className="breadcrumb-item active">Leave Requests List</li>
              </ol>
            </div>
          </div>
        </div>
      </section>
      <section className="content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-12">
              <div className="card">
                <div className="card-body">
                  {isLoading ? (
                    <p>Loading…</p>
                  ) : (
                    <table className="table table-bordered table-hover">
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Type_Conge</th>
                          <th>Date_Debutconge</th>
                          <th>Date_Finconge</th>
                          <th>Duree_Conge</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {demandes.map((item, index) => (
                          <tr key={item._id}>
                            <td>{index + 1}</td>
                            <td>{item.type_conge}</td>
                            <td>{moment(item.date_debutconge).format('LL')}</td>
                            <td>{moment(item.date_finconge).format('LL')}</td>
                            <td>{item.duree_conge}</td>
                            <td className="project-state">
                              <span className="badge">{item.status}</span>
                            </td>
                            <td>
                              <Link to={`/updatestatusR/${item._id}`} className="btn btn-danger btn-sm">
                                Refuser
                              </Link>
                              <Link to={`/updatestatus/${item._id}`} className="btn btn-success float-right btn-sm">
                                Accepter
                              </Link>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Conge
