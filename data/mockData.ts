export type Post = {
  id: string;
  title: string;
  content: string;
  subreddit: string;
  subredditIcon: string;
  author: string;
  votes: number;
  commentCount: number;
  timeAgo: string;
  flair?: string;
  flairColor?: string;
  isImage?: boolean;
  imageUrl?: string;
  awards: Award[];
  nsfw?: boolean;
  spoiler?: boolean;
};

export type Award = {
  id: string;
  emoji: string;
  count: number;
};

export type Comment = {
  id: string;
  author: string;
  content: string;
  votes: number;
  timeAgo: string;
  replies: Comment[];
  depth: number;
};

export type Subreddit = {
  id: string;
  name: string;
  displayName: string;
  description: string;
  memberCount: number;
  onlineCount: number;
  icon: string;
  bannerColor: string;
  joined: boolean;
};

export const subreddits: Subreddit[] = [
  {
    id: '1',
    name: 'programming',
    displayName: 'r/programming',
    description: 'Computer Programming',
    memberCount: 6800000,
    onlineCount: 12500,
    icon: '💻',
    bannerColor: '#0079D3',
    joined: true,
  },
  {
    id: '2',
    name: 'worldnews',
    displayName: 'r/worldnews',
    description: 'A place for major news from around the world, excluding US-internal news.',
    memberCount: 32000000,
    onlineCount: 45000,
    icon: '🌍',
    bannerColor: '#1A1A1B',
    joined: true,
  },
  {
    id: '3',
    name: 'gaming',
    displayName: 'r/gaming',
    description: 'A subreddit for (almost) anything related to games.',
    memberCount: 41000000,
    onlineCount: 98000,
    icon: '🎮',
    bannerColor: '#FF4500',
    joined: false,
  },
  {
    id: '4',
    name: 'science',
    displayName: 'r/science',
    description: 'Share and discuss the latest scientific findings.',
    memberCount: 31000000,
    onlineCount: 8500,
    icon: '🔬',
    bannerColor: '#46D160',
    joined: true,
  },
  {
    id: '5',
    name: 'cats',
    displayName: 'r/cats',
    description: 'Pictures, videos, articles and questions featuring cats.',
    memberCount: 4900000,
    onlineCount: 6200,
    icon: '🐱',
    bannerColor: '#FF585B',
    joined: false,
  },
  {
    id: '6',
    name: 'movies',
    displayName: 'r/movies',
    description: 'News and discussion about major motion pictures.',
    memberCount: 32000000,
    onlineCount: 21000,
    icon: '🎬',
    bannerColor: '#FFB000',
    joined: true,
  },
];

export const posts: Post[] = [
  {
    id: '1',
    title: 'I built a full-stack app in a weekend using only open source tools — here\'s what I learned',
    content: 'After months of hearing about Next.js, Prisma, and tRPC, I finally sat down and built something real. Here are my honest thoughts...',
    subreddit: 'programming',
    subredditIcon: '💻',
    author: 'devhobbyist42',
    votes: 47823,
    commentCount: 1204,
    timeAgo: '6h',
    flair: 'Project',
    flairColor: '#0079D3',
    awards: [
      { id: 'a1', emoji: '🏅', count: 3 },
      { id: 'a2', emoji: '✨', count: 1 },
    ],
  },
  {
    id: '2',
    title: 'Scientists discover new species of deep-sea creature that produces its own light through bioluminescence never seen before',
    content: '',
    subreddit: 'science',
    subredditIcon: '🔬',
    author: 'oceanexplorer99',
    votes: 123456,
    commentCount: 2341,
    timeAgo: '2h',
    flair: 'Biology',
    flairColor: '#46D160',
    isImage: true,
    imageUrl: 'https://picsum.photos/seed/deep/400/300',
    awards: [
      { id: 'b1', emoji: '🥇', count: 12 },
      { id: 'b2', emoji: '🏅', count: 5 },
      { id: 'b3', emoji: '✨', count: 2 },
    ],
  },
  {
    id: '3',
    title: 'My cat decided that my keyboard is her personal sleeping spot during every single one of my meetings',
    content: 'Three Zoom calls today. Three interruptions. Zero regrets.',
    subreddit: 'cats',
    subredditIcon: '🐱',
    author: 'whiskersmom_2018',
    votes: 89234,
    commentCount: 876,
    timeAgo: '4h',
    isImage: true,
    imageUrl: 'https://picsum.photos/seed/cat/400/400',
    awards: [
      { id: 'c1', emoji: '😂', count: 8 },
    ],
  },
  {
    id: '4',
    title: 'Major studios announce simultaneous theatrical and streaming releases will continue indefinitely',
    content: 'After the pandemic-era experiment proved profitable, the industry is making this a permanent strategy.',
    subreddit: 'movies',
    subredditIcon: '🎬',
    author: 'cinephile_real',
    votes: 34120,
    commentCount: 5678,
    timeAgo: '8h',
    flair: 'Industry',
    flairColor: '#FFB000',
    awards: [],
  },
  {
    id: '5',
    title: 'This open world RPG was released in 2003 and I\'m still finding new things 20 years later',
    content: 'Morrowind continues to surprise me. The depth of the world-building is unmatched even by modern standards.',
    subreddit: 'gaming',
    subredditIcon: '🎮',
    author: 'retrogamer_fan',
    votes: 65432,
    commentCount: 3421,
    timeAgo: '12h',
    flair: 'Discussion',
    flairColor: '#FF4500',
    awards: [
      { id: 'd1', emoji: '🥇', count: 4 },
      { id: 'd2', emoji: '🏅', count: 9 },
    ],
  },
  {
    id: '6',
    title: 'Global renewable energy capacity surpasses fossil fuels for the first time in recorded history',
    content: 'The milestone was reached as solar and wind installations accelerated across Asia, Europe and the Americas.',
    subreddit: 'worldnews',
    subredditIcon: '🌍',
    author: 'greenfuture_news',
    votes: 201034,
    commentCount: 8923,
    timeAgo: '1h',
    flair: 'Environment',
    flairColor: '#46D160',
    awards: [
      { id: 'e1', emoji: '🥇', count: 22 },
      { id: 'e2', emoji: '✨', count: 15 },
      { id: 'e3', emoji: '🏅', count: 7 },
    ],
  },
  {
    id: '7',
    title: 'After 10 years of learning, I finally understand pointers in C',
    content: 'It just clicked today. A pointer is just a variable that stores a memory address. That\'s it. Why did that take me 10 years?',
    subreddit: 'programming',
    subredditIcon: '💻',
    author: 'newbie_forever',
    votes: 43210,
    commentCount: 623,
    timeAgo: '3h',
    flair: 'Learning',
    flairColor: '#FF585B',
    awards: [
      { id: 'f1', emoji: '😂', count: 14 },
      { id: 'f2', emoji: '🏅', count: 2 },
    ],
  },
  {
    id: '8',
    title: 'New study links ultra-processed foods to 32 different adverse health outcomes',
    content: 'Researchers analyzed data from 10 million people across 45 countries over a 30-year period.',
    subreddit: 'science',
    subredditIcon: '🔬',
    author: 'dr_healthwatch',
    votes: 78900,
    commentCount: 2190,
    timeAgo: '5h',
    flair: 'Health',
    flairColor: '#FF4500',
    awards: [{ id: 'g1', emoji: '🥇', count: 6 }],
  },
];

export const getCommentsForPost = (postId: string): Comment[] => [
  {
    id: 'cm1',
    author: 'techguru_x',
    content: 'This is exactly the kind of content I come here for. Great writeup!',
    votes: 3421,
    timeAgo: '5h',
    depth: 0,
    replies: [
      {
        id: 'cm1a',
        author: 'devhobbyist42',
        content: 'Thanks! Spent a lot of time on this one. Happy it resonated.',
        votes: 890,
        timeAgo: '4h',
        depth: 1,
        replies: [
          {
            id: 'cm1a1',
            author: 'curious_coder',
            content: 'What was the hardest part to figure out?',
            votes: 234,
            timeAgo: '3h',
            depth: 2,
            replies: [],
          },
        ],
      },
    ],
  },
  {
    id: 'cm2',
    author: 'skeptical_sam',
    content: 'I\'ve tried similar approaches and always hit a wall with authentication. How did you handle that?',
    votes: 1823,
    timeAgo: '5h',
    depth: 0,
    replies: [
      {
        id: 'cm2a',
        author: 'auth_expert',
        content: 'NextAuth.js is the go-to for this. Handles OAuth and credentials with minimal config.',
        votes: 945,
        timeAgo: '4h',
        depth: 1,
        replies: [],
      },
    ],
  },
  {
    id: 'cm3',
    author: 'lurker_speaks',
    content: 'Long time lurker, first time commenter. This post finally got me to make an account. Bookmarked.',
    votes: 4567,
    timeAgo: '4h',
    depth: 0,
    replies: [],
  },
  {
    id: 'cm4',
    author: 'pedantic_pete',
    content: 'Technically, tRPC isn\'t full-stack on its own — it\'s a type-safe API layer. But great post overall!',
    votes: 234,
    timeAgo: '3h',
    depth: 0,
    replies: [
      {
        id: 'cm4a',
        author: 'devhobbyist42',
        content: 'Fair point! I was using it loosely. Updated the post to be more accurate.',
        votes: 567,
        timeAgo: '2h',
        depth: 1,
        replies: [],
      },
    ],
  },
  {
    id: 'cm5',
    author: 'night_owl_dev',
    content: 'Just finished reading the whole thing. The section on database migrations was eye-opening. Will share with my team.',
    votes: 890,
    timeAgo: '2h',
    depth: 0,
    replies: [],
  },
];

export const formatVotes = (votes: number): string => {
  if (votes >= 1000000) return `${(votes / 1000000).toFixed(1)}M`;
  if (votes >= 1000) return `${(votes / 1000).toFixed(1)}k`;
  return votes.toString();
};

export const formatMembers = (count: number): string => {
  if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
  if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
  return count.toString();
};
