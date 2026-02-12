import React from 'react';
import {CDBBox, CDBBtn, CDBIcon } from 'cdbreact';

// function Footer () {
//     return (
//         <footer>
//             <div>
//                 <h5>John Doe</h5>
//                 <span>
//                    40 rue Laure Diebold <br />
//                    69009 Lyon, France <br />
//                    10 20 30 40 50 <br />
//                    john.doe@gmail.com
//                 </span>
//             </div>
//             <div>
//                 <h5>Liens utiles</h5>
//                 <span>
                    
//                 </span>
//             </div>
//         </footer>
//     )
// }

// export default Footer;



function Footer () {
  return (
    <div className="bg-dark text-light">
      <CDBBox display="flex" flex="column" className=" py-6 justify-items-start container col-md-6 mt-0 mt-md-0" style={{ width: '90%' }}>
        <CDBBox display="flex" className="flex-wrap">
          <CDBBox style={{ width: '30%' }}>
          
              <div className=" text-start ">
                <h5>John Doe</h5>
                 <span>
                   40 rue Laure Diebold <br />
                    69009 Lyon, France <br />
                    10 20 30 40 50 <br />
                    john.doe@gmail.com
                 </span>
              </div>
            

            <CDBBox display="flex" className="mt-4">
              <CDBBtn>
                <CDBIcon fab icon="fab fa-github" />
              </CDBBtn>
              <CDBBtn>
                <CDBIcon fab icon="twitter" />
              </CDBBtn>
              <CDBBtn>
                <CDBIcon fab icon="fab fa-linkedin" />
              </CDBBtn>
            </CDBBox>
          </CDBBox>
          <CDBBox className="text-start" style={{ width: '30%' }}>
            <p className="h5 mb-2" style={{ fontWeight: '600' }}>Liens utiles</p>
            <CDBBox  style={{ cursor: 'pointer', padding: '0' }}>
              <aLink href="/">Accueil</aLink><br />
              <aLink href="/">Services</aLink><br />
              <aLink href="/">Portfolio</aLink><br />
              <aLink href="/">Me contacter</aLink><br />
              <aLink href="/">Mentions légales</aLink>
            </CDBBox>
          </CDBBox>
          <CDBBox className="text-start" style={{ width: '30%' }}>
            <p className="h5 mb-2" style={{ fontWeight: '600' }}>Mes dernières réalisations</p>
            <CDBBox flex="column" style={{ cursor: 'pointer', padding: '0' }}>
              <aLink href="/">Fresh Food</aLink><br />
              <aLink href="/">Restaurant Akira</aLink><br />
              <aLink href="/">Espace bien être</aLink><br />
              <aLink href="/">SEO</aLink><br />
              <aLink href="/">Création d'une API</aLink><br />
              <aLink href="/">Maquette d'une site</aLink>
            </CDBBox>
          </CDBBox>
          {/* <CDBBox>
            <p className="h5 mb-4" style={{ fontWeight: '600' }}>
              Products
            </p>
            <CDBBox flex="column" style={{ cursor: 'pointer', padding: '0' }}>
              <aLink href="/">Windframe</aLink>
              <aLink href="/">Loop</aLink>
              <aLink href="/">Contrast</aLink>
            </CDBBox>
          </CDBBox> */}
        </CDBBox>
        {/* <small className="text-center mt-5">&copy; Devwares, 2020. All rights reserved.</small> */}
      </CDBBox>
    </div>
  );
};

export default Footer;