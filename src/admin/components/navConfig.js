import {
  DashboardIcon,
  OrdersIcon,
  AnalyticsIcon,
  BellIcon,
  AiIcon,
  GroupIcon,
  TiffinIcon,
  HealthIcon,
  CateringIcon,
  SubscriptionIcon,
  HyperlocalIcon,
  ProductsIcon,
  OffersIcon,
  ReviewsIcon,
  ReportsIcon,
  PayoutsIcon,
  StoreSettingsIcon,
  ProfileIcon,
  HelpIcon,
  DashboardIcon as CategoriesIcon,
} from './icons';

// Sidebar structure: each group renders a label + a list of nav items.
// `page` matches the route segment under /admin/*.
const navGroups = [
  {
    label: 'Core',
    items: [
      { page: '', label: 'Dashboard', icon: DashboardIcon },
      { page: 'orders', label: 'Orders', icon: OrdersIcon, badge: { type: 'num', value: '12' } },
      { page: 'analytics', label: 'Analytics', icon: AnalyticsIcon },
      { page: 'notifications', label: 'Notifications', icon: BellIcon, badge: { type: 'num', value: '10' } },
    ],
  },
  {
    label: 'Features',
    items: [
      { page: 'ai-recommendations', label: 'AI Recommendations', icon: AiIcon, badge: { type: 'new', value: 'New' } },
      { page: 'group-orders', label: 'Group Orders', icon: GroupIcon },
      { page: 'tiffin', label: 'Tiffin & Homemade', icon: TiffinIcon },
      { page: 'health', label: 'Health Filter', icon: HealthIcon },
      { page: 'catering', label: 'Catering', icon: CateringIcon },
      { page: 'subscriptions', label: 'Subscriptions', icon: SubscriptionIcon },
      { page: 'hyperlocal', label: 'Hyperlocal', icon: HyperlocalIcon },
    ],
  },
  {
    label: 'Store',
    items: [
      { page: 'products', label: 'Products', icon: ProductsIcon },
      { page: 'categories', label: 'Categories', icon: CategoriesIcon },
      { page: 'offers', label: 'Offers & Coupons', icon: OffersIcon },
      { page: 'reviews', label: 'Reviews', icon: ReviewsIcon },
      { page: 'reports', label: 'Reports', icon: ReportsIcon },
      { page: 'payouts', label: 'Payouts', icon: PayoutsIcon },
    ],
  },
];

const settingsItems = [
  { page: 'store-settings', label: 'Store Settings', icon: StoreSettingsIcon },
  { page: 'profile-settings', label: 'Profile Settings', icon: ProfileIcon },
  { page: 'help', label: 'Help & Support', icon: HelpIcon },
];

// Maps a route segment to the title shown in the topbar breadcrumb.
export const pageNames = {
  '': 'Dashboard',
  orders: 'Orders',
  analytics: 'Analytics',
  notifications: 'Notifications',
  'ai-recommendations': 'AI Recommendations',
  'group-orders': 'Group Orders',
  tiffin: 'Tiffin & Homemade',
  health: 'Health Filter',
  catering: 'Catering',
  subscriptions: 'Subscriptions',
  hyperlocal: 'Hyperlocal Delivery',
  products: 'Products',
  categories: 'Categories',
  offers: 'Offers & Coupons',
  reviews: 'Reviews',
  reports: 'Reports',
  payouts: 'Payouts',
  'store-settings': 'Store Settings',
  'profile-settings': 'Profile Settings',
  help: 'Help & Support',
};

export { navGroups, settingsItems };
