import { API_BASE_URL } from "./config";

export interface Session {
  id: number;
  name: string;
  linkedTest: string;
  date: string;
  participants: number;
  status: string;
  avgScore?: number;
  passRate?: number;
}

function normalizeSessionStatus(status?: string): string {
  const s = (status || '').toLowerCase();
  if (['draft','scheduled','active','completed','archived'].includes(s)) return s;
  if (s === 'published' || s === 'activated' || s === 'verify' || s === 'verified') return 'active';
  return 'draft';
}

// GET /sessions - Get all sessions with optional type filter
export async function getSessions(type?: "standard" | "recruitment"): Promise<Session[]> {
  try {
    const token = localStorage.getItem('accessToken');
    const params = new URLSearchParams();
    if (type) params.append('type', type);
    
    const response = await fetch(`${API_BASE_URL}/sessions?${params.toString()}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return result.data?.sessions || [];
  } catch (error) {
    console.error('Error fetching sessions:', error);
    return [];
  }
}

// GET /sessions/:id - Get session by ID
export async function getSessionById(id: number): Promise<Session | null> {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await fetch(`${API_BASE_URL}/sessions/${id}`, {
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
    console.error('Error fetching session:', error);
    return null;
  }
}

// POST /sessions - Create new session
export async function createSession(session: Partial<Session>): Promise<Session | null> {
  try {
    const token = localStorage.getItem('accessToken');
    
    // Debug: Log token and data
    console.log('Token:', token ? 'Present' : 'Missing');
    console.log('Creating session with data:', JSON.stringify(session, null, 2));
    
    if (!token) {
      console.error('No authentication token found');
      throw new Error('No authentication token');
    }
    
    const normalizedData = {
      ...session,
      status: normalizeSessionStatus(session.status),
      // normalize mode to lowercase valid values ('public' | 'private')
      ...(session as any).mode ? { mode: String((session as any).mode).toLowerCase() } : { mode: 'public' },
    };
    console.log('Normalized session data:', JSON.stringify(normalizedData, null, 2));
    
    const response = await fetch(`${API_BASE_URL}/sessions`, {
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
    console.error('Error creating session:', error);
    return null;
  }
}

// PUT /sessions/:id - Update session
export async function updateSession(id: number, session: Partial<Session>): Promise<Session | null> {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await fetch(`${API_BASE_URL}/sessions/${id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...session,
        status: normalizeSessionStatus(session.status),
        ...(session as any).mode ? { mode: String((session as any).mode).toLowerCase() } : {},
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return result.data;
  } catch (error) {
    console.error('Error updating session:', error);
    return null;
  }
}

// DELETE /sessions/:id - Delete session
export async function deleteSession(id: number): Promise<boolean> {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await fetch(`${API_BASE_URL}/sessions/${id}`, {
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
    console.error('Error deleting session:', error);
    return false;
  }
}

// POST /sessions/:id/archive - Archive session
export async function archiveSession(id: number): Promise<boolean> {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await fetch(`${API_BASE_URL}/sessions/${id}/archive`, {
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
    console.error('Error archiving session:', error);
    return false;
  }
}

// GET /sessions/archived - Get archived sessions
export async function getArchivedSessions(): Promise<Session[]> {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await fetch(`${API_BASE_URL}/sessions/archived`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    return result.data?.sessions || [];
  } catch (error) {
    console.error('Error fetching archived sessions:', error);
    return [];
  }
}

// POST /sessions/:id/start - Start session
export async function startSession(id: number): Promise<boolean> {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await fetch(`${API_BASE_URL}/sessions/${id}/start`, {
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
    console.error('Error starting session:', error);
    return false;
  }
}

// POST /sessions/:id/end - End session
export async function endSession(id: number): Promise<boolean> {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await fetch(`${API_BASE_URL}/sessions/${id}/end`, {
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
    console.error('Error ending session:', error);
    return false;
  }
}

// GET /sessions/:id/monitoring - Get real-time monitoring data
export async function getSessionMonitoring(id: number): Promise<any | null> {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await fetch(`${API_BASE_URL}/sessions/${id}/monitoring`, {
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
    console.error('Error fetching session monitoring:', error);
    return null;
  }
}