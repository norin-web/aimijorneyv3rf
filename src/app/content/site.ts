export const site = {
  name: 'Midjourney',
  appStoreId: null as string | null,
  email: null as string | null,
  privacy: null as string | null,
  terms: null as string | null,
};
export const features = [
  { id: 'images', title: 'Start with an idea.', name: 'Images', image: 'create.jpg', art: 'art-forest.jpg', description: 'Describe what you imagine. Add a reference image and use Prompt Enhancer to explore a more detailed direction.' },
  { id: 'video', title: 'Let it move.', name: 'Video', image: 'result.jpg', art: 'art-tower.jpg', description: 'Take an idea into video. Explore motion alongside your image creations, from the same place.' },
  { id: 'styles', title: 'Find your point of view.', name: 'Styles', image: 'styles.jpg', art: 'art-portrait.jpg', description: 'Explore the style gallery and choose a visual direction for your next creation.' },
  { id: 'edit', title: 'Make it your own.', name: 'Edit', image: 'edit.jpg', art: 'art-robot.jpg', description: 'Open a creation in Edit, refine its direction and keep exploring the idea.' },
  { id: 'history', title: 'Keep the inspiration.', name: 'History', image: 'history.jpg', art: 'art-forest.jpg', description: 'Revisit images and videos in History. Open a creation to return to the result.' },
];
export const artwork = [
  { file: 'art-forest.jpg', title: 'An imagined forest', category: 'Worlds' },
  { file: 'art-portrait.jpg', title: 'A different perspective', category: 'Portraits' },
  { file: 'art-robot.jpg', title: 'A character of its own', category: 'Characters' },
  { file: 'art-tower.jpg', title: 'Somewhere beyond', category: 'Worlds' },
];
export const faqs = [
  { topic: 'Creating', question: 'Where do I start?', answer: 'Open Create and enter a description of the image you have in mind. You can also add a reference image before creating.' },
  { topic: 'Creating', question: 'What does Prompt Enhancer do?', answer: 'Prompt Enhancer helps develop your prompt into a more detailed description. Review the text and adjust it to match your idea.' },
  { topic: 'Creating', question: 'Can I create videos?', answer: 'The application includes image and video creation. Choose the type of creation you want to explore.' },
  { topic: 'Styles & editing', question: 'How do I explore a different look?', answer: 'Browse Styles to find a visual direction. Choose a style, then use a prompt to describe your own idea.' },
  { topic: 'Styles & editing', question: 'Can I work on an existing creation?', answer: 'Open a creation and explore the Edit controls. You can develop the idea further rather than starting with a new subject.' },
  { topic: 'History', question: 'Where can I find my previous creations?', answer: 'Open History to browse your images and videos. Select a creation to view the result again.' },
  { topic: 'History', question: 'Why might a result look different from my idea?', answer: 'AI interprets your description and reference. Try specifying the subject, setting and visual style more clearly, then review the next result.' },
];
