import { create } from 'zustand'

interface PostProps {
  id: number;
  title: string;
  body: string;
  reactions: {
    likes: number;
    dislikes: number;
  };
  userId: number;
}

interface ResponseProps {
  posts: PostProps[]
}

type PostStore = {
  searchTerm: string;
  posts: PostProps[];
  filteredPosts: PostProps[];
  fetchPosts: () => Promise<void>;
  setFilteredPosts: (term: string) => void;
}; 

export const usePostStore = create<PostStore>((set) => ({
  searchTerm: '',
  posts: [],
  filteredPosts: [],
  fetchPosts: async () => {
    const response = await fetch('https://dummyjson.com/posts')
    const data: ResponseProps = await response.json()
    set({ posts: data.posts, filteredPosts: data.posts });
  },
  setFilteredPosts: (term: string) => set((state) => ({
    searchTerm: term,
    filteredPosts: state.posts.filter(post => 
      post.title.toLowerCase().includes(term.toLowerCase())
    )
  }))
}));