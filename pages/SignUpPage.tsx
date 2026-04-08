
import React from 'react';
import Layout from '../components/Layout';
import Logo from '../components/Logo';
import Input from '../components/Input';
import Button from '../components/Button';

interface SignUpPageProps {
  onNavigate: () => void;
  onAuthSuccess: () => void;
}

const SignUpPage: React.FC<SignUpPageProps> = ({ onNavigate, onAuthSuccess }) => {
  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    onAuthSuccess();
  };

  return (
    <Layout>
      <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
        <Logo />
        
        <div className="text-center mb-10">
          <h2 className="text-3xl font-semibold text-white mb-2">Create Your Account</h2>
          <p className="text-white/85 text-lg font-normal">Join meaningful conversations</p>
        </div>

        <form onSubmit={handleSignUp} className="w-full space-y-1">
          <Input 
            type="text" 
            placeholder="Full Name" 
            autoComplete="name"
            required
            isTransparent
          />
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
            autoComplete="new-password"
            required
            isTransparent
          />
          <Input 
            type="password" 
            placeholder="Confirm Password" 
            autoComplete="new-password"
            required
            isTransparent
          />
          
          <div className="pt-6">
            <Button text="Create Account" type="submit" />
          </div>
        </form>

        <div className="mt-8 flex flex-col items-center">
          <button 
            onClick={onNavigate}
            className="text-white text-sm font-light hover:underline transition-all"
          >
            Already have an account? <span className="font-semibold">Log in</span>
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default SignUpPage;
