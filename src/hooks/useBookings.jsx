import { useState, useEffect } from 'react';

const useBookings = (initial = []) => {
  const [bookings, setBookings] = useState(initial);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // placeholder: fetch bookings if needed
  }, []);

  return { bookings, setBookings, isLoading };
};

export default useBookings;
