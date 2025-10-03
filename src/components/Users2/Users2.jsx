import React, { use } from 'react';

const Users2 = ({ usersPromise }) => {
    const users = use(usersPromise)
    console.log("This is User2 ", users)

    return (
        <div>
            This is User2
        </div>
    );
};

export default Users2;