import { AboutMe } from '../types/about';

export const aboutMeData: AboutMe = {
  contentBlocks: [
    {
      type: 'text',
      content:
        'I’ve worked in architecture for over 30 years. After studying at UWIST Cardiff and travelling across Europe to explore historic buildings and design, I began my career in Cambridge before returning to Pembrokeshire, where I spent three decades as a director of Pembroke Design Limited.',
    },
    {
      type: 'image',
      url: '/profile-image.jpg',
      altText: 'Black-and-white portrait of the designer.',
      width: 1024,
      height: 1024,
    },
    {
      type: 'text',
      content:
        'Over the years I’ve worked on city flats, commercial and community projects, extensions, new builds and listed buildings. The work I find most rewarding is with families and individuals, helping them create and shape a home that suits them and will last.',
    },
    {
      type: 'text',
      content:
        'I was born and raised in West Wales and have a wealth of experience with its planning systems, its landscape and its people. I’m a fluent Welsh speaker and work closely with local professionals and trades, which helps keep projects moving.',
    },
    {
      type: 'image',
      url: '/wales-local-builder-designer.jpg',
      altText: 'A farm track leading to a field gate between autumn trees.',
      width: 1280,
      height: 1600,
    },
    {
      type: 'text',
      content:
        'As a keen DIYer I’ve designed and renovated several homes and extensions for myself, so I also know what the process is like from the client’s side: the decisions, the costs and the excitement. If you’re planning something new, I’d be glad to help.',
    },
  ],
};
