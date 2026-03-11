
import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SearchBar = ({ data }) => {
  const [input, setInput] = useState(data ? data : '');
  const navigate = useNavigate();//https://reactrouter.com/api/hooks/useNavigate

  const onSearchHandler = (e) => {
    e.preventDefault();
    if (input.trim()) {
      navigate('/course-list/' + input);
    } else {
      navigate('/course-list');
    }
  };

  return (
    <form 
      onSubmit={onSearchHandler} 
      className='max-w-xl w-full mx-auto  md:h-14 h-12 flex items-center bg-white border border-gray-300 rounded'
    >
      <div className='flex items-center gap-2 px-3 w-full'>
        <Search className='text-gray-500' size={20} />
        <input
          onChange={(e) => setInput(e.target.value)}
          value={input}
          type="text"
          placeholder='Search for courses'
          className='w-full h-full outline-none text-gray-500/80'
        />
      </div>
      <button 
        type='submit' 
        className='bg-blue-600 rounded text-white md:px-10 px-7 md:py-3 py-2 mx-1'
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;