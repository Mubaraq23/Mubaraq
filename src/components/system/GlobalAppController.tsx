import React, { useEffect } from 'react';
import { useAppStore } from '../../store/useAppStore';

export const GlobalAppController = () => {
  const { queues, updateQueueStatus } = useAppStore();

  useEffect(() => {
    // Auto-complete queues logic: 5 minutes = 300,000 ms
    const AUTO_COMPLETE_DELAY = 5 * 60 * 1000;

    const interval = setInterval(() => {
      const now = Date.now();
      queues.forEach(q => {
        if (q.status === 'In Progress' && q.updatedAt) {
          if (now - q.updatedAt > AUTO_COMPLETE_DELAY) {
            updateQueueStatus(q.id, 'Completed');
            console.log(`Auto-completed queue ${q.id} for patient ${q.patientName}`);
          }
        }
      });
    }, 10000); // Check every 10 seconds

    return () => clearInterval(interval);
  }, [queues, updateQueueStatus]);

  return null; // This component doesn't render anything
};
