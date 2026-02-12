import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-5">
      <div className="container">
        <div className="row gy-4">
          
          {/* Colonne 1 : Coordonnées */}
          <div className="col-12 col-md-6 col-lg-3">
            <h5 className="fw-bold mb-3">John Doe</h5>
            <address className="small text-secondary mb-3">
              40 rue Laure Diebold<br />
              69009 Lyon, France<br />
              10 20 30 40 50<br />
              <a href="mailto:john.doe@gmail.com" className="text-secondary text-decoration-none">john.doe@gmail.com</a>
            </address>
            <div className="d-flex gap-3 fs-4">
              <a href="#" className="text-secondary"><i className="bi bi-github"></i></a>
              <a href="#" className="text-secondary"><i className="bi bi-twitter"></i></a>
              <a href="#" className="text-secondary"><i className="bi bi-linkedin"></i></a>
            </div>
          </div>

          {/* Colonne 2 : Liens utiles */}
          <div className="col-12 col-md-6 col-lg-3">
            <h5 className="fw-bold mb-3 border-bottom border-primary pb-2 d-inline-block">Liens utiles</h5>
            <ul className="list-unstyled small">
              <li className="mb-2"><a href="#" className="text-secondary text-decoration-none">Accueil</a></li>
              <li className="mb-2"><a href="#" className="text-secondary text-decoration-none">Services</a></li>
              <li className="mb-2"><a href="#" className="text-secondary text-decoration-none">Portfolio</a></li>
              <li className="mb-2"><a href="#" className="text-secondary text-decoration-none">Me contacter</a></li>
              <li><a href="#" className="text-secondary text-decoration-none">Mentions légales</a></li>
            </ul>
          </div>

          {/* Colonne 3 : Dernières réalisations */}
          <div className="col-12 col-md-6 col-lg-3">
            <h5 className="fw-bold mb-3 border-bottom border-primary pb-2 d-inline-block">Mes dernières réalisations</h5>
            <ul className="list-unstyled small text-secondary">
              <li className="mb-2">Fresh Food</li>
              <li className="mb-2">Restaurant Akira</li>
              <li className="mb-2">Espace bien-être</li>
              <li className="mb-2">SEO</li>
              <li className="mb-2">Création d'une API</li>
              <li>Maquette d'un site</li>
            </ul>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;