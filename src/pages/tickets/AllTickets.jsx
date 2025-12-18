import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { HiTicket } from 'react-icons/hi';
import { useAxiosSecure } from '../../hooks';
import { Container, Pagination, Spinner, EmptyState } from '../../components/common';
import {
  TicketGrid,
  TicketFilters,
  TicketSearch,
} from '../../components/tickets';
import { buildQueryString, removeEmptyValues } from '../../utils/helpers';

const AllTickets = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const axiosSecure = useAxiosSecure();

  // Parse initial filters from URL
  const initialFilters = {
    from: searchParams.get('from') || '',
    to: searchParams.get('to') || '',
    transportType: searchParams.get('type') || '',
    sort: searchParams.get('sort') || 'newest',
    search: searchParams.get('search') || '',
    page: parseInt(searchParams.get('page')) || 1,
    limit: parseInt(searchParams.get('limit')) || 9,
  };

  const [filters, setFilters] = useState(initialFilters);

  // Update URL when filters change
  useEffect(() => {
    const params = removeEmptyValues({
      from: filters.from,
      to: filters.to,
      type: filters.transportType,
      sort: filters.sort !== 'newest' ? filters.sort : '',
      search: filters.search,
      page: filters.page !== 1 ? filters.page : '',
    });
    setSearchParams(params);
  }, [filters, setSearchParams]);

  // Fetch tickets
  const { data, isLoading, isError } = useQuery({
    queryKey: ['tickets', filters],
    queryFn: async () => {
      const queryParams = buildQueryString({
        from: filters.from,
        to: filters.to,
        transportType: filters.transportType,
        sort: filters.sort,
        search: filters.search,
        page: filters.page,
        limit: filters.limit,
      });
      const response = await axiosSecure.get(`/tickets?${queryParams}`);
      return response.data;
    },
  });

  const tickets = data?.data || [];
  const pagination = data?.pagination || { total: 0, pages: 1 };

  // Handle filter changes
  const handleFilterChange = useCallback((newFilters) => {
    setFilters((prev) => ({
      ...prev,
      ...newFilters,
      page: 1, // Reset to first page on filter change
    }));
  }, []);

  // Handle search
  const handleSearch = useCallback((searchTerm) => {
    setFilters((prev) => ({
      ...prev,
      search: searchTerm,
      page: 1,
    }));
  }, []);

  // Handle page change
  const handlePageChange = useCallback((page) => {
    setFilters((prev) => ({
      ...prev,
      page,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Clear all filters
  const handleClearFilters = useCallback(() => {
    setFilters({
      from: '',
      to: '',
      transportType: '',
      sort: 'newest',
      search: '',
      page: 1,
      limit: 9,
    });
  }, []);

  return (
    <div className="py-8 md:py-12 min-h-screen bg-base-200">
      <Container>
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-base-content font-heading mb-2">
            All Tickets
          </h1>
          <p className="text-base-content/60">
            Find and book tickets for your next journey
          </p>
        </div>

        {/* Search & Filters */}
        <div className="space-y-4 mb-8">
          {/* Search */}
          <TicketSearch
            onSearch={handleSearch}
            placeholder="Search by title, route..."
            className="max-w-md"
          />

          {/* Filters */}
          <TicketFilters
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
          />
        </div>

        {/* Results Count */}
        {!isLoading && (
          <div className="mb-6">
            <p className="text-sm text-base-content/60">
              Showing {tickets.length} of {pagination.total} tickets
            </p>
          </div>
        )}

        {/* Tickets Grid */}
        {isError ? (
          <EmptyState
            icon={<HiTicket className="w-16 h-16" />}
            title="Failed to load tickets"
            description="Something went wrong. Please try again later."
            action
            actionLabel="Retry"
            onAction={() => window.location.reload()}
          />
        ) : (
          <TicketGrid tickets={tickets} isLoading={isLoading} />
        )}

        {/* Pagination */}
        {!isLoading && pagination.pages > 1 && (
          <div className="mt-8 flex justify-center">
            <Pagination
              currentPage={filters.page}
              totalPages={pagination.pages}
              onPageChange={handlePageChange}
            />
          </div>
        )}
      </Container>
    </div>
  );
};

export default AllTickets;