import React from 'react';
import { Auth } from './Auth';
import { User } from '../types/auth';

interface LogoutPageProps {
  onAuth: (user: User) => void;
  connectionError?: string;
}

export function LogoutPage({ onAuth, connectionError }: LogoutPageProps) {
  const allIcons = [
    '/icons/noun-drum-machine.svg',
    '/icons/noun-lomokino.svg',
    '/icons/noun-typewriter.svg',
    '/icons/noun-computer.svg',
    '/icons/noun-walkie-talkie.svg',
    '/icons/noun-magnifying-glass.svg',
    '/icons/noun-helm.svg',
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-16">
          <div className="flex-1 text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start mb-8">
              <img
                src="/icons/noun-lomo.svg"
                alt="App Logo"
                className="w-16 h-16"
              />
              <h1 className="text-4xl text-gray-900 ml-4 font-['Space_Mono'] font-bold">Calligram</h1>
            </div>
            <div className="grid grid-cols-4 gap-6 max-w-md mx-auto lg:mx-0">
              {allIcons.map((iconPath, index) => (
                <div key={index} className="flex items-center justify-center">
                  <img
                    src={iconPath}
                    alt={`Icon ${index + 1}`}
                    className="w-16 h-16 opacity-70 hover:opacity-100 transition-opacity"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
            {connectionError && (
              <div className="mb-4 p-4 bg-yellow-100 border border-yellow-400 text-yellow-800 rounded-lg">
                <p className="font-semibold">Connection Warning</p>
                <p className="text-sm mt-1">{connectionError}</p>
              </div>
            )}
            <Auth onAuth={onAuth} />
          </div>
        </div>
      </div>
    </div>
  );
}
