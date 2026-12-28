import { Link } from "react-router-dom";
import TechGrid from "../components/tech/TechGrid";
import CTASection from "./CTASection";

export default function About() {
  return (
    <>
      <section className="page-hero section-wrap">
        <p className="eyebrow reveal">A LITTLE ABOUT US</p>
        <h1 className="reveal">Good technology<br />should feel <span className="text-gradient">human.</span></h1>
        <p className="page-intro reveal">We’re RemotegharTech: a creative technology team helping businesses turn possibilities into practical, people-first digital experiences.</p>
      </section>
      <section className="about-story section-wrap">
        <div className="story-art reveal"><div className="story-card"><span>IDEA</span><b>✳</b><span>INTO IMPACT</span></div><div className="story-stamp">CURIOUS<br />BY NATURE</div></div>
        <div className="story-copy reveal"><p className="eyebrow">WHY WE’RE HERE</p><h2>Make digital feel less daunting—and a lot more useful.</h2><p>There’s a lot of noise in the digital world. We believe great work starts by listening, asking the right questions and understanding what success actually looks like for you.</p><p>Then we combine thoughtful design with reliable technology to make something clear, useful and ready for what comes next.</p><Link className="text-link" to="/contact">Tell us what you’re building <span>→</span></Link></div>
      </section>
      <section className="values-section"><div className="section-wrap"><div className="section-heading reveal"><div><p className="eyebrow">WHAT WE BELIEVE</p><h2>Principles that make<br />the work better.</h2></div></div><div className="values-grid">
        <article className="value-card reveal"><span>01 / PEOPLE FIRST</span><h3>Listen before we build.</h3><p>The best solution starts with understanding the people it’s for.</p></article>
        <article className="value-card reveal"><span>02 / KEEP IT CLEAR</span><h3>Simple is a superpower.</h3><p>Clear thinking and honest communication make better partnerships.</p></article>
        <article className="value-card reveal"><span>03 / MAKE IT MATTER</span><h3>Useful beats flashy.</h3><p>Good design looks considered and makes things work better.</p></article>
      </div></div></section>

      <TechGrid />
      {/* <section className="cta-band section-wrap reveal"><div><p className="eyebrow">A GOOD PLACE TO START</p><h2>Let’s get to know your idea.</h2><p>We’d love to hear what you have in mind.</p></div><Link className="button button-dark" to="/contact">Meet your digital partner <span>↗</span></Link></section> */}
      <CTASection />
    </>
  );
}
