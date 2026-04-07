import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Code2, Github } from 'lucide-react';
import { loginWithGitHub } from '../lib/github-auth';
import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

export default function Splash() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Listen for the success message from the popup
    const handleMessage = async (event: MessageEvent) => {
      if (event.data?.type === 'SUPABASE_AUTH_SUCCESS') {
        console.log('Login success message received from popup');
        // Refresh session in main window
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          navigate('/dashboard');
        }
      } else if (event.data?.type === 'SUPABASE_AUTH_ERROR') {
        console.error('Login error from popup:', event.data.error);
        setError(event.data.error || 'Authentication failed');
        setIsLoading(false);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [navigate]);

  const handleLogin = async () => {
    setIsLoading(true);
    setError(null);

    // Check if Supabase is configured
    if (!process.env.SUPABASE_URL || !process.env.SUPABASE_ANON_KEY) {
      setError('Supabase configuration is missing. Please add SUPABASE_URL and SUPABASE_ANON_KEY to AI Studio Secrets.');
      setIsLoading(false);
      return;
    }

    try {
      await loginWithGitHub();
      // We don't set isLoading to false here because we're waiting for the popup/message
    } catch (err) {
      console.error('Login error:', err);
      setError(err instanceof Error ? err.message : 'Login failed');
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="z-10 flex flex-col items-center"
      >
        <div className="w-24 h-24 bg-white/10 backdrop-blur-xl rounded-3xl flex items-center justify-center mb-8 border border-white/20 shadow-2xl">
          <Code2 size={48} className="text-blue-400" />
        </div>
        
        <h1 className="text-5xl font-bold tracking-tighter mb-2 text-center">
          NovaCode
        </h1>
        <p className="text-white/50 text-lg mb-12 text-center max-w-xs font-medium">
          The next generation mobile code editor.
        </p>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleLogin}
          disabled={isLoading}
          className="flex items-center gap-3 bg-white text-black px-8 py-4 rounded-2xl font-semibold text-lg shadow-xl hover:bg-white/90 transition-colors disabled:opacity-50"
        >
          {isLoading ? (
            <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-black" />
          ) : (
            <Github size={24} />
          )}
          Continue with GitHub
        </motion.button>

        {error && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 text-red-400 text-sm font-medium bg-red-400/10 px-4 py-2 rounded-full border border-red-400/20"
          >
            {error}
          </motion.p>
        )}
      </motion.div>

      <div className="absolute bottom-12 text-white/20 text-xs font-mono tracking-widest uppercase">
        Built for Developers • v1.0.0
      </div>
    </div>
  );
}
