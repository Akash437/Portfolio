// Edit this file to change identity, links and the resume path.
// Links marked PLACEHOLDER must be replaced before publishing.
export type Experience = {
  company: string;
  role: string;
  period: string;
  contributions: string[];
  projectUrl?: string;
};

export const site = {
  name: 'Akash',
  descriptor: 'Senior Game Engineer · Independent Game Developer',
  signature: 'Vector3z',
  location: 'India',
  email: 'hello@yourdomain.com', // PLACEHOLDER
  profilePhoto: '',
  experience: [
    {
      company: 'PurpleTalk · [x]cube LABS',
      role: 'Senior Game Engineer',
      period: 'Mar 2022 – Present',
      contributions: [
        'Contributed as a Senior Game Engineer on Panini TCG games.',
        'Worked as a Technical Artist on PurpleTalk NFT projects.',
      ],
    },
    {
      company: 'VisualEz',
      role: 'Unity 3D Developer',
      period: 'Jan 2019 – Mar 2022',
      contributions: [
        'Led development of Unity-based 3D visualization software for exploring tiles and laminates in room designs.',
        'Worked with Blender and 3D development.',
      ],
      projectUrl: 'https://www.visualez.com/Visualizer',
    },
    {
      company: 'LazyCouch',
      role: 'Game Developer',
      period: 'Jul 2017 – Dec 2018',
      contributions: ['Contributed to gameplay programming.'],
    },
    {
      company: 'Manthan Studio',
      role: 'Game Programmer · Intern',
      period: 'Jun 2013 – Aug 2013',
      contributions: ['Contributed to gameplay programming.'],
    },
  ] as Experience[],
  sections: {
    work: true,
    art: true,
    playground: false,
    about: true,
    contact: true,
  },
  // Drop your PDF at public/resume/ using this file name.
  resume: 'resume/Akash-Resume.pdf',
  social: [
    { label: 'GitHub', url: 'https://github.com/Akash437' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/akash-gajbhiye-75b9977b/' },
    { label: 'ArtStation', url: 'https://www.artstation.com/your-handle' }, // PLACEHOLDER
    { label: 'itch.io', url: 'https://your-handle.itch.io' }, // PLACEHOLDER
    { label: 'Asset Store', url: 'https://assetstore.unity.com/publishers/00000' }, // PLACEHOLDER
  ],
  skills: ['Unity', 'Unreal Engine', 'Blender', 'C#', 'C++', 'Three.js', 'Technical art'],
};

export const asset = (path: string) =>
  /^(https?:)?\/\//.test(path) ? path : `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
