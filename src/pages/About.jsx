function About() {
  return (
    <div className="page">
      <div className="glass-card">
        <h1>About Us</h1>

        <div className="cards">
          <div className="small-card">
            ⚛️
            <h3>React</h3>
            <p>Frontend Library</p>
          </div>

          <div className="small-card">
            🛣️
            <h3>Routing</h3>
            <p>Client Side Navigation</p>
          </div>

          <div className="small-card">
            🚀
            <h3>Vite</h3>
            <p>Fast Development</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;