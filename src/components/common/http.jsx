// export const apiUrl = 'http://localhost:8000/api'

// export const adminToken = () => {

//     const   data = JSON.parse( localStorage.getItem('adminInfo'));
//     return  data.token;

// }

// export const userToken = () => {

//     const   data = JSON.parse( localStorage.getItem('userInfo'));
//     return  data.token;

// }




export const apiUrl = 'http://localhost:8000/api';

export const adminToken = () => {
    const adminInfo = localStorage.getItem('adminInfo');
    if (!adminInfo) return null; // ডাটা না থাকলে আগেই null ফেরত দেবে
    
    try {
        const data = JSON.parse(adminInfo);
        return data?.token || null;
    } catch (error) {
        return null;
    }
};

export const userToken = () => {
    const userInfo = localStorage.getItem('userInfo');
    if (!userInfo) return null; // ডাটা না থাকলে আগেই null ফেরত দেবে
    
    try {
        const data = JSON.parse(userInfo);
        return data?.token || null;
    } catch (error) {
        return null;
    }
};


export const STRIPE_PUBLIC_KEY = 'pk_test_51NcoL0J01kp0algmgYNJIiL0bDcG1AGJl50qMBsQgZgZN40obUW9UCXLk3V8PYp1VNTgV0Pqvy5OrAdQeePnFXfn00EZRSYSok'