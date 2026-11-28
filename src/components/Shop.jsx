import React, { useState, useEffect } from 'react';
import Layout from './common/Layout';
import Hero from './common/Hero';
import { Link, useSearchParams } from 'react-router-dom';
import { apiUrl } from '../components/common/http';

const Shop = () => {

    const [categories, setCategories] = useState([]);
    const [brands, setBrands] = useState([]);
    const [products, setProducts] = useState([]);

    const [searchParams, setSearchParams] = useSearchParams();

    const [catChecked, setCatChecked] = useState(() => {
        const category = searchParams.get('category');
        return category ? category.split(',') : [];
    });

    const [brandChecked, setBrandChecked] = useState(() => {
        const brand = searchParams.get('brand');
        return brand ? brand.split(',') : [];
    });


    // Fetch Products
    const fetchProducts = () => {

        let search = [];
        let params = '';

        if (catChecked.length > 0) {
            search.push(['category', catChecked]);
        }

        if (brandChecked.length > 0) {
            search.push(['brand', brandChecked]);
        }

        if (search.length > 0) {
            params = new URLSearchParams(search);
        }

        fetch(`${apiUrl}/get-products?${params}`, {
            method: 'GET',
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json'
            }
        })
            .then(res => res.json())
            .then(result => {

                console.log(result);

                if (result.status == 200) {
                    setProducts(result.data);
                } else {
                    console.log("Something went wrong");
                }

            });
    };


    // Fetch Categories
    const fetchCategories = () => {

        fetch(`${apiUrl}/get-categories`, {
            method: 'GET',
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json'
            }
        })
            .then(res => res.json())
            .then(result => {

                if (result.status == 200) {
                    setCategories(result.data);
                } else {
                    console.log("Something went wrong");
                }

            });
    };


    // Fetch Brands
    const fetchBrands = () => {

        fetch(`${apiUrl}/get-brands`, {
            method: 'GET',
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json'
            }
        })
            .then(res => res.json())
            .then(result => {

                if (result.status == 200) {
                    setBrands(result.data);
                } else {
                    console.log("Something went wrong");
                }

            });
    };


    // Category checkbox
    const handleCategory = (e) => {

        const { checked, value } = e.target;

        if (checked) {

            setCatChecked(pre => [...pre, value]);

        } else {

            setCatChecked(
                catChecked.filter(id => id != value)
            );

        }
    };


    // Brand checkbox
    const handleBrand = (e) => {

        const { checked, value } = e.target;

        if (checked) {

            setBrandChecked(pre => [...pre, value]);

        } else {

            setBrandChecked(
                brandChecked.filter(id => id != value)
            );

        }
    };


    // Load categories and brands only once
    useEffect(() => {

        fetchCategories();
        fetchBrands();

    }, []);


    // URL category/brand change হলে state update হবে
    useEffect(() => {

        const category = searchParams.get('category');
        const brand = searchParams.get('brand');

        const newCategories = category
            ? category.split(',')
            : [];

        const newBrands = brand
            ? brand.split(',')
            : [];

        setCatChecked(newCategories);
        setBrandChecked(newBrands);

    }, [searchParams]);


    // Category বা Brand change হলে products fetch হবে
    useEffect(() => {

        let search = [];

        if (catChecked.length > 0) {
            search.push(['category', catChecked]);
        }

        if (brandChecked.length > 0) {
            search.push(['brand', brandChecked]);
        }

        let params = new URLSearchParams(search);

        // URL update
        setSearchParams(params, { replace: true });

        // Products fetch
        fetch(`${apiUrl}/get-products?${params}`, {
            method: 'GET',
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json'
            }
        })
            .then(res => res.json())
            .then(result => {

                console.log(result);

                if (result.status == 200) {
                    setProducts(result.data);
                } else {
                    console.log("Something went wrong");
                }

            });

    }, [catChecked, brandChecked]);


    return (
        <Layout>

            <div className='container'>

                <nav aria-label="breadcrumb" className='py-4'>

                    <ol className="breadcrumb">

                        <li className="breadcrumb-item">
                            <Link to="/">Home</Link>
                        </li>

                        <li
                            className="breadcrumb-item active"
                            aria-current="page"
                        >
                            Shop
                        </li>

                    </ol>

                </nav>


                <div className='row'>

                    {/* LEFT SIDE FILTER */}

                    <div className='col-md-3'>

                        {/* Categories */}

                        <div className='card shadow border-0 mb-3'>

                            <div className='card-body p-4'>

                                <h3 className='mb-2'>
                                    Categories
                                </h3>

                                <ul>

                                    {
                                        categories && categories.map(category => {

                                            return (

                                                <li
                                                    key={`cat-${category.id}`}
                                                    className='mb-2'
                                                >

                                                    <input
                                                        type="checkbox"

                                                        checked={
                                                            catChecked.includes(
                                                                String(category.id)
                                                            )
                                                        }

                                                        value={category.id}

                                                        onChange={handleCategory}
                                                    />

                                                    <label
                                                        htmlFor=""
                                                        className='ps-2'
                                                    >
                                                        {category.name}
                                                    </label>

                                                </li>

                                            );

                                        })
                                    }

                                </ul>

                            </div>

                        </div>


                        {/* Brands */}

                        <div className='card shadow border-0 mb-3'>

                            <div className='card-body p-4'>

                                <h3 className='mb-2'>
                                    Brands
                                </h3>

                                <ul>

                                    {
                                        brands && brands.map(brand => {

                                            return (

                                                <li
                                                    key={`brand-${brand.id}`}
                                                    className='mb-2'
                                                >

                                                    <input

                                                        type="checkbox"

                                                        checked={
                                                            brandChecked.includes(
                                                                String(brand.id)
                                                            )
                                                        }

                                                        value={brand.id}

                                                        onChange={handleBrand}

                                                    />

                                                    <label
                                                        htmlFor=""
                                                        className='ps-2'
                                                    >
                                                        {brand.name}
                                                    </label>

                                                </li>

                                            );

                                        })
                                    }

                                </ul>

                            </div>

                        </div>

                    </div>


                    {/* PRODUCTS */}

                    <div className='col-md-9'>

                        <div className='row p-5'>

                            {
                                products && products.map(product => {

                                    return (

                                        <div
                                            className='col-md-3 col-6'
                                            key={`product-${product.id}`}
                                        >

                                            <div className='product card border-0'>

                                                <div className='card-img'>

                                                    <Link
                                                        to={`/product/${product.id}`}
                                                    >

                                                        <img
                                                            src={product.image_url}
                                                            alt=""
                                                            className='w-100'
                                                        />

                                                    </Link>

                                                </div>


                                                <div className='card-body pt-3'>

                                                    <Link
                                                        to={`/product/${product.id}`}
                                                    >
                                                        {product.title}
                                                    </Link>


                                                    <div className='price'>

                                                        {product.price}

                                                        &nbsp;

                                                        {
                                                            product.compare_price &&
                                                            <span className='text-decoration-line-through'>
                                                                ${product.compare_price}
                                                            </span>
                                                        }

                                                    </div>

                                                </div>

                                            </div>

                                        </div>

                                    );

                                })
                            }

                        </div>

                    </div>

                </div>

            </div>

        </Layout>
    );
};

export default Shop;