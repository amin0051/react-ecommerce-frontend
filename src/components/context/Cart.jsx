
import { useEffect , useState } from "react";
import { createContext } from "react";
import {apiUrl, userToken } from "../common/http";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartData, setCartData] = useState(JSON.parse(localStorage.getItem('cart')) || [])
    const [shippingCost, setShippingCost] = useState(0);

    const addToCart = (product, size=null) => {
      let updatedCart = [...cartData];

      // if cart is empty
      if (cartData.length == 0) {
          updatedCart.push({
            id: `${product.id}-${Math.floor(Math.random() * 10000000)}`,
            product_id: product.id,
            size: size,
            title: product.title,
            price: Number(product.price),
            qty: 1,
            image_url : product.image_url
          })
          
        } else {
            // if size is not empty
            if(size != null) {
                const isProductExist = updatedCart.find(item => 
                    item.product_id == product.id  && item.size == size
                )
                // if product and size combnination exist then increase qty
                if (isProductExist) {
                   updatedCart = updatedCart.map(item =>
                       (item.product_id == product.id && item.size == size)
                       ?  { ...item, qty: item.qty + 1}
                       : item
                   )
                } else {
                    // if product and size combination not exist then add new item
                    updatedCart.push({
                        id: `${product.id}-${Math.floor(Math.random() * 10000000)}`,
                        product_id: product.id,
                        size: size,
                        title: product.title,
                        price: Number(product.price),
                        qty: 1,
                        image_url : product.image_url
                    })
                }
            } else {

                // When size is null
                  const isProductExist = updatedCart.find(item => 
                  item.product_id == product.id
                )

                
                if (isProductExist) {
                   // when product found in cart then increase qty
                   updatedCart = updatedCart.map(item =>
                       (item.product_id == product.id)
                       ?  { ...item, qty: item.qty + 1}
                       : item
                   )
                } else {
                    // if product not exist then add new item
                    updatedCart.push({
                        id: `${product.id}-${Math.floor(Math.random() * 10000000)}`,
                        product_id: product.id,
                        size: size,
                        title: product.title,
                        price: Number(product.price),
                        qty: 1,
                        image_url : product.image_url
                    })
                }
            }
        }

     

      setCartData(updatedCart)
      localStorage.setItem('cart',JSON.stringify(updatedCart))

    }


    const shipping = () => {
        
        let shippingAmount = 0;
         cartData.map(item => {
            shippingAmount += item.qty * shippingCost;
         })

         return shippingAmount;

    }

    const subTotal = () => {
         let subtotal = 0;
         cartData.map(item => {
            subtotal += item.qty * item.price;
         })

         return subtotal;
    }

    const grandTotal = () => {
        return subTotal() + shipping();
    }

    const updateCartItem = (itemId, newQty) => {
        let updatedCart = [...cartData];
        updatedCart = updatedCart.map(item => 
           (item.id == itemId) ? { ...item, qty: newQty}
                               : item
        )
        setCartData(updatedCart)
        localStorage.setItem('cart',JSON.stringify(updatedCart))
    }

    const deleteCartItem  = (itemId) => {

      const newCartData =  cartData.filter(item => item.id != itemId)
      setCartData(newCartData)
      localStorage.setItem('cart',JSON.stringify(newCartData))

    }

    // i intregate start 

    const clearCart = () => {
    setCartData([]);
    localStorage.removeItem('cart');

    }

    // i integrate end

    const getQty = () => {
        
        let qty = 0;
        cartData.map(item => {
             qty += parseInt(item.qty)
        });

        return qty;

    }

    useEffect(() => {
        fetch(`${apiUrl}/get-shipping-front`, {
            method: 'GET',
            headers: {
                'Content-type' : 'application/json',
                'Accept'  : 'application/json',
                'Authorization' : `Bearer ${userToken()}`
            }
        }).then(res => res.json())
        .then(result => {
            
            if (result.status == 200) {
               setShippingCost(result.data.shipping_charge);
            } else {
                setShippingCost(0);
                console.log("Something wrong");
            }
        
        })
    });
    // here i integrate clearCart
    return (
        <CartContext.Provider value={{ addToCart, cartData, grandTotal, subTotal, shipping, updateCartItem, deleteCartItem, getQty, clearCart}}>
            {children}
        </CartContext.Provider>
    )
}