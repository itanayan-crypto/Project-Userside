import groupOrderImg from '../assets/images/grpord.png';
import homemadeImg from '../assets/images/homefood.png';
import smartHealthImg from '../assets/images/smarthel.png';

// FoodMitra's feature/service highlights shown as wide horizontal-scroll cards.
const services = [
  {
    id: 'ai-mood',
    title: 'AI Mood Based Food Recommendation',
    subtitle: 'Personalized meals based on mood and preferences',
    description:
      'Uses mood detection, recent cravings, and health goals to recommend meals that feel perfect for your current mood.',
    features: ['Emotion-aware meal picks', 'Smart dietary matching', 'Meal options ranked by mood fit'],
    image: 'https://i.pinimg.com/736x/2b/a7/51/2ba751298a07cacb79d8278217cde93a.jpg',
  },
  {
    id: 'group-ordering',
    title: 'Group Ordering System',
    subtitle: 'Easy splitting and group checkout',
    description:
      'Build a shared meal, invite friends, and let everyone pay their share while one order stays synced.',
    features: ['Automatic bill splitting', 'Shared cart collaboration', 'Invite friends by link'],
    image: groupOrderImg,
  },
  {
    id: 'homemade-tiffin',
    title: 'Homemade Food & Tiffin Support',
    subtitle: 'Local homemade meals and daily tiffin plans',
    description:
      'Connects you to trusted home cooks for nutritious, homemade daily meals, tiffin subscriptions and comfort food options.',
    features: ['Verified local cooks', 'Custom meal plans', 'Daily tiffin delivery'],
    image: homemadeImg,
  },
  {
    id: 'smart-health-filter',
    title: 'Smart Health Food Filter',
    subtitle: 'Filter by calories, allergies and dietary needs',
    description:
      'Find meals that meet your specific health criteria with allergy-safe filters and nutrition-aware search.',
    features: ['Allergen and diet filters', 'Nutrient breakdown labels', 'Healthy meal suggestions'],
    image: smartHealthImg,
  },
  {
    id: 'catering',
    title: 'Catering Services',
    subtitle: 'Events, parties and corporate catering',
    description:
      'Plan events with customized menus, professional service, and seamless delivery for corporate lunches, weddings, and celebrations.',
    features: ['Tailored event menus', 'On-site service support', 'Flexible headcount options'],
    image: 'https://i.pinimg.com/1200x/9a/34/9e/9a349e58d9c9ceed059e0f8cf0d8d777.jpg',
  },
  {
    id: 'smart-subscription',
    title: 'Smart Subscription',
    subtitle: 'Auto-orders, plans and savings',
    description:
      'Subscribe to your favorite meals, schedule deliveries in advance, and unlock discounts on recurring orders.',
    features: ['Recurring meal planning', 'Pause or reschedule anytime', 'Exclusive subscriber perks'],
    image: 'https://i.pinimg.com/736x/a2/61/3d/a2613daf6af613fccc29ff99a1eab2f6.jpg',
  },
  {
    id: 'hyperlocal-delivery',
    title: 'Hyperlocal Delivery',
    subtitle: 'Fast delivery within your neighbourhood',
    description:
      'Enjoy urgent deliveries from nearby kitchens with live tracking, priority couriers, and fast local dispatch.',
    features: ['Local partner couriers', 'Real-time tracking', 'Express delivery mode'],
    image: 'https://i.pinimg.com/736x/fe/be/67/febe67e66916e64076d8a4d3525d5111.jpg',
  },
];

export default services;
