import React from 'react';
import PricingFeacher from './pricingFeacher';

const PricingCard = ({pricing}) => {
    
    
    return (
        <div className=' border-2 rounded-2xl bg-amber-600 text-white'>
            {/* card header...... */}
            <div className=' ml-2 mr-2'>
                <h1 className='text-6xl'>{pricing.name}</h1>
                <h1 className='text-xl'>{pricing.price} {pricing.billing}</h1>
            </div>
            {/* card body........ */}
            <div className='d bg-amber-300 rounded-2xl mx-4 mt-2'>
                <p className=' text-xl ml-1 font-bold'>{pricing.description}</p>
               {
                pricing.features.map( (feature , index) => (<PricingFeacher key={index} feature={feature}></PricingFeacher>) )
               }
            </div>
        </div>
        
    );
};

export default PricingCard;