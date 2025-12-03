'use client';

import { useState } from 'react';
import { TicketComment } from '../../types/Ticket';


interface TicketCommentsProps {
  ticketId: string;
}

export default function TicketComments({ ticketId }: TicketCommentsProps) {
  const [comments, setComments] = useState<TicketComment[]>([
    {
      id: '1',
      user: 'John Doe',
      content: 'I\'ve looked into this issue and it appears to be related to the recent update. Can you provide more details about when this started happening?',
      timestamp: new Date().toISOString(),
      isInternal: false
    },
    {
      id: '2',
      user: 'Support Team',
      content: 'Internal note: Issue escalated to development team for further investigation.',
      timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      isInternal: true
    }
  ]);
  
  const [newComment, setNewComment] = useState('');
  const [isInternal, setIsInternal] = useState(false);

  const addComment = () => {
    if (!newComment.trim()) return;

    const comment: TicketComment = {
      id: Date.now().toString(),
      user: 'You',
      content: newComment,
      timestamp: new Date().toISOString(),
      isInternal
    };

    setComments([comment, ...comments]);
    setNewComment('');
    setIsInternal(false);
  };

  return (
    <div>
      {/* Add Comment */}
      <div className="modern-card mb-4">
        <div className="card-body">
          <h6 className="card-title mb-3">Add Comment</h6>
          <div className="mb-3">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Type your comment here..."
              className="form-control"
              rows={4}
            />
          </div>
          <div className="d-flex justify-content-between align-items-center">
            <div className="form-check">
              <input
                type="checkbox"
                className="form-check-input"
                id="internalNote"
                checked={isInternal}
                onChange={(e) => setIsInternal(e.target.checked)}
              />
              <label className="form-check-label small text-muted" htmlFor="internalNote">
                Internal note (visible to team only)
              </label>
            </div>
            <button 
              onClick={addComment}
              disabled={!newComment.trim()}
              className="btn btn-primary"
            >
              <i className="bi bi-send me-2"></i>
              Add Comment
            </button>
          </div>
        </div>
      </div>

      {/* Comments List */}
      <div className="comments-section">
        <h6 className="text-dark mb-3">
          <i className="bi bi-chat-dots text-primary me-2"></i>
          Comments ({comments.length})
        </h6>
        
        {comments.map((comment) => (
          <div 
            key={comment.id} 
            className={`comment-card ${comment.isInternal ? 'internal' : ''}`}
          >
            <div className="comment-header">
              <div className="comment-user">
                <div className="user-avatar">
                  {comment.user.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="user-name">{comment.user}</div>
                  <div className="comment-time">
                    {new Date(comment.timestamp).toLocaleString()}
                  </div>
                </div>
              </div>
              {comment.isInternal && (
                <span className="badge badge-warning">
                  <i className="bi bi-eye-slash me-1"></i>
                  Internal
                </span>
              )}
            </div>
            
            <div className="comment-content">
              {comment.content}
            </div>
            
            <div className="comment-actions">
              <button className="btn btn-sm btn-outline-secondary">
                <i className="bi bi-reply me-1"></i>
                Reply
              </button>
              <button className="btn btn-sm btn-outline-secondary">
                <i className="bi bi-flag me-1"></i>
                Report
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}