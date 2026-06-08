export const plans = {
  free: {
    name: 'Free',
    price: 0,
    currency: '₹',
    period: '/month',
    description: 'Everything you need to start your halal audio journey.',
    features: [
      { label: 'Quality', value: '160 kbps standard' },
      { label: 'Ads', value: 'Minimal' },
      { label: 'Library access', value: 'Full' },
      { label: 'Devices', value: 'Up to 3' },
    ],
  },
  premium: {
    name: 'Premium',
    price: 49,
    currency: '₹',
    period: '/month',
    description: 'The full lossless experience. Unlocked, unlimited, uncompromised.',
    features: [
      { label: 'Quality', value: '24-bit / 192 kHz' },
      { label: 'Ads', value: 'Zero' },
      { label: 'Offline downloads', value: 'Unlimited' },
      { label: 'Devices', value: 'Unlimited' },
    ],
  },
};
