'use client';

import { useState, useCallback } from 'react';
import ConfirmationModal from '../../components/layout/ConfirmationModal';

interface ConfirmationOptions {
  type?: 'success' | 'warning' | 'danger' | 'info' | 'primary';
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  destructive?: boolean;
  icon?: string;
  showInput?: boolean;
  inputLabel?: string;
  inputPlaceholder?: string;
  inputType?: 'text' | 'password' | 'email' | 'number';
  showCheckbox?: boolean;
  checkboxLabel?: string;
  showActions?: boolean;
  customActions?: React.ReactNode;
}

interface ConfirmationState extends ConfirmationOptions {
  isOpen: boolean;
  resolve?: (value: boolean | string) => void;
  inputValue?: string;
  checkboxValue?: boolean;
}

export function useConfirmation() {
  const [state, setState] = useState<ConfirmationState>({
    isOpen: false,
    title: '',
    message: '',
    type: 'warning'
  });

  const confirm = useCallback((options: ConfirmationOptions): Promise<boolean | string> => {
    return new Promise((resolve) => {
      setState({
        ...options,
        isOpen: true,
        resolve: resolve
      });
    });
  }, []);

  const handleConfirm = async () => {
    const result = state.showInput ? state.inputValue || '' : true;
    state.resolve?.(result);
    setState(prev => ({ ...prev, isOpen: false }));
  };

  const handleCancel = () => {
    const result = state.showInput ? '' : false;
    state.resolve?.(result);
    setState(prev => ({ ...prev, isOpen: false }));
  };

  const handleInputChange = (value: string) => {
    setState(prev => ({ ...prev, inputValue: value }));
  };

  const handleCheckboxChange = (checked: boolean) => {
    setState(prev => ({ ...prev, checkboxValue: checked }));
  };

  const ConfirmationDialog = () => (
    <ConfirmationModal
      show={state.isOpen}
      type={state.type}
      title={state.title}
      message={state.message}
      confirmText={state.confirmText}
      cancelText={state.cancelText}
      onConfirm={handleConfirm}
      onCancel={handleCancel}
      destructive={state.destructive}
      icon={state.icon}
      showInput={state.showInput}
      inputLabel={state.inputLabel}
      inputPlaceholder={state.inputPlaceholder}
      inputValue={state.inputValue || ''}
      onInputChange={handleInputChange}
      inputType={state.inputType}
      showCheckbox={state.showCheckbox}
      checkboxLabel={state.checkboxLabel}
      checkboxValue={state.checkboxValue || false}
      onCheckboxChange={handleCheckboxChange}
      showActions={state.showActions}
      customActions={state.customActions}
    />
  );

  return {
    confirm,
    ConfirmationDialog
  };
}

// Pre-configured confirmation hooks for common use cases
export function useDeleteConfirmation() {
  const { confirm, ConfirmationDialog } = useConfirmation();

  const confirmDelete = (itemName: string) => {
    return confirm({
      type: 'danger',
      title: 'Delete Confirmation',
      message: `Are you sure you want to delete "${itemName}"? This action cannot be undone.`,
      confirmText: 'Delete',
      cancelText: 'Cancel',
      destructive: true,
      icon: 'bi-trash'
    });
  };

  return {
    confirmDelete,
    DeleteConfirmationDialog: ConfirmationDialog
  };
}

export function useSaveConfirmation() {
  const { confirm, ConfirmationDialog } = useConfirmation();

  const confirmSave = (message?: string) => {
    return confirm({
      type: 'primary',
      title: 'Save Changes',
      message: message || 'Are you sure you want to save these changes?',
      confirmText: 'Save',
      cancelText: 'Cancel',
      icon: 'bi-save'
    });
  };

  return {
    confirmSave,
    SaveConfirmationDialog: ConfirmationDialog
  };
}

export function useLogoutConfirmation() {
  const { confirm, ConfirmationDialog } = useConfirmation();

  const confirmLogout = () => {
    return confirm({
      type: 'warning',
      title: 'Logout',
      message: 'Are you sure you want to logout? Any unsaved changes will be lost.',
      confirmText: 'Logout',
      cancelText: 'Cancel',
      icon: 'bi-box-arrow-right'
    });
  };

  return {
    confirmLogout,
    LogoutConfirmationDialog: ConfirmationDialog
  };
}

export function usePasswordConfirmation() {
  const { confirm, ConfirmationDialog } = useConfirmation();

  const confirmWithPassword = () => {
    return confirm({
      type: 'warning',
      title: 'Security Verification',
      message: 'Please confirm your password to continue.',
      confirmText: 'Verify',
      cancelText: 'Cancel',
      showInput: true,
      inputLabel: 'Password',
      inputPlaceholder: 'Enter your password',
      inputType: 'password',
      icon: 'bi-shield-lock'
    });
  };

  return {
    confirmWithPassword,
    PasswordConfirmationDialog: ConfirmationDialog
  };
}

//
export function useResetConfirmation() {
    const {confirm, ConfirmationDialog} = useConfirmation();

    const confirmWithReset = ()=>{
        return confirm({
            type:"warning",
            title:"Confirm for the changes",
            message:"Are you sure you want to reset all changes?",
            confirmText:"Confirm",
            cancelText:"Cancel",
            destructive:true,
            icon:"bi-x-diamond-fill"
        })
    }

    return {
        confirmWithReset,
        ResetConfirmationDialog : ConfirmationDialog
    }
}

export function useCustomConfirmation() {
    const {confirm, ConfirmationDialog} = useConfirmation();

    const confirmCustom= (title?:string, message?: string, icon?:string)=>{
        return confirm({
            type:"warning",
            title: title,
            message:message,
            confirmText:"Confirm",
            cancelText:"Cancel",
            destructive:true,
            icon:icon
        })
    }

    return {
        confirmCustom,
        CustomConfirmationDialog : ConfirmationDialog
    }
}