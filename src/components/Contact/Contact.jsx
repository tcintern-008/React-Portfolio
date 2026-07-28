function Contact() {
  return (
    <section
      id="contact"
      className="py-24 px-5 bg-neutral-50 border-y border-neutral-200"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-xs font-semibold tracking-widest uppercase text-accent mb-4">
          04 / Contact
        </div>
        <h2 className="font-display text-3xl md:text-4xl font-extrabold mb-10">
          Get In <span className="text-accent">Touch</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-neutral-600 text-lg leading-relaxed mb-7">
              Feel free to reach out for collaborations, questions, or just a
              hello. I'm always open to connecting with fellow developers.
            </p>
            <div className="flex flex-col gap-3.5 text-sm text-neutral-500">
              <div className="flex items-center gap-3">
                <span className="w-8 text-center">📧</span>{' '}
                rayyanbashir5921@gmail.com
              </div>
              <div className="flex items-center gap-3">
                <span className="w-8 text-center">🏫</span> COMSATS
                University, Sahiwal Campus
              </div>
              <div className="flex items-center gap-3">
                <span className="w-8 text-center">🆔</span> SP24-BCS-059
              </div>
            </div>
          </div>

          <form className="flex flex-col gap-3.5">
            <input
              type="text"
              placeholder="Your Name"
              required
              className="w-full px-4.5 py-3.5 rounded-lg bg-white border border-neutral-200 focus:border-accent outline-none text-sm placeholder:text-neutral-400"
            />
            <input
              type="email"
              placeholder="Your Email"
              required
              className="w-full px-4.5 py-3.5 rounded-lg bg-white border border-neutral-200 focus:border-accent outline-none text-sm placeholder:text-neutral-400"
            />
            <textarea
              rows="4"
              placeholder="Your Message"
              required
              className="w-full px-4.5 py-3.5 rounded-lg bg-white border border-neutral-200 focus:border-accent outline-none text-sm placeholder:text-neutral-400 resize-y"
            ></textarea>
            <button
              type="button"
              className="self-start inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-accent text-neutral-900 font-medium text-sm hover:bg-accent2 hover:-translate-y-0.5 transition"
            >
              Send Message ✦
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
