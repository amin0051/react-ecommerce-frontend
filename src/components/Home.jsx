import React from 'react'

import LatestProducts from './common/LatestProducts';
import FeaturedProducts from './common/FeaturedProducts';
import Hero   from './common/Hero';
import Layout from './common/Layout';


const Home = () => {

    return (
        
        <>
            <Layout>

                <div className="home-page">

                    <Hero/>
                    <LatestProducts/>
                    <FeaturedProducts/>

                </div>
              
            </Layout>
           
        </>
    )
}

export default Home