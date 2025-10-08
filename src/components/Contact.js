import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:5000/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      alert(data.message);
    } catch (error) {
      alert('Error sending message. Try again later.');
    }
  };

  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Your Name" required onChange={(e) => setForm({...form, name: e.target.value})}/>
        <input type="email" placeholder="Your Email" required onChange={(e) => setForm({...form, email: e.target.value})}/>
        <textarea placeholder="Your Message" required onChange={(e) => setForm({...form, message: e.target.value})}></textarea>
        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}

export default Contact;
