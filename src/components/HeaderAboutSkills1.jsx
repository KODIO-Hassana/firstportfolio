import React from 'react';
import ViewMyWorkBtn from './ViewMyWorkBtn';
import HeaderImg from '../assets/images/hero-bg.jpg';
import AboutImg from '../assets/images/john-doe-about.jpg';

function HeaderAboutSkills() {
    return (
        <div>
            <div className='pt-5 ' id='header' style={{ backgroundImage: `url(${HeaderImg})`}}>
                <div className=' py-md-5 col-md-12 text-light align-items-center'>
                    {/* <div className='row' style={{backgroundImage: 'url(${HeaderImg})'}}> */}
                        {/* backgroundImage: url() */}
                        {/* <img src={HeaderImg} alt="Entête img"/> */}

                        {/* <div className='col-md-6 d-flex flex-column justify-content-center
                        mt-5 mt-md-0 text-center text-primary mb-5'> */}
                            <h1>Bonjour, je suis John Doe</h1>
                            <h2>Développeur web full stack</h2>
                            {/* <img src={HeaderImg} alt="Entête img"/> */}
                            <ViewMyWorkBtn/>
                        {/* </div> */}
                    {/* </div> */}
                </div>
            </div>
               <div className='bg-white text-dark py-5 px-5' id='about'>
        {/* <div className="container"> */}
            {/* <div className='flex-column-reverse flex-md-row row'> */}
                <div className='container col-md-6 mt-0 mt-md-0 flex-column justify-content-center' >

                    <h2 className=" text-start mb-3">À propos</h2>

                             <div className="progress mb-4" style={{height:2}} >
                                 <div className="progress-bar" role="progressbar" style={{width:"100%" }}></div>
                            </div>

                    <img className='img-fluid w-100 shadow' src={AboutImg} alt="À propos"/>
                    
                    <p className="text-start mt-3">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem, 
                        laboriosam? Exercitationem ea iure nihil, officiis est adipisci, 
                        commodi laborum praesentium ab dignissimos deserunt! Quasi, eaque.
                    </p>
                    <p className="text-start">
                        Lorem ipsum dolor sit amet consectetur, adipisicing elit. 
                        Perspiciatis aspernatur praesentium dicta consequatur deleniti natus quisquam, 
                        dolore necessitatibus unde totam! Architecto tenetur ipsum saepe nulla temporibus
                         tempora quia! Dolorum, quaerat.
                    </p>
                </div>
                <div className="container" id='skills'>
                    
                         <h2 className="mb-3" >Mes compétences</h2>

                            <div className="progress" style={{height:2}} >
                                 <div className="progress-bar" role="progressbar" style={{width:"100%" }}></div>
                            </div>
                        
                            <h4 className=" mt-4 text-start">HTML5 90%</h4>
                            <div className="progress" style={{height:10}} >
                                 <div className="progress-bar bg-danger" role="progressbar" style={{width:"90%" }}  aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                            </div>

                            <h4 className=" mt-4 text-start">CSS3 80%</h4>
                            <div className="progress"style={{height:10}}>
                                  <div className="progress-bar bg-info" role="progressbar" style={{width:"80%" }} aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                            </div>

                            <h4 className=" mt-4 text-start">JAVASCRIPT 70%</h4>
                            <div className="progress" style={{height:10}}>
                                 <div className="progress-bar bg-warning" role="progressbar" style={{width:"70%" }} aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                            </div>

                            <h4 className="mt-4  text-start">PHP 60%</h4>
                            <div className="progress" style={{height:10}}>
                                 <div className="progress-bar bg-success" role="progressbar" style={{width:"60%" }} aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                            </div>

                            <h4 className=" mt-4 text-start">REACT 50%</h4>
                                 <div className="progress" style={{height:10}}>
                            <div className="progress-bar" role="progressbar" style={{width:"50%" }} aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"></div>
                            </div>
                         {/* </div> */}
                    
                    
                </div>
            {/* // </div> */}
        {/* // </div> */}
             </div>
         </div>
    )
}

export default HeaderAboutSkills;