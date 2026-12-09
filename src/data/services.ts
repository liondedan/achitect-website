import { ServicesPageData } from '../types/services';

export const servicesData: ServicesPageData = {
  intro: {
    title: 'My Services',
    content:
      'With over 30 years of professional practice, I offer a full range of architectural and design services to support clients through each stage of their project, from concept ideas to final completion. That might mean adapting an existing building, designing something new, or simply giving advice on where to begin.',
  },
  serviceSections: [
    {
      title: 'Architectural Design',
      description:
        'I offer a complete design service, from initial feasibility studies to detailed construction drawings, shaped by your needs and your site.',
      services: [
        'Site analysis and feasibility studies',
        'Concept and outline design',
        'Planning applications and listed building consents',
        'Building Regulation drawings and submissions',
        'Detailed technical and construction information',
        'Work with a quantity surveyor to prepare tender packages',
        'Interior layout and spatial planning',
        'Discuss sustainable design principles',
        'Reuse and adaptation of existing buildings',
        'Liaise with local authority, National Park and conservation officers',
      ],
    },
    {
      title: 'Co-ordination of the Design & Construction Process',
      description:
        'A good design still has to be built well. I offer practical support with the services needed to help your build run smoothly, and keep you informed throughout.',
      services: [
        'Pre-application planning and programming',
        'Work with various consultants, depending on project requirements',
        'Overseeing the project through to completion',
      ],
    },
    {
      title: 'Planning Services',
      description:
        'The planning system can be difficult, especially in sensitive areas such as National Parks or Conservation Areas. With over 30 years of local experience, I help clients prepare and submit well-considered applications that stand the best chance of success, and I keep the process as straightforward as possible.',
      services: [
        'Pre-application advice and feasibility studies',
        'Full planning applications for new builds, extensions, and renovations',
        'Listed building consent applications and heritage impact statements',
        'Applications for works within National Parks and Conservation Areas',
        'Lawful development certificates (proving permitted development rights)',
        'Change of use applications for residential and commercial property',
        'Coordination with local planning authorities, heritage officers, and consultants',
        'Supporting documentation, including design & access statements',
      ],
    },
    {
      title: 'Building Surveys',
      description:
        'If you’re working with an existing building, or planning maintenance or alterations, I provide measured surveys and drawings, and work with building surveyors, to inform your decisions and support your applications.',
      services: [
        'Measured surveys and accurate building records',
        'Work with building surveyors on condition surveys and repair advice',
        'Drawings of existing buildings for planning or design',
        'Maintenance planning and building advice',
      ],
    },
  ],
};