import { useState } from "react";
import { apiClient } from "../api-client";
import { User } from "../../types/User";
import { useToast } from "../../components/toasts/ToastContainer";

interface AssignProps{
    onRefresh: () => void;
}

export const useAssign = (
  props ?: AssignProps

) =>{
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [currentAssignee, setCurrentAssignee] = useState<User | null>(null); // You'd fetch this

    //
    const {showToast} = useToast();
   
    const handleAssign = async (
        assigneeId: string | null, 
        departmentId: string, 
        ticketId: string
    ) => {
       try {
         const updates = {
           assignedTo: assigneeId,
           assignedDepartment: departmentId
         };
         
         const response = await apiClient.updateTicket(ticketId, updates);
         
         // Update local state or refresh the ticket
         props.onRefresh();
         
         // Show success message
         showToast({
            title: 'Ticket Assigned',
            message: `The ticket has been assigned to Sarah Johnson in IT Support.`,
            type: 'info',
            date: new Date().toISOString(),
            delay: 3000 // 3 seconds
          });
       } catch (error) {
         showToast({
            title: 'Error',
            message: 'Failed to assign ticket. Please try again.',
            type: 'error',
            date: new Date().toISOString(),
            autoHide: false // Manual close required
          });
         throw error;
       }
     };


     return {
        handleAssign,
        currentAssignee,
        setCurrentAssignee,
        showAssignModal,
        setShowAssignModal
     }
}