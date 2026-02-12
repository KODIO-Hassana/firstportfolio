import ServicesImg from '../assets/images/banner.jpg';

// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'; 
// import { faCode } from '@fortawesome/free-solid-svg-icons';

// import Button from "react-bootstrap/Button";

// import Modal from "react-bootstrap/Modal";

import 'bootstrap-icons/font/bootstrap-icons.css';
// import {HR} from "flowbite-react"
import './style.css'

// import Breadcrumbs from './Breadcrumbs'; 

function Services (){

        //   const breadcrumbsPaths = 
        //   [ 
		// 	{ title: 'Home', to: '/' }, 
		// 	{ title: 'Services', to: '/services' } 
		// ]; 

    return (

        <section className=" text-center"> 


                <div>
                    <div className='pt-5' id='sercices' style={{ backgroundImage: `url(${ServicesImg})`, height:150}}></div>
                    <h1 className="section-title mt-3">Mon offre de services</h1>
                    <small>Voici les prestations sur lesquelles je peux intervenir</small> 

                    <div className="progress mt-3 justify-content-center" style={{height:3}} >
                                 <div className="progress-bar" role="progressbar" style={{width:"40%" }}></div>
                            </div>

                    <div className='container d-flex justify-content-center p-4'>
                            <div className='border m-2'>
                                {/* <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-brush" viewBox="0 0 16 16">
                                    <path d="M15.825.12a.5.5 0 0 1 .132.584c-1.53 3.43-4.743 8.17-7.095 10.64a6.1 6.1 0 0 1-2.373 1.534c-.018.227-.06.538-.16.868-.201.659-.667 1.479-1.708 1.74a8.1 8.1 0 0 1-3.078.132 4 4 0 0 1-.562-.135 1.4 1.4 0 0 1-.466-.247.7.7 0 0 1-.204-.288.62.62 0 0 1 .004-.443c.095-.245.316-.38.461-.452.394-.197.625-.453.867-.826.095-.144.184-.297.287-.472l.117-.198c.151-.255.326-.54.546-.848.528-.739 1.201-.925 1.746-.896q.19.012.348.048c.062-.172.142-.38.238-.608.261-.619.658-1.419 1.187-2.069 2.176-2.67 6.18-6.206 9.117-8.104a.5.5 0 0 1 .596.04M4.705 11.912a1.2 1.2 0 0 0-.419-.1c-.246-.013-.573.05-.879.479-.197.275-.355.532-.5.777l-.105.177c-.106.181-.213.362-.32.528a3.4 3.4 0 0 1-.76.861c.69.112 1.736.111 2.657-.12.559-.139.843-.569.993-1.06a3 3 0 0 0 .126-.75zm1.44.026c.12-.04.277-.1.458-.183a5.1 5.1 0 0 0 1.535-1.1c1.9-1.996 4.412-5.57 6.052-8.631-2.59 1.927-5.566 4.66-7.302 6.792-.442.543-.795 1.243-1.042 1.826-.121.288-.214.54-.275.72v.001l.575.575zm-4.973 3.04.007-.005zm3.582-3.043.002.001h-.002z"/>
                                </svg> */}
                                {/* <FontAwesomeIcon icon={biBiBrush} className="mr-2" />  */}
                                <i className="bi bi-brush blue" ></i>
                                <h2>UX Design</h2>
                                <p>L'UX Design est une discipline qui consiste à concevoir des produits 
                                (sites web, applications mobiles, logiciels, objets connectés, etc.) 
                                en plaçant l'utilisateur au centre des préoccupations. L'obiectif est de 
                                rendre l'expérience utilisateur la plus fluide et agréable possible.
                                </p>
                            </div>
                            <div className='border m-2'>
                                {/* <FontAwesomeIcon icon={faCode}  className="mr-3 blue" /> */}
                                <i className="bi bi-code-slash blue"></i>
                                <h2>Développement web</h2>
                                <p>Le développement de sites web consiste à créer des sites internet en 
                                utilisant des langages de programmation (HTML, CSS, JavaScript, PHP, etc.) 
                                    et des frameworks (Bootstrap, React, Angular, etc.).
                                </p>
                            </div>
                            <div className='border m-2'>
                                <i class="bi bi-search blue"></i>
                                <h2>Référencement</h2>
                                <p>
                                    Le référencement naturel (SEO) est une technique qui consiste à optimiser
                                    un site web pour le faire remonter dans les résultats des moteurs de recherche 
                                    (Google, Bing, Yahoo, etc.). L'objectif est d'attirer un maximum de visiteurs 
                                    qualifiés sur le site.
                                </p>
                            </div>
                        </div>
                </div>
        </section>
    )
}

export default Services;