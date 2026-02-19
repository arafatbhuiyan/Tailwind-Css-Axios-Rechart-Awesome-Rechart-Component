import React from 'react';
import { CircleCheckBig } from 'lucide-react';

const PricingFeacher = ({feature}) => {
    return (
        <div>
            <p className='flex ml-1 mt-2'><CircleCheckBig className=' mr-2'/> {feature}</p>
        </div>
    );
};

export default PricingFeacher;