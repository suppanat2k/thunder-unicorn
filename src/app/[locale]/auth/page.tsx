'use client';

import { Eye, EyeOff } from 'lucide-react';
import { redirect, useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import LoadingPage from '../prefecth/loading';
import { useTranslations } from 'next-intl';

function Auth() {
  const trans = useTranslations("Login");
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  function login() {
    if (username == "admin" && password == "P@ssw0rd") {
      setLoading(true);
    }
  }

  function onChangeUsername(value: string) {
    setUsername(value);
  }

  function onChangePassword(value: string) {
    setPassword(value);
  }

  useEffect(() => {
    if (loading) {
      const timer = setTimeout(() => {
        router.push('/home');
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [loading, router]);

  if (loading) {
    return <LoadingPage route="/home" />;
  }
  return (
    <>
      <div className='w-full h-screen flex justify-center bg-gray-100 z-0 absolute'>
        <div className='w-auto min-w-[400px] h-auto self-center bg-white rounded-3xl shadow-xl p-6'>

          {/* Logo */}
          <div className='flex justify-center'>
            <img src="/assets/logos/thunder_unicorn.png" alt="logo" className='h-[100px]' />
          </div>

          <div className='my-4'>
            <p className='text-blue-500 font-bold text-center text-2xl'>
              Thunder Unicorn Login
            </p>
          </div>

          {/* Username input */}
          <form>
            <input
              className='border border-gray-200 rounded-lg h-[3rem] w-full text-black px-4 placeholder-gray-300 focus:outline-none focus:ring-0 focus:border-gray-200'
              type="text"
              placeholder={trans("username")}
              value={username}
              onChange={(e) => onChangeUsername(e.currentTarget.value)}
            />

            <div className='h-4'></div>

            {/* Password input with toggle */}
            <div className='relative w-full'>
              <input
                className='border border-gray-200 rounded-lg h-[3rem] w-full text-black px-4 placeholder-gray-300 pr-12 focus:outline-none focus:ring-0 focus:border-gray-200'
                type={showPassword ? 'text' : 'password'}
                placeholder={trans("password")}
                value={password}
                onChange={(e) => onChangePassword(e.currentTarget.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <Eye size={24} className='text-gray-300' /> : <EyeOff size={24} className='text-gray-300' />}
              </button>
            </div>

            <div className='h-6'></div>

            {/* Login button */}
            <button
              type="button"
              className="text-white bg-blue-400 rounded-xl font-semibold p-4 w-full hover:bg-blue-500 shadow-2xl"
              onClick={() => login()}
            >
              {trans("login")}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

export default Auth;
