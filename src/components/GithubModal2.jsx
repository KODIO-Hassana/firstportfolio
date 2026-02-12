import React, { useEffect, useState } from 'react';

const GitHubModal = ({ isOpen, onClose }) => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (isOpen) {
      // Simulation d'un appel API
      const fetchData = {
        name: "John Doe",
        bio: "As we all know, John Doe's identity is unknown. I just wanted to contribute without being known.",
        repositories: 1,
        followers: 16,
        following: 0,
        avatar: "https://via.placeholder.com/300" // Remplacez par votre image Doraemon
      };
      setProfile(fetchData);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.8)' }} tabIndex="-1">
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content bg-dark text-white border-secondary">
          
          {/* Header */}
          <div className="modal-header border-0">
            <h5 className="modal-title">Mon profil GitHub</h5>
            <button type="button" className="btn-close btn-close-white" onClick={onClose}></button>
          </div>

          {/* Body - C'est ici que la magie du responsive opère */}
          <div className="modal-body">
            <div className="row align-items-center">
              {/* Colonne Image: Pleine largeur sur mobile, 50% sur desktop */}
              <div className="col-12 col-md-5 text-center mb-3 mb-md-0">
                <img 
                  src={profile?.avatar} 
                  alt="Avatar" 
                  className="img-fluid rounded" 
                  style={{ maxWidth: '250px' }}
                />
              </div>

              {/* Colonne Infos */}
              <div className="col-12 col-md-7">
                <ul className="list-group list-group-flush bg-transparent">
                  <li className="list-group-item bg-transparent text-white border-secondary px-0 text-start">
                    <i className="bi bi-person"></i> <a href="#" className="text-primary text-decoration-none">{profile?.name}</a>
                  </li>
                  <li className="list-group-item bg-transparent text-white border-secondary px-0 text-start">
                    <i className="bi bi-geo-alt"></i> 
                  </li>
                  <li className="list-group-item bg-transparent text-white border-secondary px-0 text-start">
                    <small className="text-secondary">{profile?.bio}</small>
                  </li>
                  <li className="list-group-item bg-transparent text-white border-secondary px-0 text-start">
                    <i className="bi bi-box"></i> Repositories : {profile?.repositories}
                  </li>
                  <li className="list-group-item bg-transparent text-white border-secondary px-0 text-start">
                    <i className="bi bi-people"></i> Followers : {profile?.followers}
                  </li>
                  <li className="list-group-item bg-transparent text-white border-secondary px-0 text-start">
                    <i className="bi bi-people"></i> Following : {profile?.following}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="modal-footer border-top border-secondary">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Fermer</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GitHubModal;