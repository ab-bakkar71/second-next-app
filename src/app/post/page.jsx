import { Suspense } from "react";
import AllPosts from "../components/AllPosts";



const PostPage = () => {

    const postPromise = fetch('https://jsonplaceholder.typicode.com/posts')
    .then(rec => rec.json());



    return (
        <div>
            <Suspense fallback={<div>LOOOOOOOOOOO</div>}>
                <AllPosts postPromise={postPromise}></AllPosts>
            </Suspense>
        </div>
    );
};

export default PostPage;