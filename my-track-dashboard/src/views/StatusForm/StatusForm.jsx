import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Swal from "sweetalert2";

// Single component replacing UpdateStatus / UpdateStatusR / UpdateStatusP /
// UpdateStatusPR (which were near-identical copy-paste). `service` and `backTo`
// are passed per route. All three statuses are offered here, which also fixes
// the old bug where the "refuse" pages could not actually set "Refused".
const STATUSES = ["Pending", "Accepted", "Refused"];

export default function StatusForm({ service, backTo, queryKey }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [status, setStatus] = useState("");

  const { data, isLoading } = useQuery({
    queryKey: [queryKey, id],
    queryFn: () => service.get(id).then((r) => r.data.data),
  });

  useEffect(() => {
    if (data && data.status) setStatus(data.status);
  }, [data]);

  const mutation = useMutation({
    mutationFn: () => service.update(id, { status }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [queryKey] });
      Swal.fire("Saved!", "", "success");
      navigate(backTo);
    },
    onError: () => Swal.fire("Something went wrong", "", "error"),
  });

  const onSubmit = (e) => {
    e.preventDefault();
    Swal.fire({
      title: "Do you want to save the changes?",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: "Save",
      denyButtonText: `Don't save`,
    }).then((result) => {
      if (result.isConfirmed) mutation.mutate();
      else if (result.isDenied) Swal.fire("Changes are not saved", "", "info");
    });
  };

  return (
    <div>
      <section className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6">
              <h1>Update Information</h1>
            </div>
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
                  <h3 className="card-title">Update request status</h3>
                </div>
                <form onSubmit={onSubmit}>
                  <div className="card-body">
                    <div className="form-group">
                      <label>Set the request status</label>
                      <select
                        className="form-control"
                        name="status"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                        disabled={isLoading}
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="card-footer">
                    <button type="submit" className="btn btn-primary float-right" disabled={mutation.isPending}>
                      Confirm
                    </button>
                    <Link to={backTo} className="btn btn-primary">Back to list</Link>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
