import React from 'react';
import NavigationDropdown from './NavigationDropdown';
import ScheduleView from './ScheduleView';

interface AdminCalendarViewProps {
    onNavigateToLanding: () => void;
    onNavigateToSchedule: () => void;
    onNavigateToStudents: () => void;
    onNavigateToTeachers: () => void;
}

const AdminCalendarView: React.FC<AdminCalendarViewProps> = ({
    onNavigateToLanding,
    onNavigateToSchedule,
    onNavigateToStudents,
    onNavigateToTeachers,
}) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-indigo-100">
            {/* Navigation Dropdown */}
            <NavigationDropdown
                currentView="admin-calendar"
                onNavigateToLanding={onNavigateToLanding}
                onNavigateToSchedule={onNavigateToSchedule}
                onNavigateToStudents={onNavigateToStudents}
                onNavigateToTeachers={onNavigateToTeachers}
            />

            {/* Header */}
            <div style={{ background: 'linear-gradient(to right, #6D171B, #8B1F23)' }} className="shadow-lg sticky top-0 z-50">
                <div className="px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex items-center gap-4">
                        <img 
                            src="https://www.appsheet.com/template/gettablefileurl?appName=Upcode-325045268&tableName=D%E1%BB%B1%20%C3%A1n&fileName=D%E1%BB%B1%20%C3%A1n_Images%2F305fbfb4.%E1%BA%A2nh%20Logo.025506.png" 
                            alt="logo" 
                            className="h-20 sm:h-24 md:h-28 w-auto" 
                        />
                        <div>
                            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">ADMIN CALENDAR</h1>
                            <p className="text-base sm:text-lg md:text-xl text-red-100">TUTORING SPACE - Full Schedule Overview</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="px-4 py-6">
                <div className="max-w-[1800px] mx-auto">
                    <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl shadow-lg p-6 mb-6">
                        <div className="text-white">
                            <h2 className="text-2xl font-bold mb-2">📅 Admin Full Calendar View</h2>
                            <p className="text-purple-100">
                                Complete overview of all schedules, students, and teachers. Use this view to manage and monitor all activities.
                            </p>
                        </div>
                    </div>

                    {/* Reuse ScheduleView with initialFilter='all' */}
                    <ScheduleView 
                        onNavigateToLanding={onNavigateToLanding}
                        onNavigateToStudents={onNavigateToStudents}
                        onNavigateToTeachers={onNavigateToTeachers}
                        initialFilter="all"
                        hideNavigation={true}
                    />
                </div>
            </div>
        </div>
    );
};

export default AdminCalendarView;



