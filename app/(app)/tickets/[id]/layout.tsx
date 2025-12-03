import { Metadata } from 'next';
import { apiClient } from '../../../../lib/api-client';

interface LayoutProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  try {
    const { id } = await params;
    // You might need to fetch ticket data here or use a different approach
    const response = await apiClient.getTicket(id);
    const ticket = response.data;

    return {
        title: `${ticket.title} - NexusCore`,
        description: `Ticket details: ${ticket.description?.substring(0, 100)}...`,
    };
  } catch (error) {
    return {
      title: 'Ticket Not Found - NexusCore',
      description: 'The requested ticket could not be found.',
    };
  }
}

export default function TicketLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}