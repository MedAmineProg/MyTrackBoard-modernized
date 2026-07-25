import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import DocumentService from "../../service/DocumentService";
import { documentSchema } from "../../validators/schemas";
import Swal from "sweetalert2";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function GetAllDocument() {
  const qc = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [file, setFile] = useState(null);

  const { data: documents = [], isLoading } = useQuery({
    queryKey: ["documents"],
    queryFn: () => DocumentService.getAll().then((r) => r.data.data),
  });

  const remove = useMutation({
    mutationFn: (id) => DocumentService.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["documents"] }),
  });

  const create = useMutation({
    mutationFn: (formData) => DocumentService.create(formData),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["documents"] });
      Swal.fire("Saved!", "", "success");
      setShowModal(false);
      reset();
      setFile(null);
    },
    onError: () => Swal.fire("Something went wrong", "", "error"),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(documentSchema) });

  const onDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085D6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        remove.mutate(id, {
          onSuccess: () => Swal.fire("Deleted!", "Your document has been deleted.", "success"),
        });
      }
    });
  };

  const onSubmit = (values) => {
    const formdata = new FormData();
    if (file) formdata.append("file", file);
    formdata.append("type", values.type);
    formdata.append("description", values.description);
    create.mutate(formdata);
  };

  const term = searchTerm.toLowerCase();
  const filtered = documents.filter((item) => {
    if (!term) return true;
    return (
      (item.file || "").toLowerCase().includes(term) ||
      (item.type || "").toLowerCase().includes(term) ||
      (item.description || "").toLowerCase().includes(term)
    );
  });

  return (
    <div>
      <section className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6"><h1>Documents List</h1></div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                <li className="breadcrumb-item active">Documents List</li>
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
                          <th>File</th>
                          <th>Type</th>
                          <th>Description</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filtered.map((item, index) => (
                          <tr key={item._id}>
                            <td>{index + 1}</td>
                            <td>
                              <a href={`${API_URL}/getImage/${item.file}`} target="_blank" rel="noreferrer">
                                {item.file}
                              </a>
                            </td>
                            <td>{item.type}</td>
                            <td>{item.description}</td>
                            <td>
                              <Link to={`/updatedoc/${item._id}`} className="btn btn-info btn-sm">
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
                    Ajouter un document
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {showModal && (
        <div className="modal fade show" style={{ display: "block", background: "rgba(0,0,0,.5)" }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h4 className="modal-title">Ajouter un document</h4>
                <button type="button" className="close" onClick={() => setShowModal(false)}>
                  <span>&times;</span>
                </button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit(onSubmit)}>
                  <div className="card-body">
                    <div className="form-group">
                      <label>Type</label>
                      <select className="form-control" {...register("type")}>
                        <option value="">--</option>
                        <option value="Employé">Employé</option>
                        <option value="Entreprise">Entreprise</option>
                      </select>
                      {errors.type && <small className="text-danger">{errors.type.message}</small>}
                    </div>
                    <div className="form-group">
                      <label>Description</label>
                      <input type="text" className="form-control" placeholder="Description" {...register("description")} />
                      {errors.description && <small className="text-danger">{errors.description.message}</small>}
                    </div>
                    <div className="form-group">
                      <label>File input</label>
                      <div className="input-group">
                        <div className="custom-file">
                          <input type="file" className="custom-file-input" id="exampleInputFile" name="file" onChange={(e) => setFile(e.target.files[0])} />
                          <label className="custom-file-label" htmlFor="exampleInputFile">Choose file</label>
                        </div>
                      </div>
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
  );
}

export default GetAllDocument;
