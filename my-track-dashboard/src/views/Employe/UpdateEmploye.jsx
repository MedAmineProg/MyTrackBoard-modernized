import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import EmployeService from '../../service/EmployeService'
import { employeUpdateSchema } from '../../validators/schemas'
import Swal from 'sweetalert2'

const UpdateEmploye = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const qc = useQueryClient()
  const [file, setFile] = useState(null)

  const { data } = useQuery({
    queryKey: ['employe', id],
    queryFn: () => EmployeService.get(id).then((r) => r.data.data),
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(employeUpdateSchema) })

  useEffect(() => {
    if (data) {
      reset({
        nom: data.nom, prenom: data.prenom, email: data.email,
        adresse: data.adresse, tel: data.tel, situ_fam: data.situ_fam,
      })
    }
  }, [data, reset])

  const update = useMutation({
    mutationFn: (formData) => EmployeService.update(id, formData),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['employe'] })
      Swal.fire('Saved!', '', 'success')
      navigate('/employe')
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
        Object.entries(values).forEach(([k, v]) => {
          if (v !== undefined && v !== '') formdata.append(k, v)
        })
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
            <div className="col-md-7">
              <div className="card card-primary">
                <div className="card-header">
                  <h3 className="card-title">Modify Here</h3>
                </div>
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
                    <div className="form-group">
                      <label>Image</label>
                      <div className="custom-file">
                        <input type="file" className="custom-file-input" id="exampleInputFile" name="file" onChange={(e) => setFile(e.target.files[0])} />
                        <label className="custom-file-label" htmlFor="exampleInputFile">Choose file</label>
                      </div>
                    </div>
                  </div>
                  <div className="card-footer">
                    <button type="submit" className="btn btn-primary">Submit</button>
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

export default UpdateEmploye
