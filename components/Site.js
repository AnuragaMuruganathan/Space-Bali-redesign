import Image from 'next/image';
import { curriculum, pricing, reviews, teachers, trainingDay, trainingFaqs } from '../lib/content';
import ResponsiveImage from './ResponsiveImage';
import Header from './Header';
import Spaces from './Spaces';
import Schedule from './Schedule';
import Gallery from './Gallery';
import ContactForm from './ContactForm';

function Arrow() {
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5" /></svg>;
}

function ContactIcon({ name }) {
  const paths = {
    pin: 'M10 18s6-5 6-10a6 6 0 1 0-12 0c0 5 6 10 6 10Zm0-8a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
    clock: 'M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm0-12v5l3 2',
    mail: 'M3 5h14v11H3zM3 5l7 6 7-6',
    map: 'M3 5l4-2 6 2 4-2v12l-4 2-6-2-4 2V5Zm4-2v12m6-10v10',
  };
  return <svg viewBox="0 0 20 20" aria-hidden="true"><path d={paths[name]} /></svg>;
}

function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="hero-top">
        <div className="hero-main">
          <div className="hero-arch">
            <ResponsiveImage src="/images/philosophy.webp" alt="A yoga student standing between softly lit curtains" priority sizes="(max-width: 760px) 42vw, 42vw" />
          </div>
          <div className="hero-copy">
            <h1 id="hero-title"><span>Your body already</span>{' '}<span>knows the way.</span></h1>
            <span className="hero-rule" aria-hidden="true" />
            <div className="hero-side">
              <p>A 200-hour Vinyasa Yoga Teacher Training rooted in Awakening Vinyasa and Somatics, in Bingin, Bali.</p>
              <div className="hero-actions">
                <a href="#training" className="button button-light">Explore the training <Arrow /></a>
                <a href="#spaces" className="text-link">Visit The Space <Arrow /></a>
              </div>
            </div>
          </div>
        </div>
        <div className="next-training"><span>Next training</span><strong>10–30 January 2027</strong><a href="#training" className="text-link">All 2027 dates <Arrow /></a></div>
      </div>
      <div className="hero-media">
        <div className="hero-frame hero-frame-main"><ResponsiveImage src="/images/popup-image.webp" alt="Yoga backbend and a nautilus shell, representing The Space Bali teacher training" priority sizes="(max-width: 760px) 43vw, 42vw" /></div>
        <div className="hero-frame"><ResponsiveImage src="/images/a-day-in-life-image.webp" alt="A teacher training student practicing a headstand" priority sizes="(max-width: 760px) 29vw, 29vw" /></div>
        <div className="hero-frame"><ResponsiveImage src="/images/philosophy.webp" alt="A yoga student standing between softly lit curtains" priority sizes="(max-width: 760px) 29vw, 29vw" /></div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title" tabIndex={-1}>
      <div className="section-inner about-inner">
        <div className="section-head">
          <h2 id="about-title">A home for practice, focus and connection.</h2>
          <div className="section-intro"><p>The Space Bali is a vibrant community hub in the heart of Uluwatu. Practice yoga, train, work, or simply relax with good coffee and community.</p><p>Our vision is a home for balance, where professional goals and personal well-being go hand in hand.</p></div>
        </div>
        <div className="about-mosaic">
          <figure className="about-main"><ResponsiveImage src="/images/img-0183-scaled.webp" alt="The Space Bali community sharing a picnic outdoors" sizes="(max-width: 760px) 55vw, 48vw" /></figure>
          <figure><ResponsiveImage src="/images/img-0159.webp" alt="An overhead view of a shared cafe table" sizes="(max-width: 760px) 45vw, 25vw" /></figure>
          <figure><ResponsiveImage src="/images/img-0182-scaled.webp" alt="Friends relaxing in the tropical garden" sizes="(max-width: 760px) 45vw, 25vw" /></figure>
        </div>
        <div className="facility-line"><span>Showers & bathrooms</span><span>Garden chill area</span><span>Private call room</span><span>Meeting room</span><span>Motorbike parking</span></div>
      </div>
    </section>
  );
}

function Training() {
  return (
    <section className="section training" id="training" aria-labelledby="training-title" tabIndex={-1}>
      <div className="section-inner training-inner">
        <div className="training-top">
          <div><h2 id="training-title">200-hour Vinyasa<br /> Teacher Training</h2><p>Daily asana, pranayama, meditation, anatomy, philosophy and hands-on teaching with personal guidance.</p></div>
          <div className="training-dates" aria-label="Upcoming training dates"><span>10–30 January 2027</span><span>1–22 March 2027</span><span>10–30 June 2027</span><span>10–30 September 2027</span></div>
        </div>
        <div className="training-body">
          <div className="training-images">
            <div><ResponsiveImage src="/images/anatomy.webp" alt="A student practicing a deep backbend in a monochrome studio" sizes="(max-width: 760px) 50vw, 20vw" /></div>
            <div><ResponsiveImage src="/images/teaching-practice.webp" alt="A teacher guiding students through a Vinyasa practice" sizes="(max-width: 760px) 50vw, 20vw" /></div>
          </div>
          <div className="training-details">
            <details><summary>Explore the curriculum</summary><div className="curriculum">{curriculum.map(([title, text]) => <div className="curriculum-item" key={title}><h3>{title}</h3><p>{text}</p></div>)}</div></details>
            <details><summary>A typical training day</summary><dl className="day-schedule">{trainingDay.map(([time, activity]) => <div key={time}><dt>{time}</dt><dd>{activity}</dd></div>)}</dl><p className="detail-note">One full day off each week. Schedule may vary for guest teachers and workshops.</p></details>
            <details><summary>Travel, accommodation & coworking</summary><div className="faq-list">{trainingFaqs.map(([question, answer]) => <div key={question}><h3>{question}</h3><p>{answer}</p></div>)}</div></details>
          </div>
        </div>
        <div className="teacher-line"><h3>Teachers</h3><p>{teachers.join(' · ')}</p></div>
        <div className="training-actions"><p>21 days · Yoga Alliance certificate · Course-only available</p><a href="#pricing" className="button button-dark">View training options <Arrow /></a></div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="section pricing" id="pricing" aria-labelledby="pricing-title" tabIndex={-1}>
      <div className="section-inner pricing-inner">
        <div className="section-head pricing-head"><div><h2 id="pricing-title">Choose how you<br /> want to join.</h2><p>Course-only and accommodation options for the 2027 training.</p></div><Image src="/brand/rys.png" alt="Yoga Alliance Registered Yoga School 200" width="300" height="255" /></div>
        <div className="price-grid">
          {pricing.map((option) => (
            <article className={`price-card${option.featured ? ' featured' : ''}`} key={option.name}>
              <h3>{option.name}</h3><div className="price">{option.price}</div><p className="price-note">{option.note}</p>
              <ul>{option.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              <a href="#contact" className={`button ${option.featured ? 'button-light' : 'button-outline'}`}>Enquire about this option <Arrow /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section className="section reviews" id="reviews" aria-labelledby="reviews-title" tabIndex={-1}>
      <div className="section-inner reviews-inner">
        <div className="review-visual"><div><ResponsiveImage src="/images/course-only.webp" alt="A teacher guiding a student through a yoga pose" sizes="(max-width: 760px) 100vw, 36vw" /></div><p><strong>4.8 / 5</strong><span>Based on 470 Google reviews</span></p></div>
        <div className="review-content"><h2 id="reviews-title">In their own words.</h2><div className="review-list">{reviews.map((review) => <blockquote key={review.name}><p>“{review.quote}”</p><cite>{review.name}</cite></blockquote>)}</div></div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="section-inner contact-inner">
        <div className="contact-details">
          <h2 id="contact-title">Find your space<br /> in Bingin.</h2>
          <address>
            <div className="contact-block"><h3><ContactIcon name="pin" />Visit</h3><p>Jl. Pantai Bingin 3<br /> Pecatu, Bali</p></div>
            <div className="contact-block"><h3><ContactIcon name="clock" />Open daily</h3><p>7 AM until 11 PM</p></div>
            <div className="contact-block"><h3><ContactIcon name="mail" />Contact</h3><p><a href="mailto:hello@thespacebali.org">hello@thespacebali.org</a><br /> <a href="tel:+6282146185388">+62 821 4618 5388</a></p></div>
          </address>
          <details className="directions"><summary><span className="directions-label"><ContactIcon name="map" />Directions & arrival</span></summary><p>Fly into Ngurah Rai International Airport. Bingin is approximately 45–60 minutes away by taxi. Motorbike parking is available; please avoid bringing a car.</p></details>
          <div className="contact-visual">
            <ResponsiveImage src="/images/img-0182-scaled.webp" alt="Guests relaxing in the tropical garden at The Space Bali" sizes="(max-width: 760px) 0px, 40vw" />
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <a href="#home" className="footer-brand" aria-label="Back to top"><Image src="/brand/logo.png" width="426" height="162" alt="The Space Bali" /></a>
      <nav aria-label="Footer navigation"><a href="#about">About</a><a href="#spaces"><span className="footer-label-full">The spaces</span><span className="footer-label-short">Spaces</span></a><a href="#schedule">Schedule</a><a href="#training">Training</a><a href="#contact">Contact</a></nav>
      <p>© {new Date().getFullYear()} The Space Bali</p>
    </footer>
  );
}

export default function Site() {
  return (
    <div>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main"><Hero /><About /><Spaces /><Schedule /><Training /><Pricing /><Gallery /><Reviews /><Contact /></main>
      <Footer />
    </div>
  );
}
