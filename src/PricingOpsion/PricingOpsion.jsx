import React, { use } from 'react';
import PricingCard from '../Component/PricingCard/PricingCard';

const PricingOpsion = ({pricingPromice}) => {
    const promisData = use(pricingPromice)
    
    return (
        <div className='ml-4 mr-4 mt-10'>
            <h1 className=' text-center text-5xl font-bold'>My Pricing Card</h1>
            <div className=' grid grid-cols-3 gap-4 mt-6'>
                {
                   promisData.map((pricing)=> (<PricingCard key={pricing.id} pricing={pricing} ></PricingCard>)) 
                }
            </div>
        </div>
    );
};

export default PricingOpsion;