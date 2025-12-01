import { createClient } from '@supabase/supabase-js';
import { supabaseDataProvider, supabaseAuthProvider } from 'ra-supabase';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
    // These will be missing in build time or if not set, but we need them for runtime.
    // For now, we can log a warning or throw.
    console.warn('Supabase URL and Anon Key are missing!');
}

export const supabase = createClient(
    supabaseUrl || '',
    supabaseAnonKey || ''
);

export const dataProvider = supabaseDataProvider({
    instanceUrl: supabaseUrl,
    apiKey: supabaseAnonKey,
    supabaseClient: supabase
});

const baseAuthProvider = supabaseAuthProvider(supabase, {
    getIdentity: async (user) => {
        const { data, error } = await supabase
            .from('user_profiles')
            .select('id, full_name, avatar_url')
            .match({ id: user.id })
            .single();

        if (!data || error) {
            return {
                id: user.id,
                fullName: user.email,
            };
        }

        return {
            id: data.id,
            fullName: data.full_name,
            avatar: data.avatar_url,
        };
    },
});

export const authProvider = {
    ...baseAuthProvider,
    login: async (params: any) => {
        if (params.username && !params.email) {
            return baseAuthProvider.login({ ...params, email: params.username });
        }
        return baseAuthProvider.login(params);
    },
};
