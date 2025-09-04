import React from 'react';

function Home() {
  return (
    <div style={{
      backgroundColor: '#8fa2b2ff',
      minHeight: '100vh',
      padding: '20px',
      textAlign: 'center'
    }}>
      {/* Carousel */}
      <div id="carouselExample" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="https://www.bitsathy.ac.in/wp-content/uploads/1195-Hacksogan-2025-01-scaled.jpg"
              className="d-block w-100"
              alt="Event 1"
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://www.bitsathy.ac.in/wp-content/uploads/1175-Saptang-Labs-16-LPA-scaled.jpg"
              className="d-block w-100"
              alt="Event 2"
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://www.bitsathy.ac.in/wp-content/uploads/TIFAN-scaled.jpg"
              className="d-block w-100"
              alt="Event 3"
            />
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
        </button>
      </div>

      {/* Welcome Section */}
      <div className="container mt-5">
        <div className="text-center">
          <h2><mark>Welcome to</mark> Bannari Amman Institute of Technology</h2>
          <p className="lead">Empowering students through technology, research, innovation, and values.</p>
        </div>
      </div>

      {/* About Section */}
      <div className="container my-5">
        <div className="row g-4 align-items-center">
          <div className="col-md-5">
            <img
              src="https://www.bitsathy.ac.in/wp-content/uploads/About-Card-scaled.jpg"
              className="img-fluid rounded"
              alt="Campus"
            />
          </div>
          <div className="col-md-7">
            <h2><mark>About Our</mark> Campus</h2>
            <p style={{ textAlign: 'justify' }}>
              Bannari Amman Institute of Technology is a vibrant, innovative institution that nurtures creativity,
              excellence, and character. The serene campus and committed faculty provide the perfect environment
              for academic and personal growth. With cutting-edge infrastructure and an emphasis on research and
              values, BIT is one of the most sought-after institutions in Tamil Nadu.
            </p>
          </div>
        </div>
      </div>

      {/* Why Choose BIT */}
      <div className="container my-5">
        <h2 className="section-title"><mark>Why</mark> Choose BIT?</h2>
        <div className="row g-4 text-center">
          <div className="col-md-4">
            <div className="card p-3 highlight-card h-100">
              <h4>Top Placements</h4>
              <p>Consistent 90%+ placements every year in top companies like TCS, Infosys, Amazon, and more.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-3 highlight-card h-100">
              <h4>Research Focus</h4>
              <p>BIT houses 20+ research labs encouraging innovation, patents, and real-world applications.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-3 highlight-card h-100">
              <h4>Innovation Culture</h4>
              <p>Student startups, incubation centers, hackathons, and global tech events boost creative minds.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
