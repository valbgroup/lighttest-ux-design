import { supabase } from "@/integrations/supabase/client";
import { API_BASE_URL } from "./config";

export interface Test {
  id: number;
  title: string;
  status: string;
  createdBy: string;
  lastUpdated: string;
  questions: number;
  archived: boolean;
  category?: "standard" | "recruitment";
  antifraud?: boolean;
}

function normalizeTestStatus(status?: string): string {
  const s = (status || '').toLowerCase();
  if (s === 'draft' || s === 'published' || s === 'archived') return s;
  if (s === 'active' || s === 'activated') return 'published';
  if (s === 'inactive') return 'draft';
  return 'draft';
}

// GET /tests - Get all tests with optional category filter
export async function getTests(category?: "standard" | "recruitment"): Promise<Test[]> {
  try {
    const token = localStorage.getItem('accessToken');
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    
    const response = await fetch(`${API_BASE_URL}/tests?${params.toString()}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return result.data?.tests || [];
  } catch (error) {
    console.error('Error fetching tests:', error);
    return [];
  }
}

// GET /tests/:id - Get test by ID
export async function getTestById(id: number): Promise<Test | null> {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await fetch(`${API_BASE_URL}/tests/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error('Error fetching test:', error);
    return null;
  }
}

// POST /tests - Create new test
export async function createTest(test: Partial<Test>): Promise<Test | null> {
  try {
    const token = localStorage.getItem('accessToken');
    
    // Debug: Log token and data
    console.log('Token:', token ? 'Present' : 'Missing');
    console.log('Creating test with data:', JSON.stringify(test, null, 2));
    
    if (!token) {
      console.error('No authentication token found');
      throw new Error('No authentication token');
    }
    
    const normalizedData = {
      ...test,
      status: normalizeTestStatus(test.status),
    };
    console.log('Normalized test data:', JSON.stringify(normalizedData, null, 2));
    
    const response = await fetch(`${API_BASE_URL}/tests`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(normalizedData),
    });

    console.log('Response status:', response.status);

    if (!response.ok) {
      // Try to get more details from the response
      const errorText = await response.text();
      console.error('Backend error response:', errorText);
      throw new Error(`HTTP error! status: ${response.status}, details: ${errorText}`);
    }

    const result = await response.json();
    console.log('Success response:', result);
    return result.data;
  } catch (error) {
    console.error('Error creating test:', error);
    return null;
  }
}

// PUT /tests/:id - Update test
export async function updateTest(id: number, test: Partial<Test>): Promise<Test | null> {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await fetch(`${API_BASE_URL}/tests/${id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...test,
        status: normalizeTestStatus(test.status),
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error('Error updating test:', error);
    return null;
  }
}

// DELETE /tests/:id - Delete test
export async function deleteTest(id: number): Promise<boolean> {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await fetch(`${API_BASE_URL}/tests/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return true;
  } catch (error) {
    console.error('Error deleting test:', error);
    return false;
  }
}

// POST /tests/:id/archive - Archive test
export async function archiveTest(id: number): Promise<boolean> {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await fetch(`${API_BASE_URL}/tests/${id}/archive`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return true;
  } catch (error) {
    console.error('Error archiving test:', error);
    return false;
  }
}

// POST /tests/:id/publish - Publish test
export async function publishTest(id: number): Promise<boolean> {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await fetch(`${API_BASE_URL}/tests/${id}/publish`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return true;
  } catch (error) {
    console.error('Error publishing test:', error);
    return false;
  }
}

// GET /tests/:id/statistics - Get test statistics
export async function getTestStatistics(id: number): Promise<any | null> {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await fetch(`${API_BASE_URL}/tests/${id}/statistics`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error('Error fetching test statistics:', error);
    return null;
  }
}
