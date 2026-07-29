import SectionTitle from '../SectionTitle/SectionTitle';
import Button from '../Button/Button';

function Contact({ intro, email, campus, regNo }) {
  return (
    <section
      id="contact"
      className="py-24 px-5 bg-neutral-50 border-y border-neutral-200"
    >
      <div className="max-w-6xl mx-auto">
        <SectionTitle eyebrow="04 / Contact" title="Get In" highlight="Touch" />

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-neutral-600 text-lg leading-relaxed mb-7">
              {intro}
            </p>
            <div className="flex flex-col gap-3.5 text-sm text-neutral-500">
              <div className="flex items-center gap-3">
                <span className="w-8 text-center">📧</span> {email}
              </div>
              <div className="flex items-center gap-3">
                <span className="w-8 text-center">🏫</span> {campus}
              </div>
              <div className="flex items-center gap-3">
                <span className="w-8 text-center">🆔</span> {regNo}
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
            <Button type="button" variant="primary">
              Send Message ✦
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
