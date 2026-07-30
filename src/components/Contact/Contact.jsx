import { useState } from 'react';
import SectionTitle from '../SectionTitle/SectionTitle';
import Button from '../Button/Button';

function Contact({ intro, email, campus, regNo }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [feedback, setFeedback] = useState({ text: '', type: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setFeedback({ text: 'Please fill in all fields before sending.', type: 'error' });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setFeedback({ text: 'Please enter a valid email address.', type: 'error' });
      return;
    }

    setFeedback({
      text: "Message sent successfully. I'll get back to you soon.",
      type: 'success',
    });
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="py-20 px-6 bg-neutral-50 dark:bg-neutral-900/40 border-y border-neutral-200 dark:border-neutral-800"
    >
      <div className="max-w-5xl mx-auto">
        <SectionTitle eyebrow="Contact" title="Get In" highlight="Touch" />

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-neutral-600 dark:text-neutral-400 text-base leading-relaxed mb-6">
              {intro}
            </p>
            <div className="flex flex-col gap-3 text-sm text-neutral-500 dark:text-neutral-400">
              <div className="flex items-center gap-3">
                <span className="w-5 text-accent">✉</span> {email}
              </div>
              <div className="flex items-center gap-3">
                <span className="w-5 text-accent">🎓</span> {campus}
              </div>
              <div className="flex items-center gap-3">
                <span className="w-5 text-accent">ID</span> {regNo}
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className="w-full px-4 py-3 rounded-md bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 focus:border-accent outline-none text-sm placeholder:text-neutral-400"
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              className="w-full px-4 py-3 rounded-md bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 focus:border-accent outline-none text-sm placeholder:text-neutral-400"
            />
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows="4"
              placeholder="Your Message"
              className="w-full px-4 py-3 rounded-md bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 focus:border-accent outline-none text-sm placeholder:text-neutral-400 resize-y"
            ></textarea>
            <Button type="submit" variant="primary">
              Send Message
            </Button>

            {feedback.text && (
              <p
                className={`text-sm ${
                  feedback.type === 'success' ? 'text-emerald-600' : 'text-red-500'
                }`}
              >
                {feedback.text}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
