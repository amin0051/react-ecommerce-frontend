import React, { useEffect, useState } from 'react'; 
import { Link } from 'react-router-dom';
import { apiUrl } from './http';
import LogoBlack from '../../assets/images/logo-white.png'

const Footer = () => {

  const [ categories, setCategories ] = useState([]);
   
  useEffect(() => {

    const fetchCategories = async () => {
        try{
            const res = await fetch(`${apiUrl}/get-categories`);

            const result = await res.json();
            if(result.status === 200) {
                setCategories(result.data);
            }

        } catch (error) {
            console.log(error);
        }
    };

    fetchCategories();

  }, []);

  return (
   
            <footer className='py-5 text-white'>
                <div className='container'>
                    <div className='row mb-5'>
                        <div className='col-md-3 pb-4'>
                            <img src={LogoBlack} alt="" width={150} />
                            <div className='pt-3'>
                                Lorem, ipsum, dolor site amet consecteture adipisicing elit
                            </div>

                        </div>
                        {/* Categories */} 
                        <div className='col-md-3 pb-4'> 
                            <h2 className='mb-3 pe-5'> Categories </h2> 
                            <ul> {categories.map((category) => ( <li key={category.id}> 
                                <Link to={`/shop?category=${category.id}`}> {category.name} </Link> </li> ))}
                            </ul> 
                        </div>
                        <div className='col-md-3 pb-4'>
                             <h2 ClassName='mb-3 pe-5'>Quick Links</h2>
                           <ul>
                            <li>
                                <a href="">Login</a>
                                
                            </li>
                            <li>
                                <a href="">Register</a>
                            </li>
                            
                           </ul>
                        </div>
                         <div className='col-md-3 pb-4'>
                             <h2 ClassName='mb-3 pe-5'>Get in Touch</h2>
                           <ul>
                            <li>
                                <a href="">+4489399999</a>
                                
                            </li>
                            <li>
                                <a href="">info@example</a>
                            </li>
                            
                           </ul>
                        </div>

                    </div>

                </div>
                <div className='row spotlight py-5'>
                    <div className='col-md-4'>
                       <div className='d-flex justify-content-center py-3'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="28" fill="currentColor" className="bi bi-bag" viewBox="0 0 16 16"><path d="M8 1a2.5 2.5 0 0 1 2.5 2.5V4h-5v-.5A2.5 2.5 0 0 1 8 1m3.5 3v-.5a3.5 3.5 0 1 0-7 0V4H1v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V4zM2 5h12v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z"></path></svg>

                          <h3 className='ps-2'>Free Delivery</h3>
                       </div>
                    </div>
                    <div className='col-md-4'>
                       <div className='d-flex justify-content-center py-3'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-cash" viewBox="0 0 16 16"><path d="M8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4"></path><path d="M0 4a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1zm3 0a2 2 0 0 1-2 2v4a2 2 0 0 1 2 2h10a2 2 0 0 1 2-2V6a2 2 0 0 1-2-2z"></path></svg>


                           <h3 className='ps-2'>Money Back Guarntee</h3>
                       </div>
                    </div>
                    <div className='col-md-4'>
                         <div className='d-flex justify-content-center py-3'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-credit-card-2-back" viewBox="0 0 16 16"><path d="M11 5.5a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 .5.5v1a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1-.5-.5z"></path><path d="M2 2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2zm13 2v5H1V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1m-1 9H2a1 1 0 0 1-1-1v-1h14v1a1 1 0 0 1-1 1"></path></svg>

                           <h3 className='ps-2'>Secure Payment</h3>
                       </div>
                    </div>

                </div>
                <div className='row'>
                    <div className='col-md-12 text-center pt-3'>
                         <p>&copy; @ 2026 By Aminul Islam</p>
                    </div>

                </div>
            </footer>
  )
}

export default Footer
