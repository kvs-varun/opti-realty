import React from 'react';
import Image from 'next/image';

const PLACEHOLDER = '/logo.png';

const TEAM = [
  {
    name: 'N.G. Pradhyumnnan',
    title: 'Managing Director',
    img: '/images/pradhyumnnan.jpg',
    shape: 'yellow-zigzag',
    color: '#FFD54F',
    bio: 'With 4 years of experience as a legal professional, He is a key figure in our legal and compliance efforts. He has a proven ability to resolve complex legal challenges, ensuring the company operates with integrity and stability.'
  },
  {
    name: 'Sandeep',
    title: 'Accounts Head',
    img: '/images/sandeep.jpg',
    shape: 'blue-circle',
    color: '#3F51B5',
    bio: 'With over 12 years of corporate management experience, He leads our accounts department. He is dedicated to driving operational excellence and accountability, ensuring all operations are managed with the highest degree of precision.'
  },
  {
    name: 'J. Sai Prasad',
    title: 'Relations Head',
    img: '/images/sai prasad.jpg',
    shape: 'coral-polygon',
    color: '#FF6F61',
    bio: 'Bringing 7 years of experience in marketing and sales. He is an expert in building strong, meaningful connections that foster business growth and cultivate lasting partnerships — one of the Critical assets.',
  },
  {
    name: 'Y. Pradeep ',
    title: 'Delegation Head',
    img: '/images/pradeep.jpg',
    shape: 'coral-zigzag',
    color: '#FF6F61',
    bio: 'A seasoned professional with 9 years of experience, He is the driving force behind the project\'s success. He thrives on leading and mentoring teams, and his expertise in delegation ensures every project is executed with ease and precision.',
  },
  {
    name: 'Prabhu',
    title: 'Legal & Compliance Officer',
    img: '/images/prabhupad.jpg',
    shape: 'pink-polygon',
    color: '#F8BBD0',
    bio: 'With 4 years of experience as a legal professional, He is a key figure in our legal and compliance efforts. He has a proven ability to resolve complex legal challenges, ensuring the company operates with integrity and stability.',
  },
];

// SVG shape backgrounds
const SHAPES = {
  'yellow-zigzag': (color) => (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 20 Q30 0 40 20 T80 20 T120 20 V120 H0Z" fill={color} />
    </svg>
  ),
  'blue-circle': (color) => (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="60" fill={color} />
    </svg>
  ),
  'coral-polygon': (color) => (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="0,30 40,0 120,20 100,120 20,100" fill={color} />
    </svg>
  ),
  'coral-zigzag': (color) => (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 30 Q30 0 40 30 T80 30 T120 30 V120 H0Z" fill={color} />
    </svg>
  ),
  'pink-polygon': (color) => (
    <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="20,0 120,20 100,120 0,100" fill={color} />
    </svg>
  ),
};

export default function Team() {
  return (
    <section className="bg-white min-h-screen py-16 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-extrabold text-center mb-2 tracking-tight" style={{ fontFamily: 'Montserrat, Inter, sans-serif' }}>Leadership</h1>
        <p className="text-lg text-gray-500 text-center mb-12 max-w-2xl mx-auto">The minds behind Opti Realty. Meet our leadership team committed to redefining real estate investments.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {TEAM.map((member) => (
            <div
              key={member.name}
              className="relative flex flex-col items-center text-center p-6 rounded-2xl bg-white shadow-md transition-transform duration-200 hover:scale-105 hover:shadow-xl group"
              style={{ minHeight: 320 }}
            >
              {/* Abstract Shape */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 z-0" style={{ width: 120, height: 120 }}>
                {SHAPES[member.shape](member.color)}
              </div>
              {/* Profile Photo */}
              <div className="relative z-10 w-32 h-32 rounded-full border-4 border-white shadow-lg mb-4 overflow-hidden flex items-center justify-center bg-gray-100" style={{ marginTop: 32 }}>
                <Image
                  src={member.img.startsWith('/') ? `${member.img}?v=1` : member.img}
                  alt={member.name}
                  fill
                  sizes="128px"
                  className="object-cover"
                  priority={member.name === 'N.G. Pradhyumnnan'}
                />
              </div>
              {/* Name */}
              <div className="relative z-10">
                <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-1" style={{ fontFamily: 'Montserrat, Inter, sans-serif' }}>{member.name}</h3>
                <div className="text-gray-600 text-base font-normal mb-1" style={{ fontFamily: 'Inter, sans-serif' }}>{member.title}</div>
                {member.location && (
                  <div className="text-gray-400 text-sm font-light" style={{ fontFamily: 'Inter, sans-serif' }}>{member.location}</div>
                )}
                {member.bio && (
                  <p className="mt-3 text-sm text-gray-500 leading-relaxed max-w-xs mx-auto">
                    {member.bio}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
} 