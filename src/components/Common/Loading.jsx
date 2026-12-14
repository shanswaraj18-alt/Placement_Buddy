import React from 'react'
import './Loading.css'

function Loading({ size = 'md', message = 'Loading...' }) {
  return (
    <div className="loading-container">
      <div className={`spinner spinner-${size}`}></div>
      {message && <p className="loading-message">{message}</p>}
    </div>
  )
}

export default Loading
