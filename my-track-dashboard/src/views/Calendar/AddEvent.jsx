import React, { useState } from 'react'
import DateTime from 'react-datetime'
import 'react-datetime/css/react-datetime.css'

// State-driven modal (replaces react-modal). Rendered only when `isOpen`.
export default function AddEvent({ isOpen, onClose, onEventAdded }) {
  const [title, setTitle] = useState('')
  const [start, setStart] = useState(new Date())
  const [end, setEnd] = useState(new Date())

  if (!isOpen) return null

  const onSubmit = (event) => {
    event.preventDefault()
    onEventAdded({ title, start, end })
    onClose()
  }

  return (
    <div className="modal fade show" style={{ display: 'block', background: 'rgba(0,0,0,.7)' }}>
      <div className="modal-dialog">
        <div className="modal-content" style={{ background: '#343a40' }}>
          <div className="modal-header">
            <h4 className="modal-title text-white">Add Event</h4>
            <button type="button" className="close text-white" onClick={onClose}><span>&times;</span></button>
          </div>
          <div className="modal-body">
            <form onSubmit={onSubmit}>
              <div className="form-group">
                <label className="text-white">Event Title</label>
                <input type="text" className="form-control" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="text-white">Start Date</label>
                <DateTime value={start} onChange={(date) => setStart(date)} />
              </div>
              <div className="form-group">
                <label className="text-white">End Date</label>
                <DateTime value={end} onChange={(date) => setEnd(date)} />
              </div>
              <button className="btn btn-success float-right">Add Event</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
