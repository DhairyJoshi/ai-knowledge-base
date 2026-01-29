import React from 'react';
import { NavLink } from 'react-router-dom';
import { Search, Upload, BookOpen } from 'lucide-react';

const Header = () => {
    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <div className="flex items-center gap-2">
                        <div className="bg-blue-600 p-2 rounded-lg">
                            <BookOpen className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold text-gray-900 tracking-tight">AI Knowledge Base</span>
                    </div>

                    <nav className="flex space-x-1">
                        <NavLink
                            to="/"
                            className={({ isActive }) =>
                                `flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${isActive
                                    ? 'bg-blue-50 text-blue-700'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                }`
                            }
                        >
                            <Search className="w-4 h-4" />
                            Search
                        </NavLink>
                        <NavLink
                            to="/upload"
                            className={({ isActive }) =>
                                `flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${isActive
                                    ? 'bg-blue-50 text-blue-700'
                                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                }`
                            }
                        >
                            <Upload className="w-4 h-4" />
                            Add Document
                        </NavLink>
                    </nav>
                </div>
            </div>
        </header>
    );
};

export default Header;