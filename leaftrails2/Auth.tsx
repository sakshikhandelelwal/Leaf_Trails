
import React, { useState } from 'react';
import App from './App';
import LoginPage from './components/LoginPage';
import * as authService from './services/authService';
import type { UserProfile } from './types';

const Auth: React.FC = () => {
    // Initialize state directly from the service, which handles persistence.
    const [userProfile, setUserProfile] = useState<UserProfile | null>(() => authService.getCurrentUser());

    // Wrapper for setting user profile that also persists it, mimicking a backend update.
    const updateUserProfile = (value: React.SetStateAction<UserProfile | null>) => {
        // Determine the new profile state
        const newProfile = value instanceof Function ? value(userProfile) : value;
        
        // Update the React state
        setUserProfile(newProfile);

        // Persist the change using the service layer
        if (newProfile) {
            localStorage.setItem('userProfile', JSON.stringify(newProfile));
        } else {
            // This handles logout or clearing the profile
            authService.logout();
        }
    };

    const handleLogin = async (email: string, password: string): Promise<void> => {
        const profile = await authService.login(email, password);
        setUserProfile(profile); // The service already persisted the data
    };

    const handleSignup = async (name: string, email: string, password: string): Promise<void> => {
        const profile = await authService.signup(name, email, password);
        setUserProfile(profile); // The service already persisted the data
    };

    const handleLogout = () => {
        authService.logout();
        setUserProfile(null);
        window.location.href = '/';
    };

    if (!userProfile) {
        return <LoginPage onLogin={handleLogin} onSignup={handleSignup} />;
    }
    
    return <App userProfile={userProfile} setUserProfile={updateUserProfile} onLogout={handleLogout} />;
};

export default Auth;