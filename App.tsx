
import React, { useState, useCallback } from 'react';
import { Screen, User } from './types';
import { AndroidLayout } from './components/AndroidLayout';
import { Input } from './components/Input';
import { Button } from './components/Button';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [formData, setFormData] = useState<User>({ username: '', email: '', password: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSuccess, setIsSuccess] = useState(false);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleInputChange = (field: keyof User, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user types
    if (errors[field]) {
      setErrors(prev => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};
    
    if (!formData.username) newErrors.username = "Username is required";
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Mock successful login
    setIsSuccess(true);
    setTimeout(() => {
      setCurrentScreen('home');
      setIsSuccess(false);
    }, 1500);
  };

  const handleSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.username) newErrors.username = "Username is required";
    if (!formData.email) newErrors.email = "Email is required";
    else if (!validateEmail(formData.email)) newErrors.email = "Invalid email format";
    
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 8) newErrors.password = "Password must be at least 8 characters";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSuccess(true);
    setTimeout(() => {
      setCurrentScreen('login');
      setIsSuccess(false);
    }, 1500);
  };

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!formData.email) newErrors.email = "Email is required";
    else if (!validateEmail(formData.email)) newErrors.email = "Invalid email address";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSuccess(true);
    setTimeout(() => {
      setCurrentScreen('login');
      setIsSuccess(false);
    }, 2000);
  };

  const navigateTo = (screen: Screen) => {
    setErrors({});
    setFormData({ username: '', email: '', password: '' });
    setCurrentScreen(screen);
  };

  const SuccessMessage = ({ text }: { text: string }) => (
    <div className="fixed top-8 left-1/2 -translate-x-1/2 bg-gray-800 text-white px-6 py-3 rounded-full shadow-lg text-sm font-medium z-50 animate-bounce">
      {text}
    </div>
  );

  return (
    <div className="h-full relative overflow-hidden bg-white">
      {isSuccess && <SuccessMessage text={
        currentScreen === 'login' ? "Logging in..." : 
        currentScreen === 'signup' ? "Account created!" : 
        "Reset link sent!"
      } />}

      {currentScreen === 'login' && (
        <AndroidLayout title="Login">
          <div className="flex flex-col h-full animate-fadeIn">
            <div className="mb-10 text-center">
              <div className="w-20 h-20 bg-gray-100 rounded-3xl mx-auto flex items-center justify-center mb-4">
                <svg className="w-10 h-10 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>
              <p className="text-gray-500 text-sm">Welcome back. Please login.</p>
            </div>

            <form onSubmit={handleLogin} className="flex-1">
              <Input 
                label="Username or Email" 
                value={formData.username}
                onChange={(e) => handleInputChange('username', e.target.value)}
                error={errors.username}
              />
              <Input 
                label="Password" 
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                error={errors.password}
              />
              
              <div className="text-right mb-8">
                <button 
                  type="button"
                  onClick={() => navigateTo('forgot')}
                  className="text-sm font-medium text-gray-500 hover:text-gray-800"
                >
                  Forgot Password?
                </button>
              </div>

              <Button type="submit">Login</Button>
              <Button 
                type="button" 
                variant="text" 
                className="mt-4"
                onClick={() => navigateTo('signup')}
              >
                Create new account
              </Button>
            </form>
          </div>
        </AndroidLayout>
      )}

      {currentScreen === 'signup' && (
        <AndroidLayout title="Sign Up" onBack={() => navigateTo('login')}>
          <div className="flex flex-col h-full animate-fadeIn">
            <p className="text-gray-500 text-sm mb-10">Join us to get started with your new account.</p>

            <form onSubmit={handleSignUp} className="flex-1">
              <Input 
                label="Full Name" 
                value={formData.username}
                onChange={(e) => handleInputChange('username', e.target.value)}
                error={errors.username}
              />
              <Input 
                label="Email Address" 
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                error={errors.email}
              />
              <Input 
                label="Password" 
                type="password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                error={errors.password}
              />
              
              <p className="text-xs text-gray-400 mb-8 leading-relaxed">
                By signing up, you agree to our Terms of Service and Privacy Policy.
              </p>

              <Button type="submit">Create Account</Button>
              <Button 
                type="button" 
                variant="text" 
                className="mt-4"
                onClick={() => navigateTo('login')}
              >
                Already have an account? Login
              </Button>
            </form>
          </div>
        </AndroidLayout>
      )}

      {currentScreen === 'forgot' && (
        <AndroidLayout title="Forgot Password" onBack={() => navigateTo('login')}>
          <div className="flex flex-col h-full animate-fadeIn">
            <div className="bg-gray-50 p-6 rounded-2xl mb-10">
              <svg className="w-8 h-8 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <h2 className="text-lg font-medium text-gray-800 mb-2">Password Recovery</h2>
              <p className="text-gray-500 text-sm">Enter your registered email below and we'll send you a link to reset your password.</p>
            </div>

            <form onSubmit={handleForgot} className="flex-1">
              <Input 
                label="Registered Email" 
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                error={errors.email}
              />
              
              <Button type="submit" className="mt-8">Send Reset Link</Button>
              <Button 
                type="button" 
                variant="text" 
                className="mt-4"
                onClick={() => navigateTo('login')}
              >
                Back to Login
              </Button>
            </form>
          </div>
        </AndroidLayout>
      )}

      {currentScreen === 'home' && (
        <AndroidLayout title="Home">
          <div className="flex flex-col items-center justify-center h-full animate-fadeIn text-center">
            <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-6">
              <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Success!</h1>
            <p className="text-gray-500 mb-10">You have successfully logged into the prototype system.</p>
            <Button onClick={() => navigateTo('login')} variant="primary" className="max-w-[200px]">
              Logout
            </Button>
          </div>
        </AndroidLayout>
      )}
    </div>
  );
};

export default App;
