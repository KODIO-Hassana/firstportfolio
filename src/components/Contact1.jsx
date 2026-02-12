import 'bootstrap-icons/font/bootstrap-icons.css';

import 'bootstrap-icons/font/bootstrap-icons.css';

// import Button from 'react-bootstrap/Button';
// import Form from 'react-bootstrap/Form';
// import {HR} from "flowbite-react"
import './style.css'

function Contact (){

    return (

        <section className=" "> 


                <div>

                    <div className='text-center'>
                            <h1 className="section-title mt-3 ">Contact</h1>
                            <small>Pour me contacter en vue d'un entretien ou d'une future collaboration, merci de remplir le formulaire de contact</small> 
                    </div>
                    <div className="progress mt-3 justify-content-center" style={{height:3}} >
                                 <div className="progress-bar" role="progressbar" style={{width:"40%" }}></div>
                    </div>
                </div>

                    <div className='container border d-flex col-sm-2 col-sm-push-3 monBlock mt-4 mb-4'>
                            <div className=' m-2'>
                                {/* <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-brush" viewBox="0 0 16 16">
                                    <path d="M15.825.12a.5.5 0 0 1 .132.584c-1.53 3.43-4.743 8.17-7.095 10.64a6.1 6.1 0 0 1-2.373 1.534c-.018.227-.06.538-.16.868-.201.659-.667 1.479-1.708 1.74a8.1 8.1 0 0 1-3.078.132 4 4 0 0 1-.562-.135 1.4 1.4 0 0 1-.466-.247.7.7 0 0 1-.204-.288.62.62 0 0 1 .004-.443c.095-.245.316-.38.461-.452.394-.197.625-.453.867-.826.095-.144.184-.297.287-.472l.117-.198c.151-.255.326-.54.546-.848.528-.739 1.201-.925 1.746-.896q.19.012.348.048c.062-.172.142-.38.238-.608.261-.619.658-1.419 1.187-2.069 2.176-2.67 6.18-6.206 9.117-8.104a.5.5 0 0 1 .596.04M4.705 11.912a1.2 1.2 0 0 0-.419-.1c-.246-.013-.573.05-.879.479-.197.275-.355.532-.5.777l-.105.177c-.106.181-.213.362-.32.528a3.4 3.4 0 0 1-.76.861c.69.112 1.736.111 2.657-.12.559-.139.843-.569.993-1.06a3 3 0 0 0 .126-.75zm1.44.026c.12-.04.277-.1.458-.183a5.1 5.1 0 0 0 1.535-1.1c1.9-1.996 4.412-5.57 6.052-8.631-2.59 1.927-5.566 4.66-7.302 6.792-.442.543-.795 1.243-1.042 1.826-.121.288-.214.54-.275.72v.001l.575.575zm-4.973 3.04.007-.005zm3.582-3.043.002.001h-.002z"/>
                                </svg> */}
                                {/* <FontAwesomeIcon icon={biBiBrush} className="mr-2" />  */}
                                
                                <h2>Formulaire de contact</h2>
                                <div className="progress mt-3 justify-content-center" style={{height:2}} >
                                     <div className="progress-bar" role="progressbar" style={{width:"100%" }}></div>
                                 </div>

                                <input type="last name" placeholder='Votre nom' className='form-control mt-4'/>
                                <input type="email" placeholder='Votre adresse mail' className='form-control mt-1'/>
                                <input type="phone" placeholder='Votre numéro de téléphone' className='form-control mt-1'/>
                                <input type="Subject" placeholder='Sujet' className='form-control mt-1'/>
                                <textarea type="last name" placeholder='Votre message' className='form-control mt-1' rows={10}/>
                               
                                <a href='#contact'><button className= 'btn btn-primary btn-sm mb-3 mt-3'>Envoyer</button></a>
                                
                            </div>
                            <div className=' m-2'>
                                {/* <FontAwesomeIcon icon={faCode}  className="mr-3 blue" /> */}
                                
                                <h2>Mes coordonnées</h2>
                                <div className="progress mt-3 justify-content-center" style={{height:2}} >
                                     <div className="progress-bar" role="progressbar" style={{width:"100%" }}></div>
                                 </div>
                                <div className='d-flex-column'>
                                <div className='mt-4 text-sm-left'>John Doe</div>
                                <div className="bi bi-map"><span className='p-1'>40 rue Laure Diebold</span></div>
                                <div className="bi bi-geo-alt"><span className='p-1'>69009 Lyon, France</span></div>
                                <div className="bi bi-tablet"><span className='p-1'>1020304050</span></div>
                                <div className="bi bi-envelope-at"><span className='p-1'>john.doe@gmail.com</span></div>
                                
                                <iframe title='Titre' src="https://www.google.com/maps/place/40+Rue+Laure+Diebold,+69009+Lyon/@45.7786615,4.7886792,2117m/data=!3m2!1e3!4b1!4m6!3m5!1s0x47f4eb65edac5b3f:0xe01c47049cb2e2b9!8m2!3d45.778662!4d4.7989789!16s%2Fg%2F11c24790th?entry=ttu&g_ep=EgoyMDI2MDIwMS4wIKXMDSoKLDEwMDc5MjA2N0gBUAM%3D" 
                                frameborder={0}></iframe>
                                
                            </div>
                                
                            
                            
                        </div>

                

                </div>
        </section>
    )
}

export default Contact;