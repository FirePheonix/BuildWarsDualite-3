export type Profile = {
  id: string
  name: string
  age: number
  height: string
  location: string
  education: string
  profession: string
  religion: string
  community: string
  about: string
  photo?: string
}

export const profiles: Profile[] = [
  {
    id: "p1",
    name: "Aarav Mehta",
    age: 29,
    height: "5'10\"",
    location: "Mumbai, India",
    education: "MBA",
    profession: "Product Manager",
    religion: "Hindu",
    community: "Vaishya",
    about: "Ambitious, family-oriented and enjoys trekking and classical music.",
    photo: "/thoughtful-man.png",
  },
  {
    id: "p2",
    name: "Ananya Sharma",
    age: 27,
    height: "5'5\"",
    location: "Delhi, India",
    education: "B.Tech",
    profession: "Software Engineer",
    religion: "Hindu",
    community: "Brahmin",
    about: "Calm, empathetic and loves books, cooking, and weekend getaways.",
    photo: "/portrait-woman.png",
  },
  {
    id: "p3",
    name: "Zoya Khan",
    age: 26,
    height: "5'4\"",
    location: "Hyderabad, India",
    education: "M.Com",
    profession: "Finance Analyst",
    religion: "Muslim",
    community: "Sunni",
    about: "Curious mind, enjoys poetry, coffee, and evening walks.",
    photo: "/portrait-woman-2.png",
  },
  {
    id: "p4",
    name: "Rohan Gupta",
    age: 31,
    height: "5'9\"",
    location: "Bengaluru, India",
    education: "MS Computer Science",
    profession: "Engineer",
    religion: "Jain",
    community: "Shwetambar",
    about: "Tech enthusiast, runs, and loves home-cooked meals.",
    photo: "/portrait-man-2.png",
  },
  {
    id: "p5",
    name: "Simran Kaur",
    age: 28,
    height: "5'6\"",
    location: "Chandigarh, India",
    education: "MBA",
    profession: "Marketing Lead",
    religion: "Sikh",
    community: "Khatri",
    about: "Optimistic, social, and passionate about volunteering.",
    photo: "/portrait-woman-3.jpg",
  },
  {
    id: "p6",
    name: "Vikram Iyer",
    age: 30,
    height: "6'0\"",
    location: "Pune, India",
    education: "B.Arch",
    profession: "Architect",
    religion: "Hindu",
    community: "Iyer",
    about: "Design lover, enjoys traveling and photography.",
    photo: "/portrait-man-3.png",
  },
  {
    id: "p7",
    name: "Niharika Rao",
    age: 25,
    height: "5'3\"",
    location: "Chennai, India",
    education: "BA Literature",
    profession: "Content Strategist",
    religion: "Hindu",
    community: "Reddy",
    about: "Reader, foodie, and beach sunsets admirer.",
    photo: "/portrait-woman-4.jpg",
  },
  {
    id: "p8",
    name: "Kabir Das",
    age: 32,
    height: "5'11\"",
    location: "Kolkata, India",
    education: "CA",
    profession: "Chartered Accountant",
    religion: "Hindu",
    community: "Kayastha",
    about: "Family values, music, and Sunday cricket.",
    photo: "/portrait-man-4.jpg",
  },
]
