'use client';

import { use, useEffect } from 'react';
import { LikeButton, DislikeButton } from '../components/buttons'
import { usePostStore } from "@/store/posts";

export default function Home() {

  const { filteredPosts, fetchPosts } = usePostStore();

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div>
      <h1 className='text-center mt-5 mb-2 font-bold text-3x1'> Todos os posts </h1>

      <div className='flex flex-col gap-4 mx-2'>

        {filteredPosts.map(item => (
          <div key={item.id} className='text-gray-950 bg-gray-200 p-4 rounded-md'>
            <h2 className='font-bold underline'>{item.title}</h2>
            <p className='mt-5'>{item.body}</p>
            <div className='flex gap-5 mt-5'>
              <LikeButton likes={item.reactions.likes}/>
              <DislikeButton dislikes={item.reactions.dislikes}/>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
}
