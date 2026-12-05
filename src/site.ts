// Edit this file to change identity, links and the resume path.
// Links marked PLACEHOLDER must be replaced before publishing.
export type Experience = {
  company: string;
  role: string;
  period: string;
  contributions: (string | { text: string; link: { label: string; url: string } })[];
  projectUrl?: string;
};

export const site = {
  name: 'Akash Gajbhiye',
  descriptor: 'Senior Game Engineer · Independent Game Developer',
  signature: 'Vector3z',
  location: 'India',
  email: 'akashgaming@gmail.com',
  profilePhoto: 'images/Profile/Profile.jpg',
  experience: [
    {
      company: 'PurpleTalk · [x]cube LABS',
      role: 'Senior Game Engineer',
      period: 'Mar 2022 – Present',
      contributions: [
        'Contributed as a Senior Game Engineer on Panini TCG games.',
        {
          text: 'Worked on technical art for Panini NFT cards using Three.js for web and Android and SceneKit for iOS.',
          link: {
            label: 'View Panini Bad Eggs NFT on OpenSea',
            url: 'https://opensea.io/item/ethereum/0x23ae7a05f598fc234ee9dbef04033080dea8ab19/14381339258591263079',
          },
        },
      ],
    },
    {
      company: 'VisualEz',
      role: 'Unity 3D Developer',
      period: 'Jan 2019 – Mar 2022',
      contributions: [
        'Led development of the VisualEz and QuickLook tile visualizers from the start, including a VR module.',
        'Worked across the Unity front end, 3D design, PHP backend, AWS and tile image upload tools.',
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
      contributions: ['Worked on custom bike physics for the Dhoom:3 mobile game during my internship.'],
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
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/akash-gajbhiye-75b9977b/' },
    { label: 'itch.io', url: 'https://vector3z.itch.io/' },
    { label: 'Asset Store', url: 'https://assetstore.unity.com/publishers/142946' },
  ],
  skills: ['Unity', 'Unreal Engine', 'Blender', 'C#', 'C++', 'Three.js', 'Technical art'],
};

export const asset = (path: string) =>
  /^(https?:)?\/\//.test(path) ? path : `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
