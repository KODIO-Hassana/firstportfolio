import React from 'react';
// Import de l'image de bannière depuis vos assets
import ServicesImg from '../assets/images/banner.jpg';
import 'bootstrap-icons/font/bootstrap-icons.css';

function Services ()  {
  const serviceList = [
    {
      title: "UX Design",
      iconClass: "bi bi-brush blue",
      description: "UX Design is a discipline that involves designing products with the user at the center of concerns. The goal is to make the user experience as smooth and enjoyable as possible."
    },
    {
      title: "Développement web",
      iconClass: "bi-code-slash",
      description: "Website development involves creating websites using programming languages (HTML, CSS, JavaScript, PHP, etc.) and frameworks (Bootstrap, React, Angular, etc.)."
    },
    {
      title: "SEO",
      iconClass: "bi-search",
      description: "Search engine optimization (SEO) is a technique that involves optimizing a website to improve its ranking in search engine results (Google, Bing, Yahoo, etc.)."
    }
  ];

  return (
    <main>
      {/* Section Bannière */}
      <div className="w-100 overflow-hidden" style={{ maxHeight: '400px' }}>
        <img 
          src={ServicesImg} 
          alt="Banner" 
          className="w-100 h-10% object-fit-cover"
        />
      </div>

      {/* Section Services */}
      <section className="container py-5 mt-4">
        <div className="text-center mb-5">
          <h1 className="fw-bold text-uppercase display-6">My service offer</h1>
          <p className="lead fs-6">Here are the services I can provide</p>
          <hr className="border-primary border-3 opacity-100 mx-auto" style={{ width: '40%' }} />
        </div>

        <div className="row g-4 justify-content-center">
          {serviceList.map((service, index) => (
            <div className="col-12 col-md-6 col-lg-4" key={index}>
              <div className="card h-100 border-light p-4 shadow-sm custom-service-card">
                <div className="text-center mb-3">
                  <i className={`bi ${service.iconClass} text-primary fs-4`}></i>
                </div>
                <div className="card-body text-center">
                  <h2 className="card-title h4 fw-normal mb-3">{service.title}</h2>
                  <p className="card-text text-secondary px-2">
                    {service.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Styles spécifiques pour le survol */}
      <style>{`
        .custom-service-card {
          transition: transform 0.3s ease, background-color 0.3s ease, box-shadow 0.3s ease;
          cursor: pointer;
        }
        
        .custom-service-card:hover {
          background-color: #efefef !important;
          box-shadow: 0 8px 25px rgba(0,0,0,0.15) !important;
          transform: translateY(-5px);
        }

        /* Pour s'assurer que l'image de bannière garde son aspect ratio */
        .object-fit-cover {
          object-fit: cover;
        }
      `}</style>
    </main>
  );
};

export default Services;