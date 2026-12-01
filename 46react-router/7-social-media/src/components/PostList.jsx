import { useContext, useEffect, useState, } from 'react';
import Post from './Post.jsx'
import { PostList as PostListData } from '../store/post-list-store.jsx';
import WelcomeMessage from "./WelcomeMessage.jsx"
import LoadingSpinner from './LoadingSpinner.jsx';


const PostList = () => {
  const { postList, addInitilPosts } = useContext(PostListData)
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    setFetching(true);

    const controller = new AbortController();
    const signal = controller.signal
    fetch('https://dummyjson.com/posts', { signal })
      .then(res => res.json())
      .then(data => {
        addInitilPosts(data.posts)
        setFetching(false)
      });

    return () => {
      console.log('Cleaning up useEffect');
      controller.abort();
    }
  }, [])

  //By using useEffect we can avoid the dependency from creatng a seperate button for server call


  return <>
    {fetching && <LoadingSpinner />}
    {!fetching && postList.length === 0 && <WelcomeMessage />}
    {!fetching && postList.map((post) => <Post key={post.id} post={post} />)}
  </>
}

export default PostList;