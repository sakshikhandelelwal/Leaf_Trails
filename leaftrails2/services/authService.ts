import type { UserProfile } from '../types';

// This is a mock service. In a real application, these functions would
// make API calls to your backend with MongoDB.

const USER_PROFILE_KEY = 'userProfile';

/**
 * Simulates a login API call.
 * @param email - The user's email.
 * @param password - The user's password.
 * @returns A promise that resolves with the user profile.
 */
export const login = async (email: string, password: string): Promise<UserProfile> => {
    console.log('Logging in with:', email, password); // For demonstration
    // In a real app, you would send these to your backend for validation.
    
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const storedProfile = localStorage.getItem(USER_PROFILE_KEY);
            // For this mock, we accept any login if a profile exists,
            // or create a default one if none exists. A real backend would validate.
            if (storedProfile) {
                const userProfile: UserProfile = JSON.parse(storedProfile);
                resolve(userProfile);
            } else {
                const defaultProfile: UserProfile = {
                    name: 'Eco Warrior',
                    email: email,
                    ecoPoints: 100,
                    trips: 5,
                    badges: ['first-trip'],
                };
                localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(defaultProfile));
                resolve(defaultProfile);
            }
        }, 500); // Simulate network delay
    });
};

/**
 * Simulates a signup API call.
 * @param name - The user's name.
 * @param email - The user's email.
 * @param password - The user's password.
 * @returns A promise that resolves with the new user profile.
 */
export const signup = async (name: string, email: string, password: string): Promise<UserProfile> => {
    console.log('Signing up:', name, email, password); // For demonstration
    // In a real app, you'd send this to your backend to create a new user.

    return new Promise((resolve) => {
        setTimeout(() => {
            const newUserProfile: UserProfile = {
                name: name || 'Eco Warrior',
                email: email,
                ecoPoints: 0,
                trips: 0,
                badges: [],
            };
            localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(newUserProfile));
            resolve(newUserProfile);
        }, 500); // Simulate network delay
    });
};


/**
 * Simulates a logout API call.
 */
export const logout = (): void => {
    // In a real app, you might also call a backend endpoint to invalidate a session/token.
    localStorage.removeItem(USER_PROFILE_KEY);
};

/**
 * Gets the current user from local storage to persist session.
 * @returns The user profile if authenticated, otherwise null.
 */
export const getCurrentUser = (): UserProfile | null => {
    const storedProfile = localStorage.getItem(USER_PROFILE_KEY);
    try {
        return storedProfile ? JSON.parse(storedProfile) : null;
    } catch (error) {
        console.error("Failed to parse user profile:", error);
        return null;
    }
};
