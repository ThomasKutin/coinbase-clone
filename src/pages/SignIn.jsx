import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';

const SignIn = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSignIn = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate a tiny delay for visual feedback with the new button loader
        setTimeout(() => {
            if (email && password) {
                navigate('/explore');
            } else {
                setLoading(false);
            }
        }, 800);
    };

    return (
        <div className="min-h-screen bg-background-alternate flex flex-col items-center justify-center p-4">
            <div className="w-full max-w-[480px]">
                <div className="text-center mb-8">
                    <Link to="/" className="inline-block mb-8 hover:opacity-80 transition-opacity">
                        <span className="text-[32px] font-bold text-primary tracking-tight font-display">coinbase</span>
                    </Link>
                    <h1 className="text-[28px] font-semibold text-text-main mb-2">Sign in to Coinbase</h1>
                </div>

                <Card padding="lg" className="bg-background">
                    <form onSubmit={handleSignIn} className="space-y-6">
                        <Input
                            label="Email"
                            type="email"
                            placeholder="Your email address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <Input
                            label="Password"
                            type="password"
                            placeholder="Your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input
                                    id="remember-me"
                                    name="remember-me"
                                    type="checkbox"
                                    className="h-5 w-5 rounded-[4px] border border-border-heavy text-primary focus:ring-[1px] focus:ring-primary focus:shadow-[0_0_0_1px_var(--color-primary)] outline-none cursor-pointer"
                                />
                                <label htmlFor="remember-me" className="ml-3 block text-[14px] font-semibold text-text-main cursor-pointer">
                                    Keep me signed in on this computer
                                </label>
                            </div>
                        </div>

                        <Button type="submit" block loading={loading}>
                            Sign In
                        </Button>
                    </form>

                    <div className="mt-8 text-center text-[14px] font-semibold">
                        <Link to="#" className="text-primary hover:text-primary-hover active:text-primary-pressed transition-colors">
                            Forgot password?
                        </Link>
                        <span className="mx-2 text-border-heavy">·</span>
                        <Link to="#" className="text-primary hover:text-primary-hover active:text-primary-pressed transition-colors">
                            Don't have an account?
                        </Link>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default SignIn;
