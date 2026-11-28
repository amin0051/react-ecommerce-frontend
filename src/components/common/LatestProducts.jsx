import React, { useEffect, useState } from 'react'
import ProductImg from '../../assets/images/eight.jpg';
import {apiUrl} from '../common/http'
import { Link } from 'react-router-dom';

const LatestProducts = () => {
    
    const [products, setProducts] = useState([]);


    const latestProducts =  async () => {

        fetch(apiUrl+'/get-latest-products', {
            method : 'GET',
            headers: {
                'Content-type' : 'application/json',
                'Accept'  : 'application/json',
            }
        })
        .then(res => res.json())
        .then(result => {
            setProducts(result.data)
            console.log(result)
        });
    }
     
    useEffect(() => {
       latestProducts()
    },[])

    return (
        
            <section className='section-2 pt-5'>
                <div className='container'>
                    <h2>New Arrivals</h2>
                    <div className='row mt-4 g-2'>
                        {
                            products && products.map(product => {
                                return (
                                         
                                        <div className='col-md-2 col-6' key={`product-${product.id}`}>
                                            <div className='product card border-0'>
                                                <div className='card-img'>
                                                  <Link to={`/product/${product.id}`}><img src={product.image_url} alt="" className='w-100' /></Link>
                                                </div>
                                                <div className='card-body pt-3'>

                                                        <Link to={`/product/${product.id}`}>{product.title}</Link>
                                                        
                                                    <div className='price'>

                                                        <div className='current-price'>
                                                            ৳{product.price}
                                                        </div>

                                                        {
                                                            product.compare_price &&
                                                            <div className='old-price'>
                                                                ৳{product.compare_price}
                                                            </div>
                                                        }

                                                    </div>
                                                </div>

                                            </div>

                                        </div>
                                )
                            })
                        }
                 
                       

                    </div>

                </div>

            </section>
    
    )
}

export default LatestProducts