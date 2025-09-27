import React from 'react';
import Navbar from '../Components/Navbar/Navbar';
import Footer from '../Components/Footer/Footer';
import LeftAside from '../Pages/LeftAside';
import { Outlet } from 'react-router-dom';

const HomeLayout = () => {
    return (
      <div className=''> 
        {/* Header part */}
        <header>
             <Navbar></Navbar>
        </header>

        {/* Main part */}
        <main className='w-10/12 mx-auto grid grid-cols-12'>
            <aside className='col-span-3'>
                <LeftAside></LeftAside>
            </aside>

            <section className='col-span-9'>
                 <Outlet></Outlet>
            </section>

        </main>
        
        {/* Footer Part */}
        <footer>
            <Footer></Footer>
        </footer>
      </div>  
    );
};

export default HomeLayout;