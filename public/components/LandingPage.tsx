import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

interface LandingPageProps {
  onNavigate: () => void;
  onNavigateToStudents: () => void;
  onNavigateToTeachers: () => void;
}

// Define team member type
interface TeamMember {
  id: number;
  name: string;
  title: string;
  imgSrc: string;
}

// Data for team members
const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'Trần Sơn Kiệt',
    title: 'Teacher',
    imgSrc: 'https://www.appsheet.com/template/gettablefileurl?appName=Appsheet-325045268&tableName=Kho%20%E1%BA%A3nh&fileName=Kho%20%E1%BA%A3nh_Images%2Fa08d129a.%E1%BA%A2nh.081603.png',
  },
  {
    id: 2,
    name: 'Hồ Xuân An',
    title: 'Teacher',
    imgSrc: 'https://www.appsheet.com/template/gettablefileurl?appName=Appsheet-325045268&tableName=Kho%20%E1%BA%A3nh&fileName=Kho%20%E1%BA%A3nh_Images%2F08a11f88.%E1%BA%A2nh.081549.png',
  },
  {
    id: 3,
    name: 'Đỗ Lan Nhật',
    title: 'Teacher',
    imgSrc: 'https://www.appsheet.com/template/gettablefileurl?appName=Appsheet-325045268&tableName=Kho%20%E1%BA%A3nh&fileName=Kho%20%E1%BA%A3nh_Images%2F95848698.%E1%BA%A2nh.081544.png',
  },
  {
    id: 4,
    name: 'Mai Khánh Ngân',
    title: 'Teacher',
    imgSrc: 'https://www.appsheet.com/template/gettablefileurl?appName=Appsheet-325045268&tableName=Kho%20%E1%BA%A3nh&fileName=Kho%20%E1%BA%A3nh_Images%2F5ad65ff6.%E1%BA%A2nh.081554.png',
  },
  {
    id: 5,
    name: 'Tạ Tín Nghị',
    title: 'Teacher',
    imgSrc: 'https://www.appsheet.com/template/gettablefileurl?appName=Appsheet-325045268&tableName=Kho%20%E1%BA%A3nh&fileName=Kho%20%E1%BA%A3nh_Images%2Fbd8bee3f.%E1%BA%A2nh.081559.png',
  },
];

// Duplicate for the infinite scroll effect
const duplicatedTeamMembers = [...teamMembers, ...teamMembers];


const LandingPage: React.FC<LandingPageProps> = ({ onNavigate, onNavigateToStudents, onNavigateToTeachers }) => {
    const { currentUser, signOut } = useAuth();

    const handleSignOut = async () => {
        try {
            await signOut();
        } catch (error) {
            console.error('Error signing out:', error);
        }
    };

    return (
        <>
            <header className="site-header">
                <div className="container">
                    <div className="logo">
                        <a href="#">
                            <img 
                                src="https://www.appsheet.com/template/gettablefileurl?appName=Upcode-325045268&tableName=D%E1%BB%B1%20%C3%A1n&fileName=D%E1%BB%B1%20%C3%A1n_Images%2F305fbfb4.%E1%BA%A2nh%20Logo.025506.png" 
                                alt="Logo Tutoring Space"
                                loading="eager"
                                fetchpriority="high"
                                decoding="async"
                            />
                        </a>
                    </div>
                    <nav className="auth-buttons">
                        {currentUser && (
                            <>
                                <span className="text-[#6D171B] font-semibold mr-4">
                                    {currentUser.email}
                                </span>
                                <button 
                                    onClick={handleSignOut}
                                    className="btn btn--primary" 
                                    style={{ background: 'linear-gradient(135deg, #6D171B, #8B1F23)' }}
                                >
                                    Logout
                                </button>
                            </>
                        )}
                    </nav>
                </div>
            </header>

            <main>
                <section className="hero-section">
                    <div className="hero-content-wrapper">
                        <div className="hero-left">
                            <h1>
                                SCHEDULE
                                <span className="h1-subtitle">TUTORING SPACE</span>
                            </h1>
                            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                                <button onClick={onNavigate} className="btn btn--primary hero-btn" style={{ background: 'linear-gradient(135deg, #6D171B, #8B1F23)' }}>Study Schedule</button>
                                <button onClick={onNavigateToStudents} className="btn btn--primary hero-btn" style={{ background: 'linear-gradient(135deg, #6D171B, #8B1F23)' }}>Students</button>
                                <button onClick={onNavigateToTeachers} className="btn btn--primary hero-btn" style={{ background: 'linear-gradient(135deg, #6D171B, #8B1F23)' }}>Teachers</button>
                            </div>
                        </div>
                        <div className="hero-right">
                            <p className="hero-slogan">Your path to academic excellence</p>
                        </div>
                    </div>
                </section>

                <section className="team-section">
                    <div className="container team-section-header">
                        <h2 className="section-title">Our Dedicated Team</h2>
                        <p className="section-subtitle">Meet the amazing people who are always ready to support you.</p>
                    </div>

                    <div className="slider-container">
                        <div className="slider-track">
                            {/* Danh sách nhân sự (lặp lại 2 lần) */}
                            {duplicatedTeamMembers.map((member, index) => (
                                <div key={index} className="team-member">
                                    <img 
                                        className="team-member__image" 
                                        src={member.imgSrc} 
                                        alt={member.name}
                                        loading="lazy"
                                        decoding="async"
                                    />
                                    <div className="team-member__info">
                                        <h3 className="team-member__name">{member.name}</h3>
                                        <p className="team-member__title">{member.title}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
};

export default LandingPage;


