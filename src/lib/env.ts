/// <reference types="vite/client" />

interface ImportMetaEnv {
	readonly DATABASE_URL: string;
	readonly VITE_SUPABASE_URL: string;
	readonly VITE_SUPABASE_PUBLISHABLE_KEY: string;
}

function requireEnv(key: keyof ImportMetaEnv) {
	const value = import.meta.env[key];
	if (!value) throw new Error(`Missing env variable: ${key}`);
	return value;
}

const envSecrets ={
    databaseUrl : requireEnv("DATABASE_URL"),
    viteProjectUrl: requireEnv("VITE_SUPABASE_URL"),
    vitePublishableKey: requireEnv("VITE_SUPABASE_PUBLISHABLE_KEY")
}


export {envSecrets}
