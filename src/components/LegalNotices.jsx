import React from 'react';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './style.css';

function LegalNotices() {
       
        //  const styleArrow ={
        //   width:'0.8',
        //   height:'0.8',
        //  }
  return (
    <div className="container my-5">
      {/* Titre principal */}
      <div className="text-center mb-5">
        <h1 className="fw-bold fs-3">Legal notices</h1>
        <div 
          style={{ width: '300px', height: '4px', backgroundColor: '#0d6efd', margin: '10px auto' }}
        ></div>
      </div>

      {/* Accordéon Bootstrap */}
      <div className="accordion shadow-sm" id="accordionMentions">
        
        {/* Section 1: Editeur du site */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingOne">
            <button className="accordion-button p-2" style={{fontSize:"40%"}} type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
              Site editor
            </button>
          </h2>
          <div id="collapseOne" className="accordion-collapse collapse show" aria-labelledby="headingOne" data-bs-parent="#accordionMentions">
            <div className="accordion-body">
              <h3 className="h4 small">John Doe</h3>
              <address className="mb-0">
                <p className="mb-1 small"><i className="bi bi-map"></i> 40 rue Laure Diebold</p>
                <p className="mb-1 small"><i className="bi bi-geo-alt"></i> 69009 Lyon, France</p>
                <p className="mb-1 small"><i className="bi bi-phone"></i> <a href="tel:1020304050" className="text-decoration-none text-dark">10 20 30 40 50</a></p>
                <p className="mb-0 small"><i className="bi bi-envelope-at"></i> <a href="mailto:john.doe@gmail.com" className="text-decoration-none text-dark">john.doe@gmail.com</a></p>
              </address>
            </div>
          </div>
        </div>

        {/* Section 2: Hébergeur */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingTwo">
            <button className="accordion-button collapsed p-2" style={{fontSize:"40%"}} type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
              Host
            </button>
          </h2>
          <div id="collapseTwo" className="accordion-collapse collapse" aria-labelledby="headingTwo" data-bs-parent="#accordionMentions">
            <div className="accordion-body">
              <h3 className="h4 small">alwaysdata</h3>
              <p className="mb-1 small">91 Rue du Faubourg Saint-Honoré, 75008 Paris</p>
              <p className="mb-0 small">
                <i className="bi bi-globe small"></i> <a href="https://www.alwaysdata.com" target="_blank" rel="noopener noreferrer" className="text-primary text-decoration-none">www.alwaysdata.com</a>
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: Crédits */}
        <div className="accordion-item">
          <h2 className="accordion-header" id="headingThree">
            <button className="accordion-button collapsed p-2" style={{fontSize:"40%"}} type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
              Credits
            </button>
          </h2>
          <div id="collapseThree" className="accordion-collapse collapse" aria-labelledby="headingThree" data-bs-parent="#accordionMentions">
            <div className="accordion-body">
              <h3 className="h4 small">Credits</h3>
              <p className=' small'>This website was created by John Doe, student at <a  href="https://www.centre-europeen-formation.fr/landing/multi-marque/?code=4464&utm_campaign=TOTAL-REF_PAYANT-Marque_CEF&utm_source=bing&utm_medium=cpc&msclkid=02e2f8a0260e1f659abb9129f83ef869"
               target="_blank" rel={"noreferrer"} className="text-primary text-decoration">Européan training Center</a>.</p>
              <p className="fst-italic  small">The images used on this site are royalty-free and were obtained from the website
                 <a href="https://pixabay.com" target="_blank" rel={"noreferrer"} className="text-primary text-decoration"> Pixabay</a></p>
              <p className="mb-0 small">The favicon for this site was provided by <a href="https://www.flaticon.com/de/kostenlose-icons/john-doe"
               target="_blank" rel={"noreferrer"} className="text-primary text-decoration">John doe Icons erstellt von Freepik - Flaticon</a></p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LegalNotices;