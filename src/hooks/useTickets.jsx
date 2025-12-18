import { useState, useEffect } from 'react';

const useTickets = (initial = []) => {
  const [tickets, setTickets] = useState(initial);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // placeholder: fetch tickets if needed
  }, []);

  return { tickets, setTickets, isLoading };
};

export default useTickets;
