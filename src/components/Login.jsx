import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Store login data in localStorage
        localStorage.setItem('userEmail', formData.email);
        // Navigate to account settings
        navigate('/account');
    };

    return (
        <div className="screen-container">
            <div>
                <h1 className="title">Signin to your PopX account</h1>
                <p className="subtitle">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                </p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label className="label">Email Address</label>
                    <input
                        type="email"
                        name="email"
                        className="input"
                        placeholder="Enter email address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-group">
                    <label className="label">Password</label>
                    <input
                        type="password"
                        name="password"
                        className="input"
                        placeholder="Enter password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="btn btn-disabled mt-lg"
                >
                    Login
                </button>
            </form>
        </div>
    );
}

export default Login;
