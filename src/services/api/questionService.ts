import { API_BASE_URL } from "./config";

export interface Question {
  id: number;
  text: string;
  choices: { id: string; text: string }[];
  correctAnswer?: string;
  domain?: string;
  subdomain?: string;
  skill?: string;
  difficulty?: string;
  languageCode?: string;
  status?: string;
  explanation?: string;
}

type RawChoice = {
  id?: string | number;
  text?: string;
  isCorrect?: boolean;
  order?: number;
};

type RawQuestion = {
  id: number | string;
  text?: string;
  text_display?: string;
  choices?: RawChoice[];
  correctAnswer?: string;
  domain?: string;
  domain_id?: string;
  subdomain?: string;
  subdomain_id?: string;
  skill?: string;
  topic_id?: string;
  difficulty?: string;
  difficulty_id?: string;
  languageCode?: string;
  language_code?: string;
  status?: string;
  explanation?: string;
};

function normalizeQuestion(raw: RawQuestion): Question {
  return {
    id: typeof raw?.id === "number" ? raw.id : parseInt(raw?.id, 10),
    text: raw?.text ?? raw?.text_display ?? "",
    choices: Array.isArray(raw?.choices)
      ? raw.choices.map((c: RawChoice) => ({ id: String(c?.id ?? ""), text: String(c?.text ?? "") }))
      : [],
    correctAnswer: raw?.correctAnswer ?? undefined,
    domain: raw?.domain ?? raw?.domain_id ?? undefined,
    subdomain: raw?.subdomain ?? raw?.subdomain_id ?? undefined,
    skill: raw?.skill ?? raw?.topic_id ?? undefined,
    difficulty: raw?.difficulty ?? raw?.difficulty_id ?? undefined,
    languageCode: raw?.languageCode ?? raw?.language_code ?? undefined,
    status: raw?.status ?? undefined,
    explanation: raw?.explanation ?? undefined,
  };
}

function normalizeStatus(status?: string): string {
  const s = (status || '').toLowerCase();
  if (s === 'active' || s === 'inactive' || s === 'archived') return s;
  if (s === 'draft' || s === 'published') return 'active';
  return 'active';
}

export async function getQuestions(filters?: {
  domain?: string;
  subdomain?: string;
  skill?: string;
  difficulty?: string;
  search?: string;
}): Promise<Question[]> {
  try {
    const token = localStorage.getItem('accessToken');
    const params = new URLSearchParams();
    
    if (filters?.domain) params.append('domain', filters.domain);
    if (filters?.subdomain) params.append('subdomain', filters.subdomain);
    if (filters?.skill) params.append('skill', filters.skill);
    if (filters?.difficulty) params.append('difficulty', filters.difficulty);
    if (filters?.search) params.append('search', filters.search);
    
    const response = await fetch(`${API_BASE_URL}/questions?${params.toString()}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    const list = result?.questions ?? result?.data?.questions ?? [];
    return Array.isArray(list) ? list.map(normalizeQuestion) : [];
  } catch (error) {
    console.error('Error fetching questions:', error);
    return [];
  }
}

export async function getQuestionById(id: number): Promise<Question | null> {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await fetch(`${API_BASE_URL}/questions/${id}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    const raw = result?.data ?? result;
    return raw ? normalizeQuestion(raw) : null;
  } catch (error) {
    console.error('Error fetching question:', error);
    return null;
  }
}

export async function createQuestion(question: Partial<Question>): Promise<Question | null> {
  try {
    const token = localStorage.getItem('accessToken');
    
    // Debug: Log token and data
    console.log('Token:', token ? 'Present' : 'Missing');
    console.log('Creating question with data:', JSON.stringify(question, null, 2));
    
    if (!token) {
      console.error('No authentication token found');
      throw new Error('No authentication token');
    }
    
    const response = await fetch(`${API_BASE_URL}/questions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ...question, status: normalizeStatus(question.status) }),
    });

    console.log('Response status:', response.status);
    console.log('Response headers:', Object.fromEntries(response.headers.entries()));

    if (!response.ok) {
      // Try to get more details from the response
      const errorText = await response.text();
      console.error('Backend error response:', errorText);
      throw new Error(`HTTP error! status: ${response.status}, details: ${errorText}`);
    }

    const result = await response.json();
    console.log('Success response:', result);
    const raw = result?.data ?? result;
    return raw ? normalizeQuestion(raw) : null;
  } catch (error) {
    console.error('Error creating question:', error);
    return null;
  }
}

export async function updateQuestion(id: number, question: Partial<Question>): Promise<Question | null> {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await fetch(`${API_BASE_URL}/questions/${id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ ...question, status: normalizeStatus(question.status) }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    const raw = result?.data ?? result;
    return raw ? normalizeQuestion(raw) : null;
  } catch (error) {
    console.error('Error updating question:', error);
    return null;
  }
}

export async function deleteQuestion(id: number): Promise<boolean> {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await fetch(`${API_BASE_URL}/questions/${id}`, {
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
    console.error('Error deleting question:', error);
    return false;
  }
}

export async function bulkImportQuestions(questions: Partial<Question>[]): Promise<boolean> {
  try {
    const token = localStorage.getItem('accessToken');
    
    const response = await fetch(`${API_BASE_URL}/questions/bulk`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ questions }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return true;
  } catch (error) {
    console.error('Error bulk importing questions:', error);
    return false;
  }
}
