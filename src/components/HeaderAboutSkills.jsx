import React from 'react';
// Importez vos images ici
import heroBg from '../assets/images/hero-bg.jpg'; 
import profileImg from '../assets/images/john-doe-about.jpg';
import ViewMyWorkBtn from './ViewMyWorkBtn';

function HeaderAboutSkills () {
  const skills = [
    { name: 'HTML5', value: 90, color: '#dc3545' }, // Rouge
    { name: 'CSS3', value: 80, color: '#0dcaf0' },  // Bleu clair
    { name: 'JAVASCRIPT', value: 70, color: '#ffc107' }, // Jaune
    { name: 'PHP', value: 60, color: '#198754' },    // Vert
    { name: 'REACT', value: 50, color: '#0d6efd' },  // Bleu
  ];

  return (
    <main style={{ backgroundColor: '#f8f9fa' }}>
      {/* SECTION HERO */}
      <section 
        className="d-flex align-items-center justify-content-center text-white text-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${heroBg})`,
          height: '100vh',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="container">
          <h1 className="display-2 fw-bold">Bonjour, je suis John Doe</h1>
          <h2 className="display-5 mb-4">Développeur web full stack</h2>
          {/* <button className="btn btn-danger btn-lg px-4 py-2"><ViewMyWorkBtn/></button> */}
          <ViewMyWorkBtn/>
        </div>
      </section>

      {/* SECTION CONTENU (A propos & Compétences) */}
      <div className="container my-5 py-5">
        <div className="row g-5 shadow bg-white rounded p-4 p-md-5">
          
          {/* A propos */}
          <div className="col-lg-6">
            <h3 className="fw-bold border-bottom border-primary border-3 pb-2 mb-4" style={{ width: '100%' }}>
              A propos
            </h3>
            <img 
              src={profileImg} 
              alt="John Doe travaillant" 
              className="img-fluid rounded mb-4"
            />
            <div className="text-secondary">
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio, necessitatibus consectetur tempore perferendis nostrum, ex delectus reiciendis impedit aut iure enim placeat? Natus, neque at?</p>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio, necessitatibus consectetur tempore perferendis nostrum, ex delectus reiciendis impedit aut iure enim placeat?</p>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio, necessitatibus consectetur tempore perferendis nostrum.</p>
            </div>
          </div>

          {/* Compétences */}
          <div className="col-lg-6">
            <h3 className="fw-bold border-bottom border-primary border-3 pb-2 mb-4" style={{ width: '100%' }}>
              Mes compétences
            </h3>
            {skills.map((skill, index) => (
              <div key={index} className="mb-4">
                <p className="mb-1 fw-semibold text-uppercase" style={{ fontSize: '0.9rem' }}>
                  {skill.name} {skill.value}%
                </p>
                <div className="progress rounded-0" style={{ height: '12px' }}>
                  <div 
                    className="progress-bar" 
                    role="progressbar" 
                    style={{ width: `${skill.value}%`, backgroundColor: skill.color }} 
                    aria-valuenow={skill.value} 
                    aria-valuemin="0" 
                    aria-valuemax="100"
                  ></div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </main>
  );
};

export default HeaderAboutSkills;