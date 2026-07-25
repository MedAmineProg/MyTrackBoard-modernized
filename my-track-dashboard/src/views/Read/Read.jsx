import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import MessageService from "../../service/MessageService";
import Swal from "sweetalert2";
import moment from "moment";

const Read = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const qc = useQueryClient();

  const { data = {} } = useQuery({
    queryKey: ["messages", id],
    queryFn: () => MessageService.get(id).then((r) => r.data.data),
  });

  const remove = useMutation({
    mutationFn: () => MessageService.remove(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["messages"] });
      navigate("/inbox");
    },
  });

  const onDelete = () => {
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
        remove.mutate(undefined, {
          onSuccess: () => Swal.fire("Deleted!", "Your message has been deleted.", "success"),
        });
      }
    });
  };

  return (
    <div>
      <section className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6">
              <h1>Read Mail</h1>
            </div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                <li className="breadcrumb-item active">Read Mail</li>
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
              <Link to="/inbox" className="btn btn-primary btn-block mb-3">Back to Inbox</Link>
              <div className="card card-primary card-outline">
                <div className="card-header">
                  <h3 className="card-title">Read Mail</h3>
                </div>
                <div className="card-body p-0">
                  <div className="mailbox-read-info">
                    <h5>{data.title}</h5>
                    <h6>From: {data.par}
                      <span className="mailbox-read-time float-right">{moment(data.time).format("lll")}</span>
                    </h6>
                  </div>
                  <div className="mailbox-read-message">
                    <p>{data.description}</p>
                  </div>
                </div>
                <div className="card-footer">
                  <div className="float-right">
                    <Link to="/inbox" type="button" className="btn btn-default"><i className="fas fa-reply" /> Inbox</Link>
                  </div>
                  <button type="button" className="btn btn-default" onClick={onDelete}>
                    <i className="far fa-trash-alt" /> Delete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Read;
