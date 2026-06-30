function Contact() {
  return (
    <div className="page">
      <div className="glass-card">
        <h1>Contact Us</h1>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Email" />
          <textarea placeholder="Message"></textarea>

          <button>Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;