'use client';

import { useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import Link from 'next/link';
import { AssetRequest, RequestStatus } from '../../../types/Asset';
import RequestStats from '../../../components/requests/RequestStats';
import RequestFilters from '../../../components/requests/RequestFilters';
import RequestCard from '../../../components/requests/RequestCard';
import { RequestRow } from '../../../components/requests/RequestRow';

export default function AssetRequestsPage() {
  const { user } = useUser();
  const [requests, setRequests] = useState<AssetRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<RequestStatus | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const fetchRequests = async (statusFilter: RequestStatus | 'all' = 'all', pageNum: number = 1) => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams({
        page: pageNum.toString(),
        limit: '12'
      });

      if (statusFilter !== 'all') {
        queryParams.append('status', statusFilter);
      }

      if (searchTerm) {
        queryParams.append('search', searchTerm);
      }

      const role = user?.publicMetadata?.role as any;

      // If user is not admin/manager, only show their requests
      if (!role?.includes('admin') && !role?.includes('manager')) {
        queryParams.append('userId', user?.id || '');
      }

      const response = await fetch(`/api/assets/requests?${queryParams}`);
      
      if (response.ok) {
        const data = await response.json();
        setRequests(data.requests);
        setTotal(data.total);
      } else {
        console.error('Failed to fetch requests');
      }
    } catch (error) {
      console.error('Error fetching requests:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchRequests(filter, page);
    }
  }, [user, filter, page, searchTerm]);

  const role = user?.publicMetadata?.role as any;
  const canApprove = role?.includes('admin') || 
                    role?.includes('manager') ||
                    role?.includes('it_admin');

  const totalPages = Math.ceil(total / 12);

  return (
    <div className="asset-requests-page nexus-core-app">
      <div className="min-h-screen bg-light">
        <div className="container-fluid py-4">
          {/* Header */}
          <div className="row mb-4">
            <div className="col-12">
              <div className="modern-card">
                <div className="card-body py-4">
                  <div className="row align-items-center">
                    <div className="col-lg-5">
                      <div className="d-flex align-items-center">
                        <div className="me-3">
                          <div className="icon-wrapper bg-primary-gradient rounded-3 p-3 py-2">
                            <i className="bi bi-box-seam text-white fs-4"></i>
                          </div>
                        </div>
                        <div>
                          <h1 className="h4 mb-1 text-body">Asset Requests</h1>
                          <p className="text-muted mb-0 text-sm">
                            Manage and track asset requests across your organization
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-7 mt-3 mt-lg-0">
                      <div className="d-flex justify-content-lg-end align-items-center gap-3">
                        <div className="search-box position-relative w-100" style={{maxWidth: '300px'}}>
                          <i className="ps-2 bi bi-search position-absolute top-50 start-3 translate-middle-y text-muted"></i>
                          <input
                            type="text"
                            className="form-control form-control-sm ps-5"
                            placeholder="Search requests..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                          />
                        </div>
                        <div className="btn-group" role="group">
                          <button
                            type="button"
                            className={`btn btn-sm ${viewMode === 'grid' ? 'btn-primary' : 'btn-outline-primary'}`}
                            onClick={() => setViewMode('grid')}
                          >
                            <i className="bi bi-grid"></i>
                          </button>
                          <button
                            type="button"
                            className={`btn btn-sm ${viewMode === 'list' ? 'btn-primary' : 'btn-outline-primary'}`}
                            onClick={() => setViewMode('list')}
                          >
                            <i className="bi bi-list"></i>
                          </button>
                        </div>
                        <Link href="/requests/new" className="btn btn-primary btn-sm d-flex align-items-center">
                          <i className="bi bi-plus-circle me-2"></i>
                          New Request
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Overview */}
          <RequestStats filter={filter} />

          {/* Filters */}
          <RequestFilters 
            filter={filter}
            setFilter={setFilter}
            onRefresh={() => fetchRequests(filter, page)}
          />

          {/* Requests Content */}
          <div className="row mb-4">
            <div className="col-12">
              <div className={` modern-card `}>
                <div className="card-header border-bottom">
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="card-title mb-0 text-body">
                      <i className="bi bi-list-check me-2"></i>
                      Asset Requests
                    </h5>
                    <div className="text-muted text-sm">
                      {total} total • {filter === 'all' ? 'All statuses' : filter.replace('_', ' ')}
                    </div>
                  </div>
                </div>
                <div className={`card-body  pb-0 ${viewMode =='grid'?'px-4': 'px-0'}`}>
                  {loading ? (
                    <div className="text-center py-5">
                      <div className="spinner-border text-primary mb-3" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                      <div className="text-muted">Loading requests...</div>
                    </div>
                  ) : requests.length === 0 ? (
                    <div className="text-center py-5">
                      <div className="empty-state-icon mb-4">
                        <i className="bi bi-inbox text-muted" style={{fontSize: '4rem'}}></i>
                      </div>
                      <h5 className="text-body mb-2">No requests found</h5>
                      <p className="text-muted text-sm mb-4">
                        {searchTerm 
                          ? `No results found for "${searchTerm}"`
                          : filter === 'all' 
                            ? "You haven't made any asset requests yet." 
                            : `No ${filter.replace('_', ' ')} requests found.`
                        }
                      </p>
                      <div className="d-flex justify-content-center gap-2">
                        {searchTerm && (
                          <button 
                            className="btn btn-outline-secondary btn-sm"
                            onClick={() => setSearchTerm('')}
                          >
                            Clear Search
                          </button>
                        )}
                        <Link href="/requests/new" className="btn btn-primary btn-sm">
                          <i className="bi bi-plus-circle me-2"></i>
                          Create Request
                        </Link>
                      </div>
                    </div>
                  ) : viewMode === 'grid' ? (
                    <div className="row g-3">
                      {requests.map((request) => (
                        <div key={request.id} className="col-xl-4 col-lg-6 col-md-6">
                          <RequestCard 
                            request={request}
                            canApprove={canApprove}
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className={`modern-table table-responsive ${viewMode == 'list'?'rounded-0':''}`}>
                      <table className="table table-hover mb-0">
                        <thead className="bg-table-header">
                          <tr>
                            <th className="text-xs text-muted py-3 ps-3">Request #</th>
                            <th className="text-xs text-muted py-3">Asset Type</th>
                            <th className="text-xs text-muted py-3">Quantity</th>
                            <th className="text-xs text-muted py-3">Urgency</th>
                            <th className="text-xs text-muted py-3">Status</th>
                            <th className="text-xs text-muted py-3">Requested</th>
                            <th className="text-xs text-muted py-3 pe-3">Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {requests.map((request) => (
                            <RequestRow 
                              key={request.id}
                              request={request}
                              canApprove={canApprove}
                            />
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Pagination */}
          {total > 12 && (
            <div className="row">
              <div className="col-12">
                <div className="modern-card">
                  <div className="card-body py-3">
                    <div className="d-flex justify-content-between align-items-center">
                      <div className="text-muted text-sm">
                        Showing {(page - 1) * 12 + 1} to {Math.min(page * 12, total)} of {total} requests
                      </div>
                      <nav>
                        <ul className="pagination pagination-sm mb-0">
                          <li className={`page-item ${page === 1 ? 'disabled' : ''}`}>
                            <button 
                              className="page-link"
                              onClick={() => setPage(page - 1)}
                              disabled={page === 1}
                            >
                              <i className="bi bi-chevron-left"></i>
                            </button>
                          </li>
                          
                          {/* Show limited page numbers */}
                          {(() => {
                            const pages = [];
                            const maxVisible = 5;
                            let start = Math.max(1, page - 2);
                            let end = Math.min(totalPages, start + maxVisible - 1);
                            
                            if (end - start < maxVisible - 1) {
                              start = Math.max(1, end - maxVisible + 1);
                            }

                            for (let i = start; i <= end; i++) {
                              pages.push(
                                <li key={i} className={`page-item ${page === i ? 'active' : ''}`}>
                                  <button 
                                    className="page-link"
                                    onClick={() => setPage(i)}
                                  >
                                    {i}
                                  </button>
                                </li>
                              );
                            }

                            return pages;
                          })()}
                          
                          <li className={`page-item ${page >= totalPages ? 'disabled' : ''}`}>
                            <button 
                              className="page-link"
                              onClick={() => setPage(page + 1)}
                              disabled={page >= totalPages}
                            >
                              <i className="bi bi-chevron-right"></i>
                            </button>
                          </li>
                        </ul>
                      </nav>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
