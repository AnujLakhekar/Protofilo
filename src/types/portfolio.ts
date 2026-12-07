export interface PortfolioData {
  personal: {
    name: string;
    nickname: string;
    url: string;
    image: string;
    jobTitle: string;
    description: string;
    address: {
      locality: string;
    };
    social: string[];
  };
  about: {
    title: string;
    content: string;
  };
  education: {
    school: string;
    schoolUrl: string;
    logo: string;
    duration: string;
    details: string;
  }[];
  skills: string[];
  projects: {
    name: string;
    dates: string;
    description: string;
    video: string;
    image: string;
    website: string;
    tags: string[];
  }[];
  hackathons: {
    name: string;
    date: string;
    location: string;
    logo: string;
    description: string;
  }[];
  contact: {
    title: string;
    description: string;
    discord: string;
  };
}
