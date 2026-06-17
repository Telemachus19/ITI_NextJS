import { useRouter } from 'next/router';
import React from 'react';

const ReviewID = () => {
    const router = useRouter()
    const {id,reviewid} = router.query;
    return (
        <div>
            <h1>product id :{id} , review id :{reviewid}</h1>
        </div>
    );
};

export default ReviewID;