import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function SupabaseTest() {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [result, setResult] = useState<any>(null);
    const [logs, setLogs] = useState<string[]>([]);

    const addLog = (msg: string) => setLogs(prev => [...prev, `${new Date().toISOString().split('T')[1]} - ${msg}`]);

    const testConnection = async () => {
        setStatus('loading');
        setLogs([]);
        addLog('Starting connection test...');

        try {
            const url = import.meta.env.VITE_SUPABASE_URL;
            const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

            addLog(`Config Check: URL=${url ? 'Set' : 'Missing'}, Key=${key ? 'Set' : 'Missing'}`);

            if (!url || !key) {
                throw new Error('Missing environment variables');
            }

            addLog('Querying profiles table (limit 1)...');

            // Set a timeout promise
            const timeoutPromise = new Promise((_, reject) =>
                setTimeout(() => reject(new Error('Query timed out after 10s')), 10000)
            );

            // Actual query
            const queryPromise = supabase.from('profiles').select('count', { count: 'exact', head: true });

            // Race them
            const { count, error } = await Promise.race([queryPromise, timeoutPromise]) as any;

            if (error) {
                addLog(`Query Error: ${error.message} (${error.code})`);
                throw error;
            }

            addLog(`Success! Connection working. Profile count: ${count}`);
            setResult({ count });
            setStatus('success');

        } catch (err: any) {
            addLog(`Test Failed: ${err.message}`);
            setResult(err);
            setStatus('error');
        }
    };

    const testRawFetch = async () => {
        setStatus('loading');
        setLogs([]);
        addLog('Starting RAW FETCH test...');

        try {
            const url = import.meta.env.VITE_SUPABASE_URL;
            const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

            if (!url || !key) throw new Error('Missing env vars');

            const endpoint = `${url}/rest/v1/profiles?select=count`;
            addLog(`Fetching: ${endpoint}`);

            const response = await fetch(endpoint, {
                method: 'GET',
                headers: {
                    'apikey': key,
                    'Authorization': `Bearer ${key}`,
                    'Content-Type': 'application/json'
                }
            });

            addLog(`Response Status: ${response.status} ${response.statusText}`);

            if (!response.ok) {
                const text = await response.text();
                throw new Error(`HTTP Error: ${response.status} - ${text}`);
            }

            const data = await response.json();
            addLog(`Success! Data: ${JSON.stringify(data)}`);
            setStatus('success');

        } catch (err: any) {
            addLog(`Fetch Failed: ${err.message}`);
            setStatus('error');
        }
    };

    const testIsolatedClient = async () => {
        setStatus('loading');
        setLogs([]);
        addLog('Starting ISOLATED CLIENT test...');

        try {
            const url = import.meta.env.VITE_SUPABASE_URL;
            const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

            // Create a fresh client with NO storage persistence and custom fetch
            const { createClient } = await import('@supabase/supabase-js');
            const tempClient = createClient(url, key, {
                auth: {
                    persistSession: false,
                    autoRefreshToken: false,
                    detectSessionInUrl: false
                },
                global: {
                    fetch: async (url, options) => {
                        addLog(`Supabase Client fetching: ${url}`);
                        try {
                            const res = await fetch(url, options);
                            addLog(`Supabase Client fetch response: ${res.status}`);
                            return res;
                        } catch (e: any) {
                            addLog(`Supabase Client fetch error: ${e.message}`);
                            throw e;
                        }
                    }
                }
            });

            addLog('Created isolated client (no session persistence)');

            // Debug Query Builder
            addLog('Building query...');
            const queryBuilder = tempClient.from('profiles').select('count', { count: 'exact', head: true });

            try {
                const url = queryBuilder.url.toString();
                addLog(`Query URL constructed: ${url}`);
            } catch (e: any) {
                addLog(`Failed to construct URL: ${e.message}`);
            }

            addLog('Executing query...');
            const { count, error } = await queryBuilder;

            if (error) {
                addLog(`Isolated Query Error: ${error.message}`);
                throw error;
            }

            addLog(`Success! Isolated client working. Count: ${count}`);
            setStatus('success');

        } catch (err: any) {
            addLog(`Isolated Test Failed: ${err.message}`);
            setStatus('error');
        }
    };

    const testNoStorageClient = async () => {
        setStatus('loading');
        setLogs([]);
        addLog('Starting NO STORAGE CLIENT test...');

        try {
            const url = import.meta.env.VITE_SUPABASE_URL;
            const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

            // Create a fresh client with DUMMY storage
            const { createClient } = await import('@supabase/supabase-js');

            const dummyStorage = {
                getItem: () => null,
                setItem: () => { },
                removeItem: () => { },
            };

            const tempClient = createClient(url, key, {
                auth: {
                    persistSession: false,
                    autoRefreshToken: false,
                    detectSessionInUrl: false,
                    storage: dummyStorage
                }
            });

            addLog('Created client with DUMMY storage');
            addLog('Querying profiles table (limit 1)...');

            const { count, error } = await tempClient.from('profiles').select('count', { count: 'exact', head: true });

            if (error) {
                addLog(`No Storage Query Error: ${error.message}`);
                throw error;
            }

            addLog(`Success! No Storage client working. Count: ${count}`);
            setStatus('success');

        } catch (err: any) {
            addLog(`No Storage Test Failed: ${err.message}`);
            setStatus('error');
        }
    };

    return (
        <div className="p-8 max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Supabase Connection Test</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-4">
                        <Button onClick={testConnection} disabled={status === 'loading'}>
                            {status === 'loading' ? 'Testing Client...' : 'Test Global Client'}
                        </Button>
                        <Button onClick={testRawFetch} variant="secondary" disabled={status === 'loading'}>
                            {status === 'loading' ? 'Testing Fetch...' : 'Test Raw Fetch'}
                        </Button>
                        <Button onClick={testIsolatedClient} variant="outline" disabled={status === 'loading'}>
                            {status === 'loading' ? 'Testing Isolated...' : 'Test Isolated Client'}
                        </Button>
                        <Button onClick={testNoStorageClient} variant="destructive" disabled={status === 'loading'}>
                            {status === 'loading' ? 'Testing No Storage...' : 'Test No Storage'}
                        </Button>
                    </div>

                    <div className="bg-slate-950 text-slate-50 p-4 rounded-md font-mono text-sm h-64 overflow-auto">
                        {logs.length === 0 ? 'Ready to test...' : logs.map((log, i) => (
                            <div key={i} className="border-b border-slate-800 pb-1 mb-1 last:border-0">{log}</div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
