import React from 'react';

// Importation des images depuis le dossier assets
import BannerImg from '../assets/images/banner.jpg'; // Le bandeau bleu
import FreshFoodImg from '../assets/images/portfolio/fresh-food.jpg';
import AkiraImg from '../assets/images/portfolio/restaurant-japonais.jpg';
import BienEtreImg from '../assets/images/portfolio/espace-bien-etre.jpg';
import SeoImg from '../assets/images/portfolio/seo.jpg';
import ApiImg from '../assets/images/portfolio/coder.jpg';
import FigmaImg from '../assets/images/portfolio/screens.jpg';

import './style.css'

function Portfolio () {
  const projects = [
    {
      title: "Fresh Food",
      description: "Site de vente de produits frais en ligne",
      tech: "Site réalisé avec PHP et MySQL",
      image: FreshFoodImg,
    },
    {
      title: "Restaurant Akira",
      description: "Site de vente de produits frais en ligne",
      tech: "Site réalisé avec WordPress",
      image: AkiraImg,
    },
    {
      title: "Espace bien-être",
      description: "Site de vente de produits frais en ligne",
      tech: "Site réalisé avec LARAVEL",
      image: BienEtreImg,
    },
    {
      title: "SEO",
      description: "Amélioration du référencement d'un site e-commerce",
      tech: "Utilisation des outils SEO",
      image: SeoImg,
    },
    {
      title: "Création d'une API",
      description: "Création d'une API RESTFULL publique",
      tech: "PHP - SYMFONY",
      image: ApiImg,
    },
    {
      title: "Maquette d'un site web",
      description: "Création du prototype d'un site",
      tech: "Réalisé avec FIGMA",
      image: FigmaImg,
    }
  ];

  return (
    <section className="portfolio-section pb-5 bg-white">
      {/* Banner Image */}
      <div className="container-fluid p-0 mb-5">
        <img 
          src={BannerImg} 
          alt="Banner" 
          className="w-100" 
          style={{ height: '10%', objectFit: 'cover' }} 
        />
      </div>

      <div className="container text-center">
        {/* Titre de la section */}
        <div className="mb-5">
          <h1 className="fw-bold mb-3 display-4">Portfolio</h1>
          <p className="lead">Voici quelques-unes de mes réalisations.</p>
          <div className="mx-auto bg-primary" style={{ height: '0.2rem', width: '40%' }}></div>
        </div>

        {/* Grille des projets */}
        <div className="row g-4">
          {projects.map((project, index) => (
            <div className="col-12 col-md-6 col-lg-4" key={index}>
              <div className="card h-100 shadow-sm border-light portfolio-card">
                <img 
                  src={project.image} 
                  className="card-img-top" 
                  alt={project.title}
                  style={{ height: '60%', objectFit: 'cover' }}
                />
                <div className="card-body px-4 py-1 ">
                  <h3 className="card-title h4 fw-bold">{project.title}</h3>
                  <p className="card-text mb-4 ">{project.description}</p>
                  <button className="btn btn-primary btn-custom-hover px-2 py-1">Voir le site</button>
                </div>
                <div className="card-footer bg-light border-top py-1 text-muted">
                  {project.tech}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;