'use client'

export default function ContactForm() {
  return (
    <div className="contact-form-wrap">
      <div className="form-title">Send a message</div>
      <form onSubmit={(e) => e.preventDefault()}>
        <div className="form-group">
          <label className="form-label">Name</label>
          <input type="text" className="form-input" placeholder="Your name" />
        </div>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input type="email" className="form-input" placeholder="you@company.com" />
        </div>
        <div className="form-group">
          <label className="form-label">Message</label>
          <textarea className="form-textarea" placeholder="Tell me about your project..."></textarea>
        </div>
        <button type="submit" className="form-submit">
          Send message
        </button>
      </form>
    </div>
  )
}
