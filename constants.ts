
import { Creator } from './types';

export const MOCK_CREATORS: Creator[] = [
  {
    id: 'user1',
    email: 'priya@test.com',
    displayName: 'Priya Sharma',
    niche: 'Fashion',
    followerCount: 120000,
    bio: 'Mumbai-based fashion enthusiast exploring sustainable styles. Let\'s create something beautiful!',
    socialLinks: { instagram: 'priya.sharma', youtube: 'PriyaSharmaVlogs' },
    profilePictureUrl: 'https://picsum.photos/seed/priya/200',
    location: { name: 'Mumbai, India', lat: 19.0760, lng: 72.8777 },
    reviews: [
      { id: 'rev1', authorId: 'user2', authorName: 'Rohan Verma', authorImageUrl: 'https://picsum.photos/seed/rohan/100', rating: 5, comment: 'Priya was amazing to work with! Very professional and creative.', createdAt: new Date('2023-10-15') },
    ],
    featured: true,
  },
  {
    id: 'user2',
    email: 'rohan@test.com',
    displayName: 'Rohan Verma',
    niche: 'Tech',
    followerCount: 250000,
    bio: 'Unboxing the future from Delhi. Gadget reviews, tutorials, and more.',
    socialLinks: { youtube: 'TechWithRohan', tiktok: 'rohan.tech' },
    profilePictureUrl: 'https://picsum.photos/seed/rohan/200',
    location: { name: 'Delhi, India', lat: 28.7041, lng: 77.1025 },
    reviews: [],
    featured: false,
  },
  {
    id: 'user3',
    email: 'aisha@test.com',
    displayName: 'Aisha Khan',
    niche: 'Food',
    followerCount: 85000,
    bio: 'Exploring the culinary world, one dish at a time from Bangalore. Recipe developer and food photographer.',
    socialLinks: { instagram: 'aishas.kitchen' },
    profilePictureUrl: 'https://picsum.photos/seed/aisha/200',
    location: { name: 'Bangalore, India', lat: 12.9716, lng: 77.5946 },
    reviews: [],
    featured: true,
  },
  {
    id: 'user4',
    email: 'liam@test.com',
    displayName: 'Liam Miller',
    niche: 'Travel',
    followerCount: 500000,
    bio: 'Chasing sunsets around the globe. Currently in London. Open to adventurous collabs.',
    socialLinks: { youtube: 'LiamTravels', instagram: 'liam.miller' },
    profilePictureUrl: 'https://picsum.photos/seed/liam/200',
    location: { name: 'London, UK', lat: 51.5074, lng: -0.1278 },
    reviews: [
        { id: 'rev2', authorId: 'user5', authorName: 'Olivia Chen', authorImageUrl: 'https://picsum.photos/seed/olivia/100', rating: 5, comment: 'Incredible travel partner. Captured some amazing shots together in Bali!', createdAt: new Date('2023-09-02') },
        { id: 'rev3', authorId: 'user1', authorName: 'Priya Sharma', authorImageUrl: 'https://picsum.photos/seed/priya/100', rating: 4, comment: 'Fun collab in London, very spontaneous.', createdAt: new Date('2023-11-20') },
    ],
    featured: true,
  },
  {
    id: 'user5',
    email: 'olivia@test.com',
    displayName: 'Olivia Chen',
    niche: 'Gaming',
    followerCount: 1200000,
    bio: 'LA-based pro gamer and streamer. Let\'s play!',
    socialLinks: { tiktok: 'oliviagames' },
    profilePictureUrl: 'https://picsum.photos/seed/olivia/200',
    location: { name: 'Los Angeles, USA', lat: 34.0522, lng: -118.2437 },
    reviews: [],
    featured: false,
  },
  {
    id: 'user6',
    email: 'kenji@test.com',
    displayName: 'Kenji Tanaka',
    niche: 'Photography',
    followerCount: 300000,
    bio: 'Capturing the soul of Tokyo. Street and portrait photographer.',
    socialLinks: { instagram: 'kenji.snaps' },
    profilePictureUrl: 'https://picsum.photos/seed/kenji/200',
    location: { name: 'Tokyo, Japan', lat: 35.6895, lng: 139.6917 },
    reviews: [],
    featured: true,
  },
  // Add 19 more creators
  ...Array.from({ length: 19 }, (_, i) => {
    const cityData = [
        { name: 'New York, USA', lat: 40.7128, lng: -74.0060 },
        { name: 'Paris, France', lat: 48.8566, lng: 2.3522 },
        { name: 'Sydney, Australia', lat: -33.8688, lng: 151.2093 },
        { name: 'Rio de Janeiro, Brazil', lat: -22.9068, lng: -43.1729 },
        { name: 'Cairo, Egypt', lat: 30.0444, lng: 31.2357 },
        { name: 'Moscow, Russia', lat: 55.7558, lng: 37.6173 },
        { name: 'Beijing, China', lat: 39.9042, lng: 116.4074 },
        { name: 'Kolkata, India', lat: 22.5726, lng: 88.3639 },
        { name: 'Chennai, India', lat: 13.0827, lng: 80.2707 },
        { name: 'Toronto, Canada', lat: 43.6532, lng: -79.3832 },
    ];
    const niches = ['Fitness', 'Comedy', 'DIY', 'Education', 'Music', 'Lifestyle', 'Beauty', 'Vlogging', 'Animation', 'Finance'];
    const firstNames = ['Arjun', 'Saanvi', 'Noah', 'Emma', 'Lucas', 'Mia', 'Vikram', 'Chloe', 'Leo', 'Zara', 'Mateo', 'Isabella', 'Aryan', 'Sophia', 'Elijah', 'Amelia', 'Rhea', 'Benjamin', 'Anika'];
    const lastNames = ['Singh', 'Patel', 'Smith', 'Jones', 'Garcia', 'Lee', 'Gupta', 'Roy', 'Davis', 'Wilson', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Perez', 'Sanchez', 'Ramirez', 'Flores'];
    
    const index = i + 7;
    const name = `${firstNames[i % firstNames.length]} ${lastNames[i % lastNames.length]}`;
    const niche = niches[i % niches.length];
    const city = cityData[i % cityData.length];
    
    return {
      id: `user${index}`,
      email: `${name.toLowerCase().replace(' ', '.')}@test.com`,
      displayName: name,
      niche: niche,
      followerCount: Math.floor(Math.random() * 900000) + 10000,
      bio: `Passionate ${niche} creator from ${city.name}. Always looking for new projects.`,
      socialLinks: { instagram: name.toLowerCase().replace(' ', '') },
      profilePictureUrl: `https://picsum.photos/seed/${name.replace(' ', '')}/200`,
      location: city,
      reviews: [],
      featured: Math.random() > 0.7,
    } as Creator;
  })
];

export const CURRENT_USER_ID = 'user4'; // Liam Miller is the logged in user for this demo
