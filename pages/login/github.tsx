import { useEffect, useRef } from 'react';
import { supabaseClient } from '@/lib/supabaseClient';

export default function GitHubLogin() {
    const startedRef = useRef(false);

    useEffect(() => {
        if (startedRef.current) return;
        startedRef.current = true;

        const signIn = async () => {
            const { error } = await supabaseClient.auth.signInWithOAuth({
                provider: 'github',
                options: {
                    redirectTo: `${window.location.origin}/login/inputs/`,
                },
            });

            if (error) {
                console.error('GitHub OAuth error:', error);
            }
        };

        signIn();
    }, []);

    return (
        <main style={{ padding: '2rem' }}>
            <p>GitHubログイン中...</p>
        </main>
    );
}