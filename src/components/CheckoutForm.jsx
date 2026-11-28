import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { CardElement, useStripe, useElements} from '@stripe/react-stripe-js';
import { useForm } from 'react-hook-form'
import { CartContext } from './context/Cart'
import { apiUrl, userToken } from './common/http';
import { toast }  from 'react-toastify'
const CheckoutForm = () => {

   const stripe = useStripe();
   const elements = useElements();
  
   const [paymentMethod, setPaymentMethod] = useState('cod');
   const [paymentStatus, setPaymentStatus] = useState('');
   const [loading, setLoading] = useState(false);

   // i add this clearCart jsut only
   const {cartData, grandTotal, subTotal, shipping, clearCart} = useContext(CartContext);
   const navigate = useNavigate();

   const handlePaymentMethod = (e) => {
    setPaymentMethod(e.target.value)
   }

   const {
      register,
      handleSubmit,
      watch,
      reset,
      setError,
       formState: { errors },
   } = useForm({
         defaultValues: async () => {
            fetch(`${apiUrl}/get-profile-details`,{
               method: 'GET',
               headers: {
                     'Content-type' : 'application/json',
                     'Accept'  : 'application/json',
                     'Authorization' : `Bearer ${userToken()}`
               }
            })
            .then(res => res.json())
            .then(result => {
               reset({
                     name: result.data.name,
                     email: result.data.email,
                     phone: result.data.phone,
                     address: result.data.address,
                     city: result.data.city,
                     state: result.data.state,
                     zip: result.data.zip,
                     mobile: result.data.mobile
               })
            })
         }
   });

   const processOrder = async (data) => {
      
      setLoading(true);
      setPaymentStatus("")
      if (paymentMethod == 'cod') {
         saveOrder(data,'not paid')
      } else {
            // Fetch the client secret from the server
            const response = await fetch(`${apiUrl}/create-payment-intent`, {
               method: "POST",
               headers: {
                  'Content-type': 'application/json',
                        'Accept': 'application/json',
                        'Authorization' : `Bearer ${userToken()}`
                  },
                  body: JSON.stringify({ amount: grandTotal()*100 }), 
            });

            const result = await response.json();

            if (!result.clientSecret) {
               setPaymentStatus("Unable to process payment. Please try again.");
               setLoading(false);
               return;
            }

            // Ensure Stripe and Elements are loaded
            if (!stripe || !elements) {
               setPaymentStatus("Stripe is not ready. Please try again later.");
               setLoading(false);
               return;
            }

            const clientSecret = result.clientSecret;
            const cardElement = elements.getElement(CardElement);

            const paymentResult = await stripe.confirmCardPayment(clientSecret, {
               payment_method: {
                  card: cardElement,
                  billing_details: {
                        name: data.name,
                        email: data.email,
                        address: {
                           line1: data.address,
                           city: data.city,
                           state: data.state,
                           postal_code: data.zip,
                        },
                  },
               },
            });

            if (paymentResult.error) {
               setPaymentStatus(`Payment failed: ${paymentResult.error.message}`);
            } else if (paymentResult.paymentIntent.status === "succeeded") {
               saveOrder(data,'paid');
               setPaymentStatus("Payment successful!");
            }

      }
   }


   const saveOrder = (formData, paymentStatus) => {
         const token = userToken();

         // টোকেন না থাকলে অর্ডার সাবমিট বন্ধ করবে
         if (!token) {
            toast.error("You are not logged in. Please login first.");
            navigate('/login');
            return;
         }

         const newFormData = {
            ...formData, 
            grand_total: grandTotal(), 
            sub_total: subTotal(), 
            shipping: shipping(),
            discount: 0,
            payment_status: paymentStatus,
            payment_method: paymentMethod,
            status: 'pending',
            cart: cartData
         };

         fetch(`${apiUrl}/save-order`, {
            method: 'POST',
            headers: {
               'Content-type': 'application/json',
               'Accept': 'application/json',
               'Authorization': `Bearer ${token}` // Verified token
            },
            body: JSON.stringify(newFormData)
         })
         .then(res => res.json())
         .then(result => {
            setLoading(false);
            if (result.status === 200) {
               clearCart();
               toast.success(result.message || "Order placed successfully!");
               navigate(`/order/confirmation/${result.id}`);
            } else {
               toast.error(result.message || "Failed to place order.");
            }
         })
         .catch(err => {
            console.error(err);
            toast.error("Something went wrong!");
         });
   }

  return (

    <div className='container pb-5'>
             <div className='row'>

                <div className='col-md-12'>

                  <div className='col-md-12'>
                   <nav aria-label="breadcrumb" className='py-4'>
                    <ol className="breadcrumb">
                        <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                        <li className="breadcrumb-item" aria-current="page"><Link to="/shop">Checkout</Link></li>
                    </ol>
                   </nav>
                </div> 

                </div>

             </div>
            <form onSubmit={handleSubmit(processOrder)}>
               <div className='row'>
            
                  <div className='col-md-7'>
                        <h3 className='border-bottom pb-3'><strong>Billing Details</strong></h3>
                        <div className='row pt-3'>

                           <div className='col-md-6'>

                               <div className='mb-3'>
                                    <input
                                    {
                                       ...register('name',{
                                          required : "The name field is required."
                                       })
                                    }
                                    type="text" 
                                    className={`form-control ${errors.name && 'is-invalid'}`} 
                                    placeholder='Name' />
                                    {
                                       errors.name && <p className='invalid-feedback'>{errors.name?.message}</p>
                                    }
                               </div>
                                
                           </div>

                           <div className='col-md-6'>

                               <div className='mb-3'>
                                    <input 
                                    {
                                       ...register('email',{
                                          required : "The email field is required.",
                                          pattern: {
                                             value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                             message: "Invalid email address"
                                          } 
                                       })
                                    }
                                    type="text"
                                    className={`form-control ${errors.email && 'is-invalid'}`} 
                                    placeholder='Email' />
                                    {
                                       errors.email && <p className='invalid-feedback'>{errors.email?.message}</p>
                                    }
                               </div>
                                
                           </div>

                           <div className='mb-3'>
                                <textarea 
                                 {
                                    ...register('address',{
                                          required : "The address field is required."
                                    })
                                 }
                                className={`form-control ${errors.address && 'is-invalid'}`} 
                                rows={3}  placeholder='Address'></textarea>
                                { 
                                     errors.address && <p className='invalid-feedback'>{errors.address?.message}</p>
                                 }
                           </div>

                             <div className='col-md-6'>

                              <div className='mb-3'>
                                    <input
                                    {
                                       ...register('city',{
                                          required : "The city field is required."
                                       })
                                    } 
                                    type="text"
                                    className={`form-control ${errors.city && 'is-invalid'}`} 
                                    placeholder='City' />
                                    { 

                                       errors.city && <p className='invalid-feedback'>{errors.city?.message}</p>
                                    }
                              </div>
                             
                                
                            </div>

                            <div className='col-md-6'>

                              <div className='mb-3'>
                                    <input 
                                    {
                                       ...register('state',{
                                          required : "The state field is required."
                                       })
                                    } 
                                    type="text" 
                                    className={`form-control ${errors.state && 'is-invalid'}`} 
                                    placeholder='State' />
                                   { 
                                       errors.state && <p className='invalid-feedback'>{errors.state?.message}</p>
                                    }
                                    
                              </div>
                            
                            </div>

                             <div className='col-md-6'>

                               <div className='mb-3'>
                                    <input 
                                    {
                                       ...register('zip',{
                                          required : "The zip field is required."
                                       })
                                    } 
                                    type="text" 
                                    className={`form-control ${errors.zip && 'is-invalid'}`} 
                                    placeholder='Zip' />

                                   { 
                                     errors.zip && <p className='invalid-feedback'>{errors.zip?.message}</p>
                                   }
                               </div>
                                
                            </div>

                            <div className='col-md-6'>

                               <div className='mb-3'>
                                    <input type="text" 
                                    {
                                       ...register('mobile',{
                                          required : "The mobile field is required."
                                       })
                                    } 
                                    className={`form-control ${errors.mobile  && 'is-invalid'}`} 
                                    placeholder='Mobile' />
                                    { 
                                     errors.mobile && <p className='invalid-feedback'>{errors.mobile?.message}</p>
                                    }
                               </div>
                                
                            </div>

                        </div>
                  </div>
                  <div className='col-md-5'>

                    <h3 className='border-bottom pb-3'><strong>Items</strong></h3>

                      <table className='table'>
                                          <tbody>
                                             {
                                                cartData && cartData.map(item => {
                                                   return (
                                                <tr key={`cart-${item.id}`}>
                                                   <td width={100}>
                                                      <img src={item.image_url} width={80} alt="" />
                                                   </td>
                                                   <td width={600}>
                                                      <h4>{item.title}</h4>
                                                      <div className='d-flex align-items-center pt-3'>
                                                          <span>${item.price}</span>
                                                         <div className='ps-3'>
                                                         {
                                                            item.size &&   <button className='btn btn-size'>{item.size}</button>
                                                         }
                                                         
                                                         </div>
                                                         <div className='ps-5'>X {item.qty}</div>
                                                      </div>
                                                    </td>
                                             
                                                </tr>
                                                   )
                                                })
                                             }
                                             
                                              
                                          </tbody>
                      </table>

                        <div className='row'>
                <div className='col-md-12'>

                    <div className='d-flex justify-content-between border-bottom pb-2'>
                         <div>Subtotal</div>
                         <div>${subTotal()}</div>
                    </div>
                      <div className='d-flex justify-content-between border-bottom py-2'>
                         <div>Shipping</div>
                         <div>${shipping()}</div>
                    </div>
                      <div className='d-flex justify-content-between border-bottom py-2'>
                         <div><strong>Grand Total</strong></div>
                         <div>${grandTotal()}</div>
                    </div>



                </div>
               
                       </div>

                        <h3 className='border-bottom pb-4 pb-3'><strong>Payment Method</strong></h3>

                        <div>
                            <input type="radio" 
                            onChange={handlePaymentMethod}
                            checked={paymentMethod == 'stripe'}  value={'stripe'} />
                            <label htmlFor="" className='form-label ms-2'>Stripe</label>

                            <input type="radio" 
                            onChange={handlePaymentMethod}
                            checked={paymentMethod == 'cod'} value={'cod'} className='ms-3' />
                            <label htmlFor="" className='form-label ps-2'>COD</label>
                        </div>

                              {

                              paymentMethod == "stripe" && <div className='border p-3'>
                                                               <CardElement />
                                                         </div>
                              }

                         <div className='d-flex  py-3'>
                          <button discount={loading} className='btn btn-primary'>
                             { loading ?  'Please wait ...' : 'Pay Now' }
                          </button>
                         </div>

                         {paymentStatus && <p className='alert alert-info mt-3'>{paymentStatus}</p>}

                </div>
            
               </div>
            </form>
        </div>

  )
}

export default CheckoutForm
