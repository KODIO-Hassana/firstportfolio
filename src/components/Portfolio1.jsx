import ServicesImg from '../assets/images/banner.jpg';
import PortfolioFreshFoodImg from '../assets/images/portfolio/fresh-food.jpg';
import PortfolioRestaurantJaponaisImg from '../assets/images/portfolio/restaurant-japonais.jpg';
import PortfolioEspaceBienEtreImg from '../assets/images/portfolio/espace-bien-etre.jpg';
import PortfolioSeoImg from '../assets/images/portfolio/seo.jpg';
import PortfolioCoderImg from '../assets/images/portfolio/coder.jpg';
import PortfolioScreensImg from '../assets/images/portfolio/screens.jpg';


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
                    <h1 className="section-title mt-3">Portfolio</h1>
                    <small>Voici quelques-unes de mes réalisations</small> 

                    <div className="progress mt-3 justify-content-center" style={{height:3}} >
                                 <div className="progress-bar" role="progressbar" style={{width:"40%" }}></div>
                    </div>

                    <div className='container d-flex justify-content-center p-4'>
                            <div className='border m-2'>
                                {/* <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-brush" viewBox="0 0 16 16">
                                    <path d="M15.825.12a.5.5 0 0 1 .132.584c-1.53 3.43-4.743 8.17-7.095 10.64a6.1 6.1 0 0 1-2.373 1.534c-.018.227-.06.538-.16.868-.201.659-.667 1.479-1.708 1.74a8.1 8.1 0 0 1-3.078.132 4 4 0 0 1-.562-.135 1.4 1.4 0 0 1-.466-.247.7.7 0 0 1-.204-.288.62.62 0 0 1 .004-.443c.095-.245.316-.38.461-.452.394-.197.625-.453.867-.826.095-.144.184-.297.287-.472l.117-.198c.151-.255.326-.54.546-.848.528-.739 1.201-.925 1.746-.896q.19.012.348.048c.062-.172.142-.38.238-.608.261-.619.658-1.419 1.187-2.069 2.176-2.67 6.18-6.206 9.117-8.104a.5.5 0 0 1 .596.04M4.705 11.912a1.2 1.2 0 0 0-.419-.1c-.246-.013-.573.05-.879.479-.197.275-.355.532-.5.777l-.105.177c-.106.181-.213.362-.32.528a3.4 3.4 0 0 1-.76.861c.69.112 1.736.111 2.657-.12.559-.139.843-.569.993-1.06a3 3 0 0 0 .126-.75zm1.44.026c.12-.04.277-.1.458-.183a5.1 5.1 0 0 0 1.535-1.1c1.9-1.996 4.412-5.57 6.052-8.631-2.59 1.927-5.566 4.66-7.302 6.792-.442.543-.795 1.243-1.042 1.826-.121.288-.214.54-.275.72v.001l.575.575zm-4.973 3.04.007-.005zm3.582-3.043.002.001h-.002z"/>
                                </svg> */}
                                {/* <FontAwesomeIcon icon={biBiBrush} className="mr-2" />  */}
                                <div className='pt-5' id='portfolio' style={{ backgroundImage: `url(${PortfolioFreshFoodImg})`, height:150}}></div>
                                <h2>Fresh Food</h2>
                                <p>Site de vente de produits frais en ligne</p>
                                <a href='#portfolio'><button className= 'btn btn-primary btn-sm mb-3'>Voir le site</button></a>
                                <div className='border-top bg-light'>Site réalisé avec PHP et MySQL</div>
                            </div>
                            <div className='border m-2'>
                                {/* <FontAwesomeIcon icon={faCode}  className="mr-3 blue" /> */}
                                <div className='pt-5' id='portfolio' style={{ backgroundImage: `url(${PortfolioRestaurantJaponaisImg})`, height:150}}></div>
                                <h2>Restaurant Akira</h2>
                                <p>Site de vente de produits frais en ligne</p>
                                <a href='#portfolio'><button className= 'btn btn-primary btn-sm mb-3'>Voir le site</button></a>
                                <div className='border-top bg-light'>Site réalisé avec WordPress</div>
                            </div>
                            <div className='border m-2'>
                                <div className='pt-5' id='portfolio' style={{ backgroundImage: `url(${PortfolioEspaceBienEtreImg})`, height:150}}></div>
                                <h2>Espace bien-être</h2>
                                <p>Site de vente de produits frais en ligne</p>
                                <a href='#portfolio'><button className= 'btn btn-primary btn-sm mb-3'>Voir le site</button></a>
                                <div className='border-top bg-light'>Site réalisé avec LARAVEL</div>
                            </div>
                        </div>

                        <div className='container d-flex justify-content-center p-4'>
                            <div className='border m-2'>
                                {/* <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-brush" viewBox="0 0 16 16">
                                    <path d="M15.825.12a.5.5 0 0 1 .132.584c-1.53 3.43-4.743 8.17-7.095 10.64a6.1 6.1 0 0 1-2.373 1.534c-.018.227-.06.538-.16.868-.201.659-.667 1.479-1.708 1.74a8.1 8.1 0 0 1-3.078.132 4 4 0 0 1-.562-.135 1.4 1.4 0 0 1-.466-.247.7.7 0 0 1-.204-.288.62.62 0 0 1 .004-.443c.095-.245.316-.38.461-.452.394-.197.625-.453.867-.826.095-.144.184-.297.287-.472l.117-.198c.151-.255.326-.54.546-.848.528-.739 1.201-.925 1.746-.896q.19.012.348.048c.062-.172.142-.38.238-.608.261-.619.658-1.419 1.187-2.069 2.176-2.67 6.18-6.206 9.117-8.104a.5.5 0 0 1 .596.04M4.705 11.912a1.2 1.2 0 0 0-.419-.1c-.246-.013-.573.05-.879.479-.197.275-.355.532-.5.777l-.105.177c-.106.181-.213.362-.32.528a3.4 3.4 0 0 1-.76.861c.69.112 1.736.111 2.657-.12.559-.139.843-.569.993-1.06a3 3 0 0 0 .126-.75zm1.44.026c.12-.04.277-.1.458-.183a5.1 5.1 0 0 0 1.535-1.1c1.9-1.996 4.412-5.57 6.052-8.631-2.59 1.927-5.566 4.66-7.302 6.792-.442.543-.795 1.243-1.042 1.826-.121.288-.214.54-.275.72v.001l.575.575zm-4.973 3.04.007-.005zm3.582-3.043.002.001h-.002z"/>
                                </svg> */}
                                {/* <FontAwesomeIcon icon={biBiBrush} className="mr-2" />  */}
                                <div className='pt-5' id='portfolio' style={{ backgroundImage: `url(${PortfolioSeoImg})`, height:150}}></div>
                                <h2>SEO</h2>
                                <p>Amélioration du référencement d'un site e-commerce</p>
                                <a href='#portfolio'><button className= 'btn btn-primary btn-sm mb-3'>Voir le site</button></a>
                                <div className='border-top bg-light '>Utilisation des outils SEO</div>
                            </div>
                            <div className='border m-2'>
                                {/* <FontAwesomeIcon icon={faCode}  className="mr-3 blue" /> */}
                                <div className='pt-5' id='portfolio' style={{ backgroundImage: `url(${PortfolioCoderImg})`, height:150}}></div>
                                <h2>Création d'une API</h2>
                                <p>Création d'une API RESTFULL publique</p>
                                <a href='#portfolio'><button className= 'btn btn-primary btn-sm mb-3'>Voir le site</button></a>
                                <div className='border-top bg-light'>PHP - SYMFONY</div>
                            </div>
                            <div className='border m-2'>
                                <div className='pt-5' id='portfolio' style={{ backgroundImage: `url(${PortfolioScreensImg})`, height:150}}></div>
                                <h2>Maquette d'un site web</h2>
                                <p>Création du prototype d'un site</p>
                                <a href='#portfolio'><button className= 'btn btn-primary btn-sm mb-3'>Voir le site</button></a>
                                <div className='border-top bg-light'>Réalisé avec FIGMA</div>
                            </div>
                        </div>

                </div>
        </section>
    )
}

export default Services;