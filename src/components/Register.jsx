import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        fullName: '',
        phoneNumber: '',
        email: '',
        password: '',
        companyName: '',
        isAgency: 'yes'
    });

    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'radio' ? value : value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Store user data in localStorage
        localStorage.setItem('userName', formData.fullName);
        localStorage.setItem('userEmail', formData.email);
        // Navigate to account settings
        navigate('/account');
    };

    return (
        <div className="screen-container">
            <div>
                <h1 className="title">Create your PopX account</h1>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <label className="label">Full Name<span className="required">*</span></label>
                    <input
                        type="text"
                        name="fullName"
                        className="input"
                        placeholder="Marry Doe"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-group">
                    <label className="label">Phone number<span className="required">*</span></label>
                    <input
                        type="tel"
                        name="phoneNumber"
                        className="input"
                        placeholder="Marry Doe"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-group">
                    <label className="label">Email address<span className="required">*</span></label>
                    <input
                        type="email"
                        name="email"
                        className="input"
                        placeholder="Marry Doe"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-group">
                    <label className="label">Password <span className="required">*</span></label>
                    <input
                        type="password"
                        name="password"
                        className="input"
                        placeholder="Marry Doe"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="input-group">
                    <label className="label">Company name</label>
                    <input
                        type="text"
                        name="companyName"
                        className="input"
                        placeholder="Marry Doe"
                        value={formData.companyName}
                        onChange={handleChange}
                    />
                </div>

                <div className="input-group">
                    <p className="question-text">Are you an Agency?<span className="required">*</span></p>
                    <div className="radio-group">
                        <label className="radio-label">
                            <input
                                type="radio"
                                name="isAgency"
                                value="yes"
                                className="radio-input"
                                checked={formData.isAgency === 'yes'}
                                onChange={handleChange}
                            />
                            Yes
                        </label>
                        <label className="radio-label">
                            <input
                                type="radio"
                                name="isAgency"
                                value="no"
                                className="radio-input"
                                checked={formData.isAgency === 'no'}
                                onChange={handleChange}
                            />
                            No
                        </label>
                    </div>
                </div>

                <button
                    type="submit"
                    className="btn btn-primary mt-xl"
                >
                    Create Account
                </button>
            </form>
        </div>
    );
}

export default Register;
