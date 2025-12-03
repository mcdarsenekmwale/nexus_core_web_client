'use client';

import { notFound } from 'next/navigation';
import { apiClient } from '../../../../lib/api-client';
import React from 'react';
import TicketDetailsClient from './TicketDetailsClient';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function TicketDetailsPage({ params }: PageProps) {
  // Use React.use() to unwrap the params promise
  const { id } = React.use(params);
  const [ticket, setTicket] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    async function fetchTicket() {
      try {
        const response = await apiClient.getTicket(id);
        setTicket(response.data);
      } catch (error) {
        console.error('Failed to fetch ticket:', error);
        notFound();
      } finally {
        setLoading(false);
      }
    }

    fetchTicket();
  }, [id]);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <div className="text-muted">Loading ticket...</div>
        </div>
      </div>
    );
  }

  if (!ticket) {
    notFound();
  }

  return <TicketDetailsClient initialTicket={ticket} />;
}