import offerImg6 from '../assets/images/f6.jpg';
import offerImg7 from '../assets/images/f7.jpg';
import offerImg8 from '../assets/images/f8.jpg';
import offerImg9 from '../assets/images/f9.jpg';

// Promotional offer cards shown in the "Best Offers For You" section.
const offers = [
  {
    id: 'food50',
    title: '50% OFF',
    subtitle: 'On All Orders',
    code: 'FOOD50',
    color: 'yellow',
    buttonClass: 'btn-danger',
    image: offerImg6,
  },
  {
    id: 'free-delivery',
    title: 'FREE DELIVERY',
    subtitle: 'Above ₹199',
    code: 'FREE',
    color: 'green',
    buttonClass: 'btn-success',
    image: offerImg7,
  },
  {
    id: 'bogo',
    title: 'BUY 1 GET 1',
    subtitle: 'Selected Items',
    code: 'BOGO',
    color: 'orange',
    buttonClass: 'btn-dark',
    image: offerImg8,
  },
  {
    id: 'flat100',
    title: '₹100 OFF',
    subtitle: 'Above ₹399',
    code: 'FLAT100',
    color: 'blue',
    buttonClass: 'btn-primary',
    image: offerImg9,
  },
];

export default offers;
