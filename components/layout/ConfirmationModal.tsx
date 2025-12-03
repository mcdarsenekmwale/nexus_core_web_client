'use client';

import { useState, useEffect } from 'react';

interface ConfirmationModalProps {
  show: boolean;
  type?: 'success' | 'warning' | 'danger' | 'info' | 'primary';
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => Promise<void> | void;
  onCancel: () => void;
  loading?: boolean;
  destructive?: boolean;
  icon?: string;
  showInput?: boolean;
  inputLabel?: string;
  inputPlaceholder?: string;
  inputValue?: string;
  onInputChange?: (value: string) => void;
  inputType?: 'text' | 'password' | 'email' | 'number';
  showCheckbox?: boolean;
  checkboxLabel?: string;
  checkboxValue?: boolean;
  onCheckboxChange?: (checked: boolean) => void;
  showActions?: boolean;
  customActions?: React.ReactNode;
}

export default function ConfirmationModal({
  show,
  type = 'warning',
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
  loading = false,
  destructive = false,
  icon,
  showInput = false,
  inputLabel,
  inputPlaceholder,
  inputValue = '',
  onInputChange,
  inputType = 'text',
  showCheckbox = false,
  checkboxLabel,
  checkboxValue = false,
  onCheckboxChange,
  showActions = true,
  customActions
}: ConfirmationModalProps) {
  const [localInputValue, setLocalInputValue] = useState(inputValue);
  const [localCheckboxValue, setLocalCheckboxValue] = useState(checkboxValue);

  // Reset local state when modal closes
  useEffect(() => {
    if (!show) {
      setLocalInputValue('');
      setLocalCheckboxValue(false);
    }
  }, [show]);

  // Update local state when props change
  useEffect(() => {
    setLocalInputValue(inputValue);
  }, [inputValue]);

  useEffect(() => {
    setLocalCheckboxValue(checkboxValue);
  }, [checkboxValue]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocalInputValue(value);
    onInputChange?.(value);
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setLocalCheckboxValue(checked);
    onCheckboxChange?.(checked);
  };

  const handleConfirm = async () => {
    await onConfirm();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onCancel();
    }
    if (e.key === 'Enter' && !showInput) {
      handleConfirm();
    }
  };

  const typeConfig = {
    success: {
      icon: 'bi-check-circle',
      color: 'success',
      bgColor: 'bg-success-subtle',
      textColor: 'text-success',
      borderColor: 'border-success',
      glow: 'success-glow'
    },
    warning: {
      icon: 'bi-exclamation-triangle',
      color: 'warning',
      bgColor: 'bg-warning-subtle',
      textColor: 'text-warning',
      borderColor: 'border-warning',
      glow: 'warning-glow'
    },
    danger: {
      icon: 'bi-x-circle',
      color: 'danger',
      bgColor: 'bg-danger-subtle',
      textColor: 'text-danger',
      borderColor: 'border-danger',
      glow: 'danger-glow'
    },
    info: {
      icon: 'bi-info-circle',
      color: 'info',
      bgColor: 'bg-info-subtle',
      textColor: 'text-info',
      borderColor: 'border-info',
      glow: 'info-glow'
    },
    primary: {
      icon: 'bi-question-circle',
      color: 'primary',
      bgColor: 'bg-primary-subtle',
      textColor: 'text-primary',
      borderColor: 'border-primary',
      glow: 'primary-glow'
    }
  };

  const config = typeConfig[type];
  const modalIcon = icon || config.icon;

  if (!show) return null;

  return (
    <div 
      className="modal modal-backdrop show" 
      style={{ 
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(4px)'
      }}
      onKeyDown={handleKeyDown}
      tabIndex={-1}
    >
      <div className="modal-dialog modal-dialog-centered modal-sm">
        <div className={`modal-content confirmation-modal ${config.glow}`}>
          {/* Modal Header */}
          <div className="modal-header border-0 pb-0">
            <div className="w-100">
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className={`modal-icon ${config.bgColor} ${config.textColor}`}>
                  <i className={`bi ${modalIcon}`}></i>
                </div>
                <div>
                  <h5 className="modal-title text-body mb-1">{title}</h5>
                  <div className="text-muted text-xs">{message}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Modal Body */}
          <div className="modal-body pt-2">
            {/* Input Field */}
            {showInput && inputLabel && (
              <div className="mb-3">
                <label className="form-label text-xs text-muted mb-1">
                  {inputLabel}
                </label>
                <input
                  type={inputType}
                  className="form-control form-control-sm"
                  placeholder={inputPlaceholder}
                  value={localInputValue}
                  onChange={handleInputChange}
                  autoFocus
                  disabled={loading}
                />
              </div>
            )}

            {/* Checkbox */}
            {showCheckbox && checkboxLabel && (
              <div className="mb-3">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={localCheckboxValue}
                    onChange={handleCheckboxChange}
                    id="confirmationCheckbox"
                    disabled={loading}
                  />
                  <label 
                    className="form-check-label text-xs text-muted" 
                    htmlFor="confirmationCheckbox"
                  >
                    {checkboxLabel}
                  </label>
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="modal-footer border-0 pt-0">
            {customActions ? (
              customActions
            ) : showActions ? (
              <div className="w-100">
                <div className="d-flex gap-2">
                  <button
                    type="button"
                    className="btn btn-outline-secondary flex-grow-1"
                    onClick={onCancel}
                    disabled={loading}
                  >
                    {cancelText}
                  </button>
                  <button
                    type="button"
                    className={`btn flex-grow-1 ${
                      destructive ? 'btn-danger' : `btn-${config.color}`
                    }`}
                    onClick={handleConfirm}
                    disabled={loading || (showCheckbox && !localCheckboxValue)}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Processing...
                      </>
                    ) : (
                      confirmText
                    )}
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          {/* Decorative Elements */}
          <div className="modal-decoration">
            <div className={`decoration-circle ${config.bgColor}`}></div>
            <div className={`decoration-line ${config.bgColor}`}></div>
          </div>
        </div>
      </div>

      {/* Close on backdrop click */}
      <div 
        className="modal-backdrop" 
        onClick={onCancel}
        style={{ cursor: 'pointer' }}
      ></div>
    </div>
  );
}