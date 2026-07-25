import React, { useRef, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import "react-datetime/css/react-datetime.css";
import { Link } from "react-router-dom";
import moment from "moment";
import AddEvent from "./AddEvent";
import http from "../../service/AxiosContext";

const Calendarb = () => {
  const [modalOpen, setModal] = useState(false);
  const [events, setEvents] = useState([]);
  const calendarRef = useRef(null);

  const onEventAdded = (event) => {
    const calendarApi = calendarRef.current.getApi();
    calendarApi.addEvent({
      start: moment(event.start).toDate(),
      end: moment(event.end).toDate(),
      title: event.title,
    });
  };

  async function handleEventAdd(data) {
    await http.post("/calendar/create", data.event);
  }

  async function handleDateSet(data) {
    const response = await http.get(
      "/calendar/getdate?start=" +
        moment(data.start).toISOString() +
        "&end=" +
        moment(data.end).toISOString()
    );
    setEvents(response.data);
  }

  return (
    <div>
      <section className="content-header">
        <div className="container-fluid">
          <div className="row mb-2">
            <div className="col-sm-6"><h1>Calendar</h1></div>
            <div className="col-sm-6">
              <ol className="breadcrumb float-sm-right">
                <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                <li className="breadcrumb-item active">Calendar</li>
              </ol>
            </div>
          </div>
        </div>
      </section>
      <section className="content">
        <div className="container-fluid">
          <div className="row">
            <div className="col-md-1"></div>
            <div className="col-md-9">
              <div className="card card-primary">
                <div className="card-body p-0">
                  <div style={{ position: "relative", zIndex: 0 }}>
                    <FullCalendar
                      ref={calendarRef}
                      events={events}
                      plugins={[dayGridPlugin]}
                      initialView="dayGridMonth"
                      eventAdd={(event) => handleEventAdd(event)}
                      datesSet={(date) => handleDateSet(date)}
                    />
                  </div>
                  <AddEvent
                    isOpen={modalOpen}
                    onClose={() => setModal(false)}
                    onEventAdded={onEventAdded}
                  />
                </div>
              </div>
              <button type="button" className="btn btn-success float-right" onClick={() => setModal(true)}>
                Add Event
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Calendarb;
