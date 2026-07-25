import React from 'react'
import { Link } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import DemandePService from '../../service/DemandePService'
import Swal from 'sweetalert2'
import moment from 'moment'

function Paiement() {
  const qc = useQueryClient()

  const { data: demandes = [], isLoading } = useQuery({
    queryKey: ['paiement'],
    queryFn: () => DemandePService.getAll().then((r) => r.data.data),
  })

  const remove = useMutation({
    mutationFn: (id) => DemandePService.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['paiement'] }),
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
              <h1>Payment Requests List</h1>
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                <li className="breadcrumb-item active">Payment Requests List</li>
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
                          <th>Type_Paie</th>
                          <th>Date_Depot</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {demandes.map((item, index) => (
                          <tr key={item._id}>
                            <td>{index + 1}</td>
                            <td>{item.type_paie}</td>
                            <td>{moment(item.date_depot).format('LL')}</td>
                            <td className="project-state">
                              <span className="badge">{item.status}</span>
                            </td>
                            <td>
                              <Link to={`/updatestatusPR/${item._id}`} className="btn btn-danger btn-sm">
                                Refuser
                              </Link>
                              <Link to={`/updatestatusP/${item._id}`} className="btn btn-success float-right btn-sm">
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

export default Paiement
