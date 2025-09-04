import React from 'react'

function Contact() {
  return (
    <div style={{
      backgroundColor: '#c8c1d4ff',
      minHeight: '100vh',
      padding: '20px',
      textAlign: 'center'
    }}>
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">
          <button className="navbar-toggler btn btn-warning" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
            <span className="navbar-toggler-icon"></span>
          </button>
        </div>
      </nav>
      <div className="container">
        <div className="row g-4 justify-content-center">
          <div className="col-lg-6">
            <div className="contact-box">
              <h4 className="mb-4">Contact Form</h4>
              <form>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Your Name</label>
                  <input type="text" className="form-control" id="name" placeholder="Enter your name" required />
                </div>
                <div className="mb-3">
                  <label htmlFor="contact-email" className="form-label">Email address</label>
                  <input type="email" className="form-control" id="contact-email" placeholder="name@example.com" required />
                </div>
                <div className="mb-3">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea className="form-control" id="message" rows="4" placeholder="Write your message here" required></textarea>
                </div>
                <button type="submit" className="btn btn-primary">Send Message</button>
              </form>

              <hr className="my-4" />
              <button type="button" className="btn btn-outline-dark" data-bs-toggle="modal" data-bs-target="#exampleModal">
                Register
              </button>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="contact-box">
              <h4>College Info</h4>
              <p>
                <strong>Bannari Amman Institute of Technology</strong><br />
                Sathyamangalam, Tamil Nadu - 638401<br /><br />
                Phone: +91 98422 171700<br />
                Email: info@bitsathy.ac.in<br />
                Office Hours: Monday to Friday, 9:00 AM – 5:00 PM
              </p>
              <div className="mt-4 p-3 bg-light border rounded">
                <strong>Note:</strong> You are always welcome to visit our campus during working hours.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Register Modal */}
      <div className="modal fade" id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <form>
              <div className="modal-header">
                <h5 className="modal-title">Register</h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
              </div>
              <div className="modal-body">
                <div className="mb-2">
                  <label htmlFor="username" className="form-label">Username</label>
                  <input type="text" className="form-control" id="username" required />
                </div>
                <div className="mb-2">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input type="email" className="form-control" id="email" required />
                </div>
                <div className="mb-2">
                  <label htmlFor="password" className="form-label">Password</label>
                  <input type="password" className="form-control" id="password" required />
                </div>
                <div className="mb-2">
                  <label htmlFor="cpassword" className="form-label">Confirm Password</label>
                  <input type="password" className="form-control" id="cpassword" required />
                </div>
                <div className="mb-2">
                  <label htmlFor="dob" className="form-label">Date of Birth</label>
                  <input type="date" className="form-control" id="dob" required />
                </div>
                <div className="mb-2">
                  <label htmlFor="gender" className="form-label">Gender</label>
                  <select className="form-control" id="gender" required>
                    <option value="">Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-check mb-2">
                  <input className="form-check-input" type="checkbox" id="terms" required />
                  <label className="form-check-label" htmlFor="terms">
                    I agree to the terms and conditions
                  </label>
                </div>
              </div>
              <div className="modal-footer">
                <button type="submit" className="btn btn-success">Register</button>
                <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact
