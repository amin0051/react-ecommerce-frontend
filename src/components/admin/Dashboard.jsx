
import React, { useEffect, useState } from 'react'
import Layout from '../common/Layout'
import Sidebar from '../common/Sidebar'
import { Link } from 'react-router-dom'
import { apiUrl, adminToken } from '../common/http'

const Dashboard = () => {
    
    const [stats, setStats] = useState({
        total_users: 0,
        total_orders: 0,
        total_products: 0
    });

    // ২. API Fetch Function
    const fetchDashboardStats = () => {
        fetch(`${apiUrl}/dashboard-stats`, {
            method: 'GET',
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json',
                'Authorization': `Bearer ${adminToken()}`
            }
        })
        .then(res => res.json())
        .then(result => {
            console.log("API Response:", result);
            if (result.status === 200) {
                setStats(result.data);
            }
        })
        .catch(err => console.error("Error fetching stats:", err));
    };

  
    useEffect(() => {
        fetchDashboardStats();
    }, []);

    return (
        <Layout>
            <div className='container'>
                <div className='row'>

                    <div className="d-flex justify-content-between mt-5 pb-3">
                        <h4 className="h4 pb-0 mb-0">Dashboard</h4>
                    </div>

                    <div className='col-md-3'>
                        <Sidebar/>
                    </div>

                    <div className='col-md-9'>
                        <div className='row'>

                            {/* Users Card */}
                            <div className='col-md-4'>
                                <div className='card shadow'>
                                    <div className='card-body'>
                                        <h2>{stats.total_users}</h2>
                                        <span>Users</span>
                                    </div>
                                    <div className='card-footer'>
                                        <Link to="/admin/users">View Users</Link>
                                    </div>
                                </div>
                            </div>

                            {/* Orders Card */}
                            <div className='col-md-4'>
                                <div className='card shadow'>
                                    <div className='card-body'>
                                        <h2>{stats.total_orders}</h2>
                                        <span>Orders</span>
                                    </div>
                                    <div className='card-footer'>
                                        <Link to="/admin/orders">View Orders</Link>
                                    </div>
                                </div>
                            </div>

                            {/* Products Card */}
                            <div className='col-md-4'>
                                <div className='card shadow'>
                                    <div className='card-body'>
                                        <h2>{stats.total_products}</h2>
                                        <span>Products</span>
                                    </div>
                                    <div className='card-footer'>
                                        <Link to="/admin/products">View Products</Link>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                </div> 
            </div>
        </Layout>
    )
}

export default Dashboard;