export interface Certification {
    name: string;
    issuer: string;
    url?: string;
  }
  
  export const certifications: Certification[] = [
    { name: 'Microsoft Certified: Azure Fundamentals', issuer: 'Microsoft', url: 'https://learn.microsoft.com/api/credentials/share/en-us/Johnny-3108/6D92E3777F3EC758?sharingId=9566AAAC9F4CC45A' },
    { name: 'Google Cloud Computing Foundations Certificate', issuer: 'Google', url: 'https://www.credly.com/badges/acedb2f8-14e1-4544-a656-37b73e652f61/public_url' },
    { name: 'CCNA: Switching, Routing, and Wireless Essentials', issuer: 'Cisco', url:'https://www.credly.com/badges/9a464ff5-b0bc-4307-b7b3-d68669ec82bb/public_url' },
    { name: 'CCNA: Introduction to Networks', issuer: 'Cisco', url:'https://www.credly.com/badges/aa76e2dc-60bf-4545-ac82-988124b14612/public_url' },
    { name: 'Scrum Fundamentals Certified (SFC)', issuer: 'SCRUMstudy', url:'https://www.scrumstudy.com/certification/verify?type=SFC&number=993177' },
  ];