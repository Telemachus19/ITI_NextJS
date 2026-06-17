import ErrorComponent from '@/components/ErrorComponent';
import React from 'react';

const Error = () => {
    return (
        <div>
            <ErrorComponent/>
        </div>
    );
};

Error.hideNavBar = true;

export default Error;