function Contact() {
  return (
    <>
    {/* HERO */}
      <div
        className="hero"
        style={{
          backgroundImage: "url(/Images/image1.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          padding: "120px 20px",
          textAlign: "center",
        }}
      >
        <h1>Contact Us</h1>
        <p>We would love to hear from you.</p>
      </div>

      {/* CONTACT WRAPPER */}
      <main className="contact-wrapper">

        {/* INFO SIDE */}
        <div className="contact-info">
          <h3>Information</h3>

          <p><strong>Email</strong></p>
          <p>support@techstore.com</p>

          <p><strong>Phone</strong></p>
          <p>+961 70 123 456</p>

          <p><strong>Location</strong></p>
          <p>Lebanon</p>

          <br />

          <p className="note">
            Response time: usually within 24 hours.
          </p>
        </div>

        {/* FORM SIDE */}
        <div className="contact-form">
          <h3>Send Message</h3>

          <form>
            <p>Name</p>
            <input type="text" placeholder="Enter your full name" />

            <p>Email</p>
            <input type="email" placeholder="Enter your email" />

            <p>Subject</p>
            <input type="text" placeholder="Subject" />

            <p>Message</p>
            <textarea rows="7" placeholder="Write your message here..."></textarea>

            <button type="submit">Send Message</button>
          </form>
        </div>

      </main>
    </>
  );
}

export default Contact;