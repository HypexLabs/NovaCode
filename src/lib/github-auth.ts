/**
 * GitHub OAuth Login Module
 * Clean interface for Capacitor/Web environment
 */

import { supabase } from './supabase';

/**
 * GitHub OAuth Login Module using Supabase
 * Clean interface for Capacitor/Web environment
 */

export async function loginWithGitHub(): Promise<void> {
  // Use the public APP_URL from environment, fallback to window.location.origin
  const publicUrl = process.env.APP_URL || window.location.origin;
  const callbackUrl = `${publicUrl}/api/auth/callback`;
  
  console.log('Opening GitHub login popup with public callback:', callbackUrl);

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'github',
    options: {
      redirectTo: callbackUrl,
      scopes: 'repo user',
      skipBrowserRedirect: true,
    },
  });

  if (error) {
    console.error('Supabase OAuth error:', error.message);
    throw error;
  }

  if (!data.url) {
    console.error('No auth URL returned from Supabase');
    throw new Error('No auth URL returned');
  }

  // Open the GitHub login page in a POPUP window
  const width = 600;
  const height = 700;
  const left = window.screen.width / 2 - width / 2;
  const top = window.screen.height / 2 - height / 2;

  const authWindow = window.open(
    data.url,
    'github_oauth',
    `width=${width},height=${height},top=${top},left=${left}`
  );

  if (!authWindow) {
    throw new Error('Popup blocked. Please allow popups for this site.');
  }
}

export async function getGitHubToken(): Promise<string | null> {
  const { data: { session } } = await supabase.auth.getSession();
  return session?.provider_token || null;
}
