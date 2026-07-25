import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import MessageService from '../../service/MessageService'
import { messageSchema } from '../../validators/schemas'
import Swal from 'sweetalert2'

const Compose = () => {
  const navigate = useNavigate()
  const qc = useQueryClient()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(messageSchema) })

  const send = useMutation({
    mutationFn: (data) => MessageService.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['messages'] })
      Swal.fire('Saved!', '', 'success')
      navigate('/inbox')
    },
    onError: () => Swal.fire('Something went wrong', '', 'error'),
  })

  const onSubmit = (data) => send.mutate(data)

  return (
    <div>
      <section className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6">
              <h1>Compose</h1>
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                <li className="breadcrumb-item active">Compose</li>
              </ol>
            </div>
          </div>
        </div>
      </section>
      <form className="content" onSubmit={handleSubmit(onSubmit)}>
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-1"></div>
            <div className="col-md-9">
              <div className="card card-primary card-outline">
                <div className="card-header">
                  <h3 className="card-title">Compose New Message</h3>
                </div>
                <div className="card-body">
                  <div className="form-group">
                    <input className="form-control" placeholder="To:" {...register('par')} />
                  </div>
                  <div className="form-group">
                    <input className="form-control" placeholder="Subject:" {...register('title')} />
                    {errors.title && <small className="text-danger">{errors.title.message}</small>}
                  </div>
                  <div className="form-group">
                    <textarea className="form-control" style={{ height: 300 }} placeholder="Write Your Message Here:" {...register('description')} />
                    {errors.description && <small className="text-danger">{errors.description.message}</small>}
                  </div>
                </div>
                <div className="card-footer">
                  <div className="float-right">
                    <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                      <i className="far fa-envelope" /> Send
                    </button>
                  </div>
                  <button type="reset" className="btn btn-default"><i className="fas fa-times" /> Discard</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}

export default Compose
