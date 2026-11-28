import React, { useEffect,  useState } from 'react'
import Layout from '../../common/Layout'
import Sidebar from '../../common/Sidebar'
import { Link } from 'react-router-dom';
import { adminToken ,  apiUrl } from '../../common/http'
import Loader from '../../common/Loader'
import Nostate from '../../common/Nostate';
import { toast }  from 'react-toastify'

const Show = () => {
  
  return (
    <Layout>
   
        <div className='container'>
            <div className='row'>
   
                <div className="d-flex justify-content-between mt-5 pb-3">

                  <h4 className="h4 pb-0 mb-0">Students</h4>
                    <Link to="/admin/students/create" className="btn btn-primary">Create</Link>
                </div>
   
                <div className='col-md-3'>
                    <Sidebar/>
                </div>
   
                <div className='col-md-9'>
                   
                    <div className='card shadow'>
                      
                        <div className="card-body p-4">
                          
                                   
                            

                        </div>
                    </div>
                    
                </div>
   
            </div> 
   
        </div>
           
    </Layout>
  )
}

export default Show
