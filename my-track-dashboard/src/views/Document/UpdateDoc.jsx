import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import DocumentService from '../../service/DocumentService'
import { documentSchema } from '../../validators/schemas'
import Swal from 'sweetalert2'

const UpdateDoc = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const qc = useQueryClient()
  const [file, setFile] = useState(null)

  const { data } = useQuery({
    queryKey: ['documents', id],
    queryFn: () => DocumentService.get(id).then((r) => r.data.data),
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(documentSchema) })

  useEffect(() => {
    if (data) reset({ type: data.type, description: data.description })
  }, [data, reset])

  const update = useMutation({
    mutationFn: (formData) => DocumentService.update(id, formData),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['documents'] })
      Swal.fire('Saved!', '', 'success')
      navigate('/getalldoc')
    },
    onError: () => Swal.fire('Something went wrong', '', 'error'),
  })

  const onSubmit = (values) => {
    Swal.fire({
      title: 'Do you want to save the changes?',
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Save',
      denyButtonText: `Don't save`,
    }).then((result) => {
      if (result.isConfirmed) {
        const formdata = new FormData()
        if (file) formdata.append('file', file)
        formdata.append('type', values.type)
        formdata.append('description', values.description)
        update.mutate(formdata)
      } else if (result.isDenied) {
        Swal.fire('Changes are not saved', '', 'info')
      }
    })
  }

  return (
    <div>
      <section className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6"><h1>Update Information</h1></div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                <li className="breadcrumb-item active">Update Information</li>
              </ol>
            </div>
          </div>
        </div>
      </section>
      <section className="content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-2"></div>
            <div className="col-md-8">
              <div className="card card-primary">
                <div className="card-header">
                  <h3 className="card-title">Update document</h3>
                </div>
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="card-body">
                    <div className="form-group">
                      <label>Type</label>
                      <select className="form-control" {...register('type')}>
                        <option value="">--</option>
                        <option value="Employé">Employé</option>
                        <option value="Entreprise">Entreprise</option>
                      </select>
                      {errors.type && <small className="text-danger">{errors.type.message}</small>}
                    </div>
                    <div className="form-group">
                      <label>Description</label>
                      <input type="text" className="form-control" placeholder="Description" {...register('description')} />
                      {errors.description && <small className="text-danger">{errors.description.message}</small>}
                    </div>
                    <div className="form-group">
                      <label>File input</label>
                      <div className="input-group">
                        <div className="custom-file">
                          <input type="file" className="custom-file-input" name="file" onChange={(e) => setFile(e.target.files[0])} />
                          <label className="custom-file-label">Choose file</label>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="card-footer">
                    <button type="submit" className="btn btn-primary float-right">Submit</button>
                    <Link to="/getalldoc" className="btn btn-primary">Documents List</Link>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default UpdateDoc
