import React from 'react'

export default function Layout({title, error=null, children}: { title: string, error?: string | null, children: React.ReactElement }) {
  return (
    <div className="container">
        <div className="card border-info">
          <div className="card-header bg-light text-center">
            <h1>{title}</h1>
          </div>
          <div className="card-body">
            {!error &&
              <>{children}</>
            }
            {error &&
              <div className="alert alert-danger">
                {error}
              </div>
            }
          </div>
        </div>
    </div>
  )
}