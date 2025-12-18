import { useState } from 'react';

const useSearch = (initial = '') => {
  const [query, setQuery] = useState(initial);
  return { query, setQuery };
};

export default useSearch;
