'use client'

import React, { use } from 'react';

const AllPosts = ({postPromise}) => {

    const AllPosts = use(postPromise);
    console.log(AllPosts);
    return (
        <div>
            <h1>All post: {AllPosts.length}</h1>
        </div>
    );
};

export default AllPosts;