

function About(){
    return(
        <div className="m-4 p-4" style={{ marginBottom: '40%' }}>
            <h1 className="display-4 fw-bold mb-4 text-start">
            About
          </h1>
        <div className="text-center">
          <div>
            <img 
              src="https://user-gen-media-assets.s3.amazonaws.com/seedream_images/85cf0faf-e5db-457f-b7ba-9450cc9d0dcf.png" 
              alt="MovieHub Logo" 
              style={{ height:'500px', maxWidth:'600px' }}
            />
          </div>
      
          
      
          <div className="row justify-content-center">
            <div className="col-lg-10 col-xl-8">
              <div className="lead text-white mb-4" style={{ fontSize: '1.3rem', lineHeight: '1.6' }}>
                MovieHub is a modern, user-friendly web application designed to be the ultimate destination for movie enthusiasts. 
                It offers a seamless experience to explore, save, and manage your favorite movies in one centralized platform. 
                Built with the latest technologies such as <strong>React</strong> for a dynamic frontend and <strong>localStorage</strong> 
                for persistent data management, MovieHub ensures that your movie preferences are always just a click away.
              </div>
      
              <div className="row g-4 mb-5">
                <div className="col-md-6">
                  <div className="bg-dark bg-opacity-50 p-4 rounded-4 border-warning border-3">
                    <h3 className="text-warning mb-3">
                      <i className="bi bi-film me-2"></i>Discover & Save
                    </h3>
                    <p className="text-light">
                      Browse curated movie lists, add favorites to personalized collections, and remove movies effortlessly. 
                      Intuitive navigation delivers an immersive movie discovery experience.
                    </p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="bg-dark bg-opacity-50 p-4 rounded-4 border-warning border-3">
                    <h3 className="text-warning mb-3">
                      <i className="bi bi-star-fill me-2"></i>Smart Features
                    </h3>
                    <p className="text-light">
                      Real-time favorite toggling, persistent storage across sessions, and context-based state management for 
                      smooth performance. Clean layouts with highlighted visual cues.
                    </p>
                  </div>
                </div>
              </div>
      
              <div className="bg-gradient bg-warning bg-opacity-10 p-5 rounded-5 border border-warning border-opacity-50 mb-4">
                <h4 className="text-warning mb-4 fw-bold">
                  <i className="bi bi-cpu me-2"></i>Powered By
                </h4>
                <div className="row text-center">
                  <div className="col-md-4 mb-3">
                    <div className="p-3 bg-dark rounded-3">
                      <i className="bi bi-filetype-js display-4 text-warning"></i>
                      <div className="fw-bold text-warning mt-2">React</div>
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <div className="p-3 bg-dark rounded-3">
                      <i className="bi bi-database display-4 text-primary"></i>
                      <div className="fw-bold text-primary mt-2">localStorage</div>
                    </div>
                  </div>
                  <div className="col-md-4 mb-3">
                    <div className="p-3 bg-dark rounded-3">
                      <i className="bi bi-bootstrap display-4 text-info"></i>
                      <div className="fw-bold text-info mt-2">Bootstrap</div>
                    </div>
                  </div>
                </div>
              </div>
      
              <div className="text-center p-5 bg-dark bg-opacity-75 rounded-5">
                <h2 className="text-warning mb-4">Ready to Dive into Movies?</h2>
                <p className="lead text-light mb-4">Whether you're a casual viewer or passionate cinephile, MovieHub makes movie management enjoyable.</p>
                <button className="btn btn-warning btn-lg px-5 fw-bold">
                  <i className="bi bi-play-circle me-2"></i>Start Exploring
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
    )
}

export default About