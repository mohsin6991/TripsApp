import { ContractDetails } from '../types';

// Mock API endpoint
const API_BASE_URL = 'https://api.routesync.sa/v1';

export const ApiService = {
  /**
   * Posts the contract details to the backend.
   */
  createContract: async (contract: ContractDetails): Promise<{ success: boolean; id?: string; message?: string }> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    console.log('Posting contract payload:', JSON.stringify(contract, null, 2));

    // In a real app, this would be a fetch call:
    /*
    try {
      const response = await fetch(`${API_BASE_URL}/contracts`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': 'Bearer ...' // Token from auth state
        },
        body: JSON.stringify(contract),
      });
      if (!response.ok) throw new Error('Failed to create contract');
      return await response.json();
    } catch (error) {
      console.error(error);
      throw error;
    }
    */

    // Mock success response
    return {
      success: true,
      id: `cnt_${Math.random().toString(36).substr(2, 9)}`,
      message: 'Contract request submitted successfully'
    };
  }
};