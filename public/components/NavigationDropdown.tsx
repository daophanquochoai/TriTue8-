import React, { useState, useRef, useEffect } from 'react';

interface NavigationDropdownProps {
    currentView: 'schedule' | 'students' | 'teachers' | 'admin-calendar';
    onNavigateToLanding?: () => void;
    onNavigateToSchedule?: () => void;
    onNavigateToStudents?: () => void;
    onNavigateToTeachers?: () => void;
    onNavigateToAdminCalendar?: () => void;
}

const NavigationDropdown: React.FC<NavigationDropdownProps> = ({
    currentView,
    onNavigateToLanding,
    onNavigateToSchedule,
    onNavigateToStudents,
    onNavigateToTeachers,
    onNavigateToAdminCalendar,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    const getCurrentViewLabel = () => {
        switch (currentView) {
            case 'schedule': return 'Study Schedule';
            case 'students': return 'Students';
            case 'teachers': return 'Teachers';
            case 'admin-calendar': return 'Admin Calendar';
            default: return 'Navigation';
        }
    };

    const getCurrentViewColor = () => {
        return 'bg-gradient-to-r from-[#6D171B] to-[#8B1F23]';
    };

    return (
        <div className="fixed top-24 right-4 z-[9999]" ref={dropdownRef}>
            {/* Dropdown Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`${getCurrentViewColor()} text-white px-4 py-3 rounded-lg font-bold shadow-2xl hover:opacity-90 transition-all flex items-center gap-2 min-w-[200px] justify-between`}
                title="Navigation Menu"
            >
                <span>{getCurrentViewLabel()}</span>
                <svg 
                    className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {/* Dropdown Menu */}
            {isOpen && (
                <div className="absolute top-full right-0 mt-2 w-[200px] bg-white rounded-lg shadow-2xl border-2 border-gray-200 overflow-hidden animate-fadeIn">
                    {onNavigateToLanding && (
                        <button
                            onClick={() => {
                                onNavigateToLanding();
                                setIsOpen(false);
                            }}
                            className="w-full px-4 py-3 bg-white text-gray-800 hover:bg-gray-100 font-semibold transition flex items-center gap-2 border-b border-gray-200"
                            title="Home"
                        >
                            Home
                        </button>
                    )}
                    
                    {onNavigateToSchedule && currentView !== 'schedule' && (
                        <button
                            onClick={() => {
                                onNavigateToSchedule();
                                setIsOpen(false);
                            }}
                            className="w-full px-4 py-3 bg-white text-gray-800 hover:bg-red-50 font-semibold transition flex items-center gap-2 border-b border-gray-200"
                            title="Study Schedule"
                        >
                            Study Schedule
                        </button>
                    )}
                    
                    {onNavigateToStudents && currentView !== 'students' && (
                        <button
                            onClick={() => {
                                onNavigateToStudents();
                                setIsOpen(false);
                            }}
                            className="w-full px-4 py-3 bg-white text-gray-800 hover:bg-red-50 font-semibold transition flex items-center gap-2 border-b border-gray-200"
                            title="Students"
                        >
                            Students
                        </button>
                    )}
                    
                    {onNavigateToTeachers && currentView !== 'teachers' && (
                        <button
                            onClick={() => {
                                onNavigateToTeachers();
                                setIsOpen(false);
                            }}
                            className="w-full px-4 py-3 bg-white text-gray-800 hover:bg-red-50 font-semibold transition flex items-center gap-2 border-b border-gray-200"
                            title="Teachers"
                        >
                            Teachers
                        </button>
                    )}
                    
                    {onNavigateToAdminCalendar && currentView !== 'admin-calendar' && (
                        <button
                            onClick={() => {
                                onNavigateToAdminCalendar();
                                setIsOpen(false);
                            }}
                            className="w-full px-4 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700 font-bold transition flex items-center gap-2"
                            title="Admin Calendar - Full Schedule View"
                        >
                            📅 Admin Calendar
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

export default NavigationDropdown;

