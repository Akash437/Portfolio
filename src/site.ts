// Edit this file to change identity, links and the resume path.
// Links marked PLACEHOLDER must be replaced before publishing.
export const site = {
  name: 'Akash',
  descriptor: 'Game Developer · 3D Artist',
  signature: 'Vector3z',
  location: 'India',
  email: 'hello@yourdomain.com', // PLACEHOLDER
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
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/your-handle' }, // PLACEHOLDER
    { label: 'ArtStation', url: 'https://www.artstation.com/your-handle' }, // PLACEHOLDER
    { label: 'itch.io', url: 'https://your-handle.itch.io' }, // PLACEHOLDER
    { label: 'Asset Store', url: 'https://assetstore.unity.com/publishers/00000' }, // PLACEHOLDER
  ],
  skills: ['Unity', 'Unreal Engine', 'Blender', 'C#', 'C++', 'Three.js', 'Technical art'],
};

export const asset = (path: string) =>
  /^(https?:)?\/\//.test(path) ? path : `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;
