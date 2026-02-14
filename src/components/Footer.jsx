import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-5">
      <div className="container">
        <div className="row gy-4">
          
          {/* Colonne 1 : Coordonnées */}
          <div className="col-12 col-md-6 col-lg-3">
            <h5 className="fw-bold mb-3">John Doe</h5>
            <address className="small text-light mb-3">
              40 rue Laure Diebold<br />
              69009 Lyon, France<br />
              10 20 30 40 50<br />
              <a href="mailto:john.doe@gmail.com" className="text-light text-decoration-none">john.doe@gmail.com</a>
            </address>
            <div className="d-flex gap-3 fs-4">
              <a href="https://api.github.com/users/github-john-doe" target="_blank" rel='noreferrer' className="text-light"><i className="bi bi-github"></i></a>
              <a href="@johndoefromX" target="_blank" rel='noreferrer' className="text-light"><i className="bi bi-twitter"></i></a>
              <a href="linkedin.com/in/johndoe" target="_blank" rel='noreferrer' className="text-light"><i className="bi bi-linkedin"></i></a>
            </div>
          </div>

          {/* Colonne 2 : Liens utiles */}
          <div className="col-12 col-md-6 col-lg-3">
            <h5 className="fw-bold mb-3 pb-2 d-inline-block">Useful links</h5>
            <ul className="list-unstyled small">
              <li className="mb-2"><a href="/" className="text-light text-decoration-none">Home</a></li>
              <li className="mb-2"><a href="/services" className="text-light text-decoration-none">Services</a></li>
              <li className="mb-2"><a href="/portfolio" className="text-light text-decoration-none">Portfolio</a></li>
              <li className="mb-2"><a href="/contact" className="text-light text-decoration-none">Contact me</a></li>
              <li><a href="/notices" className="text-light text-decoration-none">Legal notices</a></li>
            </ul>
          </div>

          {/* Colonne 3 : Dernières réalisations */}
          <div className="col-12 col-md-6 col-lg-3">
            <h5 className="fw-bold mb-3 pb-2 d-inline-block">My lastest achievements</h5>
            <ul className="list-unstyled small">
              <li className="mb-2"><a href="/portfolio" className="text-light text-decoration-none">Fresh Food</a></li>
              <li className="mb-2"><a href="/portfolio" className="text-light text-decoration-none">Akira restaurant</a></li>
              <li className="mb-2"><a href="/portfolio" className="text-light text-decoration-none">Wellness area</a></li>
              <li className="mb-2"><a href="/portfolio" className="text-light text-decoration-none">SEO</a></li>
              <li className="mb-2"><a href="/portfolio" className="text-light text-decoration-none">Creating an API</a></li>
              <li><a href="/portfolio" className="text-light text-decoration-none">Site mockup</a></li>
            </ul>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;