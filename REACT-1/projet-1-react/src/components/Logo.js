import React from 'react';

const logo = () => {
    return (
        <div>
            <div className="logo"></div>
            {/* les images importées depuis la balise img sont accessibles dans public */}
            <img src="./logo192.png" alt="logo-react" />
            <h3>React World</h3>
        </div>
    );
};

export default logo;