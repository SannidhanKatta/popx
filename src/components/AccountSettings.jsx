import { useEffect, useState } from 'react';

function AccountSettings() {
    const [userName, setUserName] = useState('Marry Doe');
    const [userEmail, setUserEmail] = useState('Marry@Gmail.Com');

    useEffect(() => {
        // Get user data from localStorage if available
        const storedName = localStorage.getItem('userName');
        const storedEmail = localStorage.getItem('userEmail');

        if (storedName) setUserName(storedName);
        if (storedEmail) setUserEmail(storedEmail);
    }, []);

    return (
        <div className="screen-container">
            <div>
                <h1 className="title">Account Settings</h1>
            </div>

            <div className="profile-section">
                <div className="avatar-container">
                    <img
                        src="/avatar.png"
                        alt="Profile"
                        className="profile-avatar"
                    />
                    <div className="edit-icon">✏️</div>
                </div>
                <div className="profile-info">
                    <div className="profile-name">{userName}</div>
                    <div className="profile-email">{userEmail}</div>
                </div>
            </div>

            <div>
                <p className="description-text">
                    Lorem ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat. Sed Diam
                </p>
            </div>
        </div>
    );
}

export default AccountSettings;
