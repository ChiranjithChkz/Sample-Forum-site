import React from 'react';
import Navbar from '../Components/Navbar';
import { Outlet } from 'react-router';
import Footer from '../Components/Footer';
import './homelayout.css'

const homelayout = () => {
    return (
        <div className='' >
             <div className='z-10 '>
                <Navbar></Navbar>
             </div>
            <div className='page-bg'>
                 <Outlet></Outlet>
            </div>
            <div>
                 <Footer></Footer>
            </div>
        </div>
           
    );
};

export default homelayout;