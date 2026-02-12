// import React from 'react';
import React, { useState, useEffect } from 'react'
import GithubModal from './GithubModal';

function ViewMyWorkBtn() {

          const [showModal, setShowModal] = useState(false);
  const [user, setUser] = useState(null);

  // Exemple d'utilisation de useEffect pour fetcher les données au montage
  useEffect(() => {
    fetch('https://api.github.com/users/github-john-doe')
      .then(res => res.json())
      .then(data => setUser(data))
      .catch(err => console.error("Erreur:", err));
  }, []);

    return (
        <div>
          
       
            <button className= 'btn btn-danger btn-sm' onClick={() => setShowModal(true)}>En savoir plus</button>
       

        {user && (
        <GithubModal 
          isOpen={showModal} 
          onClose={() => setShowModal(false)} 
          userData={user} 
        />
      )}
      
      </div>

    )
}



export default ViewMyWorkBtn;