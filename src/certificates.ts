import { degree } from './portfolio'
export type Certificate = {
  title: string
  issuer: string
  issueDate: string
  file: string
  thumbnail: string
  credentialId?: string
  verificationUrl?: string
}

// Use only originals approved for public display. Set file to '/certificates/name.pdf'
// or a PNG/JPEG/WebP path. An empty thumbnail uses the image or PDF page 1.
// Only include credentialId and verificationUrl when approved for public use.
export const featuredCertification: Certificate = {
  title: 'Microsoft Certified: Power Platform Developer Associate',
  issuer: 'Microsoft',
  issueDate: 'December 16, 2026',
  file: '/certificates/power-platform.png',
  thumbnail: '',
}

export const certificates: Certificate[] = [
  featuredCertification,
  {
    title: 'Python Bootcamp',
    issuer: 'Udemy',
    issueDate: '2022',
    file: '',
    thumbnail: '',
  },
  {
    title: 'Python, SQL & Data Science Training',
    issuer: 'PySpiders',
    issueDate: 'March 14, 2023',
    file: '/certificates/pyspiders.png',
    thumbnail: '',
  },
  {
    title: 'Tableau Essential Training (2021)',
    issuer: 'LinkedIn Learning',
    issueDate: 'July 29, 2024',
    file: '/certificates/tableau.png',
    thumbnail: '',
  },
  {
    title: 'Foundations: Data, Data, Everywhere',
    issuer: 'Google / Coursera',
    issueDate: 'April 21, 2025',
    verificationUrl: 'https://coursera.org/verify/PGSY2MXOYV5B',
    file: '/certificates/google-foundations.jpg',
    thumbnail: '',
  },
]

// Add approved copies under public/awards and reference them as /awards/name.pdf.
export const awards: Certificate[] = [
  {
    title: 'Employee of the Month',
    issuer: 'Hyve Solutions',
    issueDate: 'December 2025',
    file: '/awards/employee-dec-2025.png',
    thumbnail: '',
  },
  {
    title: 'Lean Manufacturing Award',
    issuer: 'Hyve Solutions',
    issueDate: 'Q4 2025',
    file: '/awards/lean-q4-2025.png',
    thumbnail: '',
  },
  {
    title: 'Lean Manufacturing Award',
    issuer: 'Hyve Solutions',
    issueDate: 'Q1 2026 · February 27, 2026',
    file: '/awards/lean-q1-2026.png',
    thumbnail: '',
  },
]

export const diploma: Certificate = {
  title: degree[0],
  issuer: 'University of Memphis',
  issueDate: 'May 10, 2025',
  file: '/education/memphis-ms-information-systems.png',
  thumbnail: '',
}
