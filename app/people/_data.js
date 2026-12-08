// People page content.
// To add someone, copy one of the blocks below and edit it.
// "focus" is the one-line research summary shown under each person's photo.
// Put their photo in public/images and match the filename exactly (including capitals).

const content = {
  pi: {
    name: 'Abhishek Shrivastava, PhD',
    photo: require('../../public/images/Abhishek Shrivastava.png'),
    positions: [
      'Associate Professor, Arizona State University (2019 - current)',
      'Postdoctoral Fellow, Harvard University (2013 - 2019)'
    ],
    cv: 'https://drive.google.com/file/d/1QsZp7pipkZkVfhAIc45c4M69Hs40au90/view?usp=sharing',
    scholar: 'https://scholar.google.com/citations?user=0nHQjzwAAAAJ&hl=en',
    about: [
      'I develop experimental & computational approaches to solve questions related to the microbiome, biofilms, collective motion, chemotaxis, molecular motors, and protein secretion. During my Postdoctoral training, I became interested in figuring out the factors that shape spatial structure of the human microbiota. We found that motile microbes of the phylum Bacteroidetes that are abundant in the human oral microbiome carry other non-motile bacteria as cargo and shape developing biofilms. Alongside, we also found a molecular rack and pinion machinery that couples with a bacterial Type 9 Secretion System (T9SS) and enables surface navigation.',
      'My lab at Arizona State University combines biology, physics, and computer science to answer curiosity-driven questions that are mostly related to the Microbiome and Microbial systems biology. Many recent reports show that changes in the human microbiome correlate with the occurrence of periodontal disease, oral and colorectal cancers, obesity, diabetes and inflammatory bowel disease (IBD). We aim to find why and how the microbiome correlates with the above diseases and how we can use this information to design therapeutic strategies. On the Microbial Systems Biology front, we are interested in finding the nuts and bolts of a molecular rack and pinion machinery, driven by the T9SS. Please check the research section of this website for detailed information.',
      'In spring, I teach a course titled Programming for Biologists. This course imparts a functional knowledge of Python. In fall, I teach a course titled Biology of microorganisms. Outside the lab, I enjoy tennis, cricket, volleyball, and random walks.'
    ]
  },

  // Current lab members, in the order they appear on the page.
  members: [
    {
      name: 'Jitendra Gosai, PhD',
      role: 'Postdoctoral fellow',
      focus: 'Regulation and biophysics of T9SS-driven gliding motility',
      about: 'I am passionate about understanding how bacteria regulate complex physiological traits, especially ones that determine association with hosts. My current research includes understanding the regulation and biophysics of T9SS-mediated gliding motility. I use tools ranging from bacterial genetics, protein biochemistry, microscopy and computational biology. Outside the lab, I like capturing stories on CMOS sensors.',
      photo: require('../../public/images/Jitendra Gosai.png')
    },
    {
      name: 'Em Henderson',
      role: 'PhD candidate',
      focus: 'Type 9 secretion system machinery',
      about: 'The wide array of microbial communities and the level of complexity to which such small organisms can achieve has always been a fascinating topic to me. During my undergraduate research career at Illinois State University, I focused on the metabolism taking place within Staphylococcal species. I have now transitioned into studying bacterial secretion system machinery, specifically the type  9 secretion system, that certain species utilize in order to carry out functions, like gliding motility. In my free time I enjoy doing puzzles, golfing, and enjoying the Arizona sun!',
      photo: require('../../public/images/Em Henderson.png')
    },
    {
      name: 'Sofia Rocha',
      role: 'PhD candidate',
      focus: 'How the T9SS and the human oral microbiome influence each other',
      about: 'I am a 4th year PhD student in Microbiology. For my undergraduate, I studied at ASU with a major in Microbiology with a minor in Spanish. I joined the Shrivastava lab as an undergraduate researcher focusing on the role of motility within the human oral microbiome. My current research focuses on the Type 9 Secretion System and the human microbiome and how they influence each other. I am fascinated by the unseen world and love to look at the world at the microscopic level. My hobbies include hiking and traveling with my dogs and family.',
      photo: require('../../public/images/Sofia Rocha.png')
    },
    {
      name: 'Pavani Dadi',
      role: 'PhD candidate',
      focus: 'Gut microbial enzymes, their metabolites, and human physiology',
      about: 'I am a fourth-year Ph.D. student in Dr. Shrivastava\'s and Dr. Shah\'s labs, researching gut microbial enzymes and their metabolites influence on human physiology. Currently, we\'re focused on in-vitro characterization of enzymes from gut Bacteroides. In the future, I plan to explore the genetic manipulation of Bacteroides to study their potential links to neurodegenerative diseases. Outside of research, I enjoy cooking, painting, and drawing.',
      photo: require('../../public/images/Pavani Dadi.png')
    },
    {
      name: 'Samyabrata Sen',
      role: 'PhD candidate',
      focus: 'T9SS in gliding motility and the microbiome\'s response to diet',
      about: 'I am a 4th year PhD student studying how the Type IX Secretion System (T9SS) powers both the gliding motility of Flavobacterium johnsoniae and shapes the microbiome’s response to diet. By linking microbial movement to community dynamics, my work aims to reveal how microscopic mechanisms influence health. Outside of research, I enjoy writing, soccer, playing FIFA on Xbox, and photographing the skies of Tempe.',
      photo: require('../../public/images/Samyabrata Sen.png')
    },
    {
      name: 'Armon Malaekeh',
      role: 'PhD student',
      focus: 'Collective behavior and zorbing in Flavobacterium johnsoniae',
      about: 'I am a 2nd-year Biology PhD student in the Shrivastava Lab and have received my B.S. and M.S. in Biology at ASU. I am interested in bacterial motility in relation to microbiome community development. My current research outlook is based on the collective behavior of Flavobacterium Johnsonaiae and their unique zorbing properties. Understanding these dynamics can beneficially impact real-world applications such as microbiome health and agriculture, infection control, and biomaterials. Outside of the lab I enjoy spending time with my cat Bloo, catching a good happy hour, and doing outside activities with friends.',
      photo: require('../../public/images/Armon Malaekeh.png')
    },
    {
      name: 'Saniya Bhatnagar',
      role: 'PhD student',
      focus: 'Computational and machine learning models of gliding motility',
      about: 'I am a First year Evolutionary Biology PhD student in the Shrivastava Lab. I earned my B.S. in Computer Science from ASU in May 2026. I have always been drawn to biology, especially microbiology, and my research brings computation and microbiology together. I study bacterial gliding motility in Flavobacterium johnsoniae using stochastic and computational modeling, and I\'m especially interested in how AI and machine learning can help us understand microbial behavior. Going forward, I hope to build a career in computational biology and bioinformatics, doing research that brings together computation, microbiology and genetics. Outside the lab, I enjoy listening to music, crocheting, and spending time with friends and family.',
      photo: require('../../public/images/Saniya Bhatnagar.png')
    },
    {
      name: 'Blue Tartevet',
      role: 'PhD student',
      focus: 'Structure and function of core T9SS proteins',
      about: 'I am pursuing an M.S. in Molecular & Cellular Biology, and have received my B.S. in Microbiology from North Carolina State University. My undergraduate studies were in plant pathology, but my current research is focused on the structure and function of core T9SS proteins in Flavobacterium johnsoniae. Outside of the lab, I enjoy playing pool, cosplaying at local conventions, and experimenting with sound on my electric bass.',
      photo: require('../../public/images/Emmiblue Tartevet.png')
    },
    {
      name: 'Dhrithi Bhat',
      role: 'Research Technician',
      focus: 'Computational study of bacterial cells',
      about: 'I am currently pursuing a Master’s degree in Computational Life Sciences, building on my undergraduate background in Biotechnology. My research primarily lies in the field of Computational Biology, where I explore biological systems through data-driven and model-based approaches. I have previously worked on Molecular Docking and Dynamics studies, focusing on understanding disease mechanisms in Rheumatoid Arthritis and Alzheimer’s. At present, my research is centred on the computational study of bacterial cells. Beyond academics, I am a trained classical vocalist and have debuted as a playback singer. P.S. I can lose track of time in a library or a cozy café with a good book in hand!',
      photo: require('../../public/images/Dhrithi Bhat.png')
    },
     {
      name: 'Ravi Manchikalapati',
      role: 'Undergraduate researcher',
      focus: 'Microbes in human health and bacterial surface movement',
      about: 'I am currently studying Biomedical Sciences with a Certificate in Computational Life Sciences. I plan to pursue further education in medicine while continuing my research career, with the goal of advancing biomedical science. My interests lie in exploring the ways microbes affect human health and in investigating the processes governing bacterial movement across surfaces. I enjoy working out in the gym, spending time with friends and family, cooking, and listening to music.',
      photo: require('../../public/images/Ravi Manchikalapati.png')
    },
  ],

  // Former lab members. "role" is optional (leave it as '' if unknown).
  alumni: [
    { name: 'Abhishek Trivedi, PhD', role: '', photo: require('../../public/images/Abhishek Trivedi.png') },
    { name: 'Indraneel Vairagare', role: '', photo: require('../../public/images/Indraneel Vairagare.png') },
    { name: 'Amanda Zdimal, PhD', role: '', photo: require('../../public/images/Amanda Zdimal.png') },
    { name: 'Taryn Collins', role: '', photo: require('../../public/images/Taryn Collins.png') },
    { name: 'Riya Garg', role: '', photo: require('../../public/images/Riya Garg.png') },
    { name: 'Arad Arasteh', role: '', photo: require('../../public/images/Arad Arasteh.png') },
    { name: 'Maxim Averbukh', role: '', photo: require('../../public/images/Maxim Averbukh.png') },
    { name: 'Kaxandra Nessie', role: '', photo: require('../../public/images/Kaxandra Nessie.png') },
    { name: 'Madeleine Zheng', role: '', photo: require('../../public/images/Madeleine Zheng.png') },
    { name: 'Claudia Brouwer', role: '', photo: require('../../public/images/Claudia Brouwer.png') },
    { name: 'Nishoni Huber', role: '', photo: require('../../public/images/Nishoni Huber.png') }
  ]
}

export default content