import React, { Suspense } from 'react';
import DaisyNavbar from './Component/DaisyNav/DaisyNavbar';
import Navbar from './Navbar/Navbar';
import PricingOpsion from './PricingOpsion/PricingOpsion';
import ResultChart from './Component/ResultChart/ResultChart';

const pricingPromice = fetch('PricingData.json')
    .then(res=> res.json())
   

const App = () => {
    return (
        <div className=' mb-6'>
            <header>
               <Navbar></Navbar> 
            </header>
            <main>
                <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
                    <PricingOpsion pricingPromice={pricingPromice}></PricingOpsion>
                </Suspense>
            </main>

            <ResultChart></ResultChart>
            

            {/* <DaisyNavbar></DaisyNavbar> */}
        </div>
    );
};

export default App;