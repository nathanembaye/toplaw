import React from 'react';
import '../Styles/About.css';

function About() {
  return (
    <section className="aboutContainer" id="about" aria-labelledby="aboutTitle">
      <div className="aboutLayout">
        <div className="aboutContent">
          <p className="aboutEyebrow"><span className="aboutEyebrowRule" aria-hidden="true" /><span className="aboutEyebrowText">EVERY CASE APPROACHED WITH PRECISION AND PURPOSE</span></p>
          <h1 className="aboutTitle" id="aboutTitle">
            <span className="aboutTitleLine"><span className="aboutTitleLineText">TOP Law</span></span>
            <span className="aboutTitleLine"><span className="aboutTitleLineText">Criminal Defence</span></span>
          </h1>
          <p className="aboutSubtitle"><span className="aboutSubtitleText">Tobias Okada-Phillips — Founding Partner &amp; Criminal Defence Lawyer</span></p>
          <div className="aboutBioActions">
            <div className="aboutBlurb">
              <p className="aboutBlurbIntro">Tobias Okada-Phillips has been fighting for his client’s rights as a criminal defence lawyer for over a decade. Mr. Okada-Phillips has practiced all over the province of Ontario. In 2014, he began practicing criminal law in Ottawa, Ontario. In 2019, he returned home to Toronto to practice with a large, well-known criminal defence firm.</p>
              <p className="aboutBlurbContinuation">He has conducted hundreds of bail hearings and hundreds of trials, securing full acquittals before both judges and juries. He has represented clients on virtually every charge under the Criminal Code and Controlled Drugs and Substances Act.</p>
              <p className="aboutBlurbFinal">He understands how judges and juries think. He uses that judgement to get the best possible result for every client.</p>
            </div>
            <div className="aboutActions">
              <a className="aboutPrimaryAction" href="#/contact">
                Request a Consultation
                <svg className="aboutPrimaryActionArrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                  <path d="M4 12 12 4M5 4h7v7" />
                </svg>
              </a>
              <a className="aboutLink" href="#/tobias"><span className="aboutLinkText">Meet Tobias Okada-Phillips</span><span aria-hidden="true">→</span></a>
            </div>
          </div>
        </div>

        <figure className="aboutPortrait">
          <img
            className="personImage"
            src={require('../Assets/tobias.jpeg')}
            alt="Tobias Okada-Phillips, criminal defence lawyer"
            loading="eager"
            fetchPriority="high"
          />
        </figure>
      </div>
      <div className="aboutBaseline" aria-label="Practice information">
      </div>
    </section>
  );
}

export default About;
