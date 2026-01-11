import React, { createContext, useState, useContext } from 'react';

const UserProfileContext = createContext();

export const UserProfileProvider = ({ children }) => {
    const [userProfile, setUserProfile] = useState({
        name: 'Simo Dev',
        email: 'simo@example.com',
        phone: '+212 600 000 000',
        bio: 'React Native & Neo4j Enthusiast.',
        avatar: null,
    });

    const updateProfile = (newData) => {
        setUserProfile(prev => ({ ...prev, ...newData }));
    };

    return (
        <UserProfileContext.Provider value={{ userProfile, updateProfile }}>
            {children}
        </UserProfileContext.Provider>
    );
};

export const useUserProfile = () => {
    const context = useContext(UserProfileContext);
    if (!context) {
        throw new Error('useUserProfile must be used within a UserProfileProvider');
    }
    return context;
};
