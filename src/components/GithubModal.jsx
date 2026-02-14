import React from 'react';
// import './style.css'

const GithubModal = ({ isOpen, onClose, userData }) => {
  if (!isOpen || !userData) return null;

  return (
    <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.7)' }} tabIndex="-1">
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content bg-dark text-white border-secondary">
          <div className="modal-header border-secondary pb-1 pt-1 p-2">
            <h5 className="modal-title small">My GitHub profile</h5>
            <button type="button" className="btn-close btn-close-white small" onClick={onClose}></button>
          </div>
          <div className="modal-body">
            <div className="row align-items-center">
              <div className="col-12 col-lg-6 text-center mb-1 mb-md-0">
                <img src={userData.avatar_url} alt="Avatar"className="img-fluid"/>
              </div>
              <div className="col-12 col-lg-6">
                <ul className="list-unstyled">
                  <li className="text-start small"><i className="bi bi-person me-2 "></i>
                    <a href={userData.html_url} target="_blank" rel="noreferrer" className="text-decoration text-primary">
                      {userData.name || userData.login}
                    </a>
                  </li>
                  <hr className="border-secondary mt-1 mb-1"/>
                  <li className=" small text-start "><i className="bi bi-geo-alt me-2"></i>{userData.no}</li>
                  <hr className="border-secondary mt-1 mb-1"/>
                  <li className=" small text-start small"><i className="bi bi-card-text me-2"></i>{userData.bio || "Aucune biographie disponible."}</li>
                  <hr className="border-secondary mt-1 mb-1"/>
                  <li className='text-start small'><i className="bi bi-box me-2"></i> Repositories : {userData.public_repos}</li>
                  <hr className="border-secondary mt-1 mb-1"/>
                  <li className='text-start small'><i className="bi bi-people text-start me-2"></i> Followers : {userData.followers}</li>
                  <hr className="border-secondary mt-1 mb-1"/>
                  <li className='text-start small'><i className='bi bi-people text-start me-2'></i> Following : {userData.following}</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="modal-footer border-secondary p-1">
            <button type="button" className="btn btn-secondary pt-0 pb-0 p-1" onClick={onClose}>Fermer</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GithubModal;