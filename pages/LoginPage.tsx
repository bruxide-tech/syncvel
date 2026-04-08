
import React from 'react';
import Layout from '../components/Layout';
import Logo from '../components/Logo';
import Input from '../components/Input';
import Button from '../components/Button';

interface LoginPageProps {
  onNavigate: () => void;
  onAuthSuccess: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onNavigate, onAuthSuccess }) => {
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    onAuthSuccess();
  };

  return (
    <Layout>
      <div className="w-full animate-in fade-in duration-700">
        <Logo />
        
        <div className="text-center mb-10">
          <h2 className="text-3xl font-semibold text-white mb-2">Welcome Back</h2>
          <p className="text-white/85 text-lg font-normal">Connect calmly. Stay in sync.</p>
        </div>

        <form onSubmit={handleLogin} className="w-full space-y-2">
          <Input 
            type="email" 
            placeholder="Email" 
            autoComplete="email"
            required
            isTransparent
          />
          <Input 
            type="password" 
            placeholder="Password" 
            autoComplete="current-password"
            required
            isTransparent
          />
          
          <div className="pt-4">
            <Button text="Log In" type="submit" />
          </div>
        </form>

        <div className="mt-8 flex flex-col items-center space-y-4">
          <button className="text-white/80 text-sm hover:text-white transition-colors">
            Forgot Password?
          </button>
          <button 
            onClick={onNavigate}
            className="text-white text-sm font-light hover:underline transition-all"
          >
            Don't have an account? <span className="font-semibold">Sign up</span>
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default LoginPage;
