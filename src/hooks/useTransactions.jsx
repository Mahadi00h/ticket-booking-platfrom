import { useState, useEffect } from 'react';

const useTransactions = (initial = []) => {
  const [transactions, setTransactions] = useState(initial);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // placeholder: actual implementation should fetch transactions
  }, []);

  return { transactions, setTransactions, isLoading };
};

export default useTransactions;
