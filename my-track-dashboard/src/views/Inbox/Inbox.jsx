import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import MessageService from "../../service/MessageService";
import Swal from "sweetalert2";
import moment from "moment";

const Inbox = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const qc = useQueryClient();

  const { data: messages = [], isLoading } = useQuery({
    queryKey: ["messages"],
    queryFn: () => MessageService.getAll().then((r) => r.data.data),
  });

  const remove = useMutation({
    mutationFn: (id) => MessageService.remove(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["messages"] }),
  });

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
          onSuccess: () =>
            Swal.fire("Deleted!", "Your message has been deleted.", "success"),
        });
      }
    });
  };

  const term = searchTerm.toLowerCase();
  const filtered = messages.filter((item) => {
    if (!term) return true;
    return (
      (item.par || "").toLowerCase().includes(term) ||
      (item.title || "").toLowerCase().includes(term) ||
      (item.description || "").toLowerCase().includes(term) ||
      moment(item.time).format("lll").toLowerCase().includes(term)
    );
  });

  return (
    <div>
      <section className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6">
              <h1>Inbox</h1>
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                <li className="breadcrumb-item active">Inbox</li>
              </ol>
            </div>
          </div>
        </div>
      </section>
      <section className="content">
        <div className="row">
          <div className="col-md-12">
            <div className="form-group">
              <input
                type="text"
                className="form-control"
                placeholder="Search Here"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
              />
            </div>
            <div className="card card-primary card-outline">
              <div className="card-header">
                <h3 className="card-title">Inbox</h3>
              </div>
              <div className="card-body p-0">
                <div className="table-responsive mailbox-messages">
                  {isLoading ? (
                    <p className="p-3">Loading…</p>
                  ) : (
                    <table className="table table-hover table-striped">
                      <tbody>
                        {filtered.map((item) => (
                          <tr key={item._id}>
                            <td>
                              <div className="icheck-primary">
                                <button type="button" className="btn btn-default btn-sm" onClick={() => onDelete(item._id)}>
                                  <i className="far fa-trash-alt" />
                                </button>
                              </div>
                            </td>
                            <td className="mailbox-name">
                              <Link to={`/read/${item._id}`}>{item.par}</Link>
                            </td>
                            <td className="mailbox-subject">
                              <b>{item.title} </b>
                              {item.description && item.description.length > 60
                                ? `${item.description.substring(0, 60)}...`
                                : item.description}
                            </td>
                            <td className="mailbox-attachment" />
                            <td className="mailbox-date">{moment(item.time).format("lll")}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>
              <div className="card-footer p-0" />
            </div>
          </div>
          <div className="col-12">
            <Link to="/compose" type="button" className="btn btn-success float-right">
              Compose
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Inbox;
