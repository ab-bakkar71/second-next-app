import React from 'react';

const ToDosPages = async() => {

    const rsc = await fetch('https://jsonplaceholder.typicode.com/todos')
    const todo = await rsc.json();
    

    return (
        <div>
            <h2>To-dos: {todo.length}</h2>
        </div>
    );
};

export default ToDosPages;