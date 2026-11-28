import React, { useState, useEffect, useContext } from 'react'
import Layout from './common/Layout';
import { Rating } from 'react-simple-star-rating'
import { Link, useParams } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules';
import { toast } from 'react-toastify'
import 'swiper/css';
import 'swiper/css/navigation';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { apiUrl } from '../components/common/http'
import { CartContext } from './context/Cart';


const Product = () => {

    const [rating, setRating] = useState(4)
    const [product, setProduct] = useState([])
    const [productImages, setProductImages] = useState([])
    const [productSizes, setProductSizes] = useState([])
    const [sizeSelected, setSizeSelected] = useState(null)

    // Thumbnail hover করলে কোন image main image-এ দেখাবে
    const [hoveredImage, setHoveredImage] = useState(null)

    // Main image-এর উপর mouse আছে কিনা
    const [isZoomed, setIsZoomed] = useState(false)

    // Right side zoom image কোন position দেখাবে
    const [zoomPosition, setZoomPosition] = useState({
        x: 50,
        y: 50
    })

    const params = useParams();

    const { addToCart } = useContext(CartContext)


    // ==========================================
    // CURRENT MAIN IMAGE
    // ==========================================

    const currentImage =
        hoveredImage ||
        (productImages.length > 0
            ? productImages[0].image_url
            : '')



    // ==========================================
    // FETCH PRODUCT
    // ==========================================

    const fetchProduct = () => {

        fetch(`${apiUrl}/get-product/${params.id}`, {
            method: 'GET',
            headers: {
                'Content-type': 'application/json',
                'Accept': 'application/json'
            }
        })
            .then(res => res.json())
            .then(result => {

                if (result.status == 200) {

                    setProduct(result.data)

                    setProductImages(result.data.product_images)

                    setProductSizes(result.data.product_sizes)

                } else {

                    console.log("Something went wrong")

                }

            })
    }



    // ==========================================
    // ADD TO CART
    // ==========================================

    const handleAddToCart = () => {

        if (productSizes.length > 0) {

            if (sizeSelected == null) {

                toast.error("Please select a size")

            } else {

                addToCart(product, sizeSelected)

                toast.success("Product successfullly added to cart")

            }

        } else {

            addToCart(product, null)

            toast.success("Product successfullly added to cart")

        }

    }



    // ==========================================
    // MAIN IMAGE MOUSE ENTER
    // ==========================================

    const handleImageMouseEnter = () => {

        setIsZoomed(true)

    }



    // ==========================================
    // MAIN IMAGE MOUSE LEAVE
    // ==========================================

    const handleImageMouseLeave = () => {

        setIsZoomed(false)

    }



    // ==========================================
    // MAIN IMAGE MOUSE MOVE
    // ==========================================

    const handleImageMouseMove = (e) => {

        const rect = e.currentTarget.getBoundingClientRect()

        const x =
            ((e.clientX - rect.left) / rect.width) * 100

        const y =
            ((e.clientY - rect.top) / rect.height) * 100

        setZoomPosition({
            x,
            y
        })

    }



    // ==========================================
    // LOAD PRODUCT
    // ==========================================

    useEffect(() => {

        fetchProduct()

    }, [])



    return (

        <Layout>

            <div className='container product-detail'>


                {/* ==========================================
                    BREADCRUMB
                ========================================== */}

                <div className='row'>

                    <div className='col-md-12'>

                        <nav
                            aria-label="breadcrumb"
                            className='py-4'
                        >

                            <ol className="breadcrumb">

                                <li className="breadcrumb-item">

                                    <Link to="/">
                                        Home
                                    </Link>

                                </li>

                                <li className="breadcrumb-item">

                                    <Link to="/shop">
                                        Shop
                                    </Link>

                                </li>

                                <li
                                    className="breadcrumb-item active"
                                    aria-current="page"
                                >

                                    {product.title}

                                </li>

                            </ol>

                        </nav>

                    </div>

                </div>



                {/* ==========================================
                    PRODUCT DETAILS
                ========================================== */}

                <div className='row mb-5'>


                    {/* ======================================
                        LEFT SIDE - PRODUCT IMAGE
                    ====================================== */}

                    <div className='col-md-5'>

                        <div className='product-gallery'>


                            {/* ==================================
                                MAIN IMAGE
                            ================================== */}

                            <div
                                className='product-main-image'

                                onMouseEnter={handleImageMouseEnter}

                                onMouseLeave={handleImageMouseLeave}

                                onMouseMove={handleImageMouseMove}

                            >

                                {
                                    currentImage && (

                                        <img
                                            src={currentImage}
                                            alt={product.title}
                                            className='w-100'
                                        />

                                    )
                                }

                            </div>



                            {/* ==================================
                                THUMBNAILS
                            ================================== */}

                            <div className='product-thumbnail-wrapper'>

                                <Swiper

                                    spaceBetween={10}

                                    slidesPerView={4}

                                    navigation={true}

                                    modules={[Navigation]}

                                    className='product-thumbnails'

                                >

                                    {
                                        productImages &&
                                        productImages.map(product_image => {

                                            return (

                                                <SwiperSlide
                                                    key={`image-sm-${product_image.id}`}
                                                >

                                                    <div

                                                        className={`thumbnail-image ${
                                                            hoveredImage === product_image.image_url
                                                                ? 'active'
                                                                : ''
                                                        }`}

                                                        onMouseEnter={() =>
                                                            setHoveredImage(
                                                                product_image.image_url
                                                            )
                                                        }

                                                    >

                                                        <img
                                                            src={product_image.image_url}
                                                            alt={product.title}
                                                            className='w-100'
                                                        />

                                                    </div>

                                                </SwiperSlide>

                                            )

                                        })
                                    }

                                </Swiper>

                            </div>


                        </div>

                    </div>



                    {/* ======================================
                        RIGHT SIDE
                    ====================================== */}

                    <div className='col-md-7'>


                        {
                            isZoomed ? (

                                /* ==================================
                                    ZOOM IMAGE
                                ================================== */

                                <div
                                    className='product-detail-image-zoom'

                                    style={{
                                        backgroundImage:
                                            `url(${currentImage})`,

                                        backgroundPosition:
                                            `${zoomPosition.x}% ${zoomPosition.y}%`
                                    }}

                                >

                                </div>

                            ) : (

                                /* ==================================
                                    PRODUCT INFORMATION
                                ================================== */

                                <>


                                    {/* PRODUCT TITLE */}

                                    <h2>
                                        {product.title}
                                    </h2>



                                    {/* RATING */}

                                    <div className='d-flex'>

                                        <Rating
                                            size={20}
                                            readonly
                                            initialValue={rating}
                                        />

                                        <span className='pt-1 ps-2'>
                                            10 Reviews
                                        </span>

                                    </div>



                                    {/* PRICE */}

                                    <div className='price h3 py-3'>

                                        ${product.price}

                                        &nbsp;

                                        {
                                            product.compare_price && (

                                                <span className='text-decoration-line-through'>

                                                    ${product.compare_price}

                                                </span>

                                            )
                                        }

                                    </div>



                                    {/* SHORT DESCRIPTION */}

                                    <div>

                                        {product.short_description}

                                    </div>



                                    {/* ==================================
                                        SIZE
                                    ================================== */}

                                    {
                                        productSizes.length > 0 && (

                                            <div className='pt-3'>

                                                <strong>
                                                    Select Size
                                                </strong>


                                                <div className='sizes pt-2'>


                                                    {
                                                        productSizes &&
                                                        productSizes.map(product_size => {

                                                            return (

                                                                <button

                                                                    key={`p-size-${product_size.id}`}

                                                                    onClick={() =>
                                                                        setSizeSelected(
                                                                            product_size.size.name
                                                                        )
                                                                    }

                                                                    className={`btn btn-size me-2 ${
                                                                        sizeSelected ==
                                                                        product_size.size.name
                                                                            ? 'active'
                                                                            : ''
                                                                    }`}

                                                                >

                                                                    {
                                                                        product_size.size.name
                                                                    }

                                                                </button>

                                                            )

                                                        })
                                                    }


                                                </div>

                                            </div>

                                        )
                                    }



                                    {/* ==================================
                                        ADD TO CART
                                    ================================== */}

                                    <div className='add-to-cart mt-4'>

                                        <button

                                            onClick={() =>
                                                handleAddToCart()
                                            }

                                            className='btn btn-primary text-uppercase'

                                        >

                                            Add To Cart

                                        </button>

                                    </div>



                                    <hr />



                                    {/* SKU */}

                                    <div>

                                        <strong>
                                            SKU:
                                        </strong>

                                        {product.sku}

                                    </div>


                                </>

                            )
                        }


                    </div>

                </div>



                {/* ==========================================
                    DESCRIPTION & REVIEWS
                ========================================== */}

                <div className='row mb-5'>

                    <div className='col-md-12'>

                        <Tabs

                            defaultActiveKey="description"

                            id="uncontrolled-tab-example"

                            className="mb-3"

                        >

                            <Tab
                                eventKey="description"
                                title="Description"
                            >

                                <div
                                    dangerouslySetInnerHTML={{
                                        __html: product.description
                                    }}
                                >

                                </div>

                            </Tab>


                            <Tab
                                eventKey="profile"
                                title="Reviews (10)"
                            >

                                Reviews Area

                            </Tab>

                        </Tabs>

                    </div>

                </div>


            </div>

        </Layout>

    )

}

export default Product