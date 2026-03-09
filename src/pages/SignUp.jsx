import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';

const SignUp = () => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
    });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSignUp = (e) => {
        e.preventDefault();
        // Simulate sign up
        if (formData.email && formData.password) {
            navigate('/explore');
        }
    };

    return (
        <div className="min-h-screen bg-surface flex flex-col items-center justify-center p-4 py-12">
            <div className="w-full max-w-[480px]">
                <div className="text-center mb-8">
                    <Link to="/" className="inline-block mb-8">
                        <span className="text-3xl font-bold text-primary tracking-tight">coinbase</span>
                    </Link>
                    <h1 className="text-3xl font-bold text-text-main">Create your account</h1>
                    <p className="text-text-muted mt-3 font-medium">
                        Coinbase is the easiest place to buy, sell, and manage your cryptocurrency.
                    </p>
                </div>

                <Card padding="lg" className="bg-white">
                    <form onSubmit={handleSignUp} className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <Input
                                label="First name"
                                name="firstName"
                                placeholder="First name"
                                value={formData.firstName}
                                onChange={handleChange}
                                required
                            />
                            <Input
                                label="Last name"
                                name="lastName"
                                placeholder="Last name"
                                value={formData.lastName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <Input
                            label="Email"
                            name="email"
                            type="email"
                            placeholder="Your email address"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />

                        <Input
                            label="Password"
                            name="password"
                            type="password"
                            placeholder="Minimum 8 characters"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />

                        <div className="text-sm text-text-muted mt-2">
                            By creating an account, you agree to our{' '}
                            <Link to="#" className="text-primary hover:underline">User Agreement</Link> and acknowledge reading our{' '}
                            <Link to="#" className="text-primary hover:underline">Privacy Policy</Link>.
                        </div>

                        <Button type="submit" className="w-full h-14 text-lg">
                            Create account
                        </Button>
                    </form>
                </Card>

                <div className="mt-8 text-center text-sm font-semibold text-text-main">
                    Already have an account?{' '}
                    <Link to="/signin" className="text-primary hover:text-primary-hover">
                        Sign in
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default SignUp;
