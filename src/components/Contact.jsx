import React from 'react';

function Contact() {
  return (
    <section className="contact-section py-5 bg-light">
      <div className="container bg-white shadow-sm p-4 p-md-5 rounded">
        
        {/* Titre et Introduction */}
        <div className="text-center mb-5">
          <h1 className=" fw-bold">Contact</h1>
          <p><small>To contact me for an interview or a future collaboration, please fill out the contact form.</small></p>
          <div className="mx-auto bg-primary" style={{ height: '0.2rem', width: '30%' }}></div>
        </div>

        <div className="row g-5">
          {/* Colonne Gauche : Formulaire */}
          <div className="col-lg-6">
             <h2 className="h4 mb-4 border-bottom border-primary border-3 pb-2">Contact form</h2>
             
            <form>
              <div className="mb-3">
                <input type="text" className="form-control" placeholder="Your name" required />
              </div>
              <div className="mb-3">
                <input type="email" className="form-control" placeholder="Your email address" required />
              </div>
              <div className="mb-3">
                <input type="tel" className="form-control" placeholder="Your phone number" />
              </div>
              <div className="mb-3">
                <input type="text" className="form-control" placeholder="Subject" />
              </div>
              <div className="mb-3">
                <textarea className="form-control" rows="5" placeholder="Your message" required></textarea>
              </div>
              <div className="text-center">
                <button type="submit" className="btn btn-primary px-2 py-0">Send</button>
              </div>
            </form>
          </div>

          {/* Colonne Droite : Coordonnées et Map */}
          <div className="col-lg-6">
            <h2 className="h4 mb-4 border-bottom border-primary border-3 pb-2">Mes coordonnées</h2>
            <div className="contact-info mb-4">
              <p className="mb-1 fw-bold">John Doe</p>
              <p className="mb-1"><i className="bi bi-geo-alt me-2"></i>40 rue Laure Diebold</p>
              <p className="mb-1"><i className="bi bi-map me-2"></i>69009 Lyon, France</p>
              <p className="mb-1"><i className="bi bi-phone me-2"></i>10 20 30 40 50</p>
              <p className="mb-1"><i className="bi bi-envelope me-2"></i>john.doe@gmail.com</p>
            </div>

            {/* Google Maps Intégration */}
            <div className="ratio ratio-16x9">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2782.626915601955!2d4.803366615568045!3d45.77866577910609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47f4eb65ed5b1917%3A0x217cd512d4c945f4!2s40%20Rue%20Laure%20Diebold%2C%2069009%20Lyon!5e0!3m2!1sfr!2sfr!4v1640000000000!5m2!1sfr!2sfr" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy"
                title="Localisation John Doe"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;