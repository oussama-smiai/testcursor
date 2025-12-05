import { Property } from './types'

const properties: Property[] = [
  {
    id: '1',
    name: 'Luxury Ocean View Resort',
    type: 'Resort',
    location: 'Miami Beach, Florida',
    rating: 9.2,
    reviewScore: 'Superb',
    reviews: 1245,
    pricePerNight: 299,
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
    ],
    amenities: ['Free WiFi', 'Swimming Pool', 'Restaurant', 'Gym', 'Free Parking', 'Air Conditioning'],
    description: 'Experience luxury at its finest in our oceanfront resort. With stunning views, world-class amenities, and exceptional service, your stay will be unforgettable. Each room features modern decor, premium bedding, and private balconies overlooking the crystal-clear waters.',
    discount: 15,
    taxes: true,
    guestReviews: [
      {
        author: 'Sarah Johnson',
        rating: 9.5,
        date: 'November 2024',
        comment: 'Absolutely stunning resort! The ocean view from our room was breathtaking. Staff was incredibly friendly and accommodating. Will definitely return!'
      },
      {
        author: 'Michael Chen',
        rating: 9.0,
        date: 'October 2024',
        comment: 'Great location, beautiful facilities. The pool area is amazing and the restaurant serves excellent food. Highly recommend for a relaxing getaway.'
      },
      {
        author: 'Emma Williams',
        rating: 9.2,
        date: 'September 2024',
        comment: 'Perfect vacation spot! Clean rooms, amazing amenities, and the beach is right there. The spa treatments were incredible too.'
      }
    ]
  },
  {
    id: '2',
    name: 'Downtown Modern Hotel',
    type: 'Hotel',
    location: 'New York City, New York',
    rating: 8.7,
    reviewScore: 'Excellent',
    reviews: 892,
    pricePerNight: 189,
    images: [
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800',
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800',
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800',
    ],
    amenities: ['Free WiFi', 'Restaurant', 'Gym', 'Air Conditioning'],
    description: 'Located in the heart of Manhattan, our modern hotel offers the perfect base for exploring the city. Contemporary design meets comfort with spacious rooms, high-speed internet, and a rooftop bar with panoramic city views.',
    taxes: true,
    guestReviews: [
      {
        author: 'David Martinez',
        rating: 8.8,
        date: 'November 2024',
        comment: 'Perfect location for exploring NYC! Walking distance to everything. Modern rooms and helpful staff.'
      },
      {
        author: 'Lisa Anderson',
        rating: 8.5,
        date: 'October 2024',
        comment: 'Great hotel in a prime location. Rooms are clean and comfortable. The rooftop bar is a nice touch.'
      }
    ]
  },
  {
    id: '3',
    name: 'Cozy Mountain Cabin',
    type: 'Villa',
    location: 'Aspen, Colorado',
    rating: 9.5,
    reviewScore: 'Exceptional',
    reviews: 456,
    pricePerNight: 350,
    images: [
      'https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800',
      'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=800',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
    ],
    amenities: ['Free WiFi', 'Free Parking', 'Gym'],
    description: 'Escape to the mountains in our luxurious cabin retreat. Perfect for ski enthusiasts and nature lovers, featuring rustic elegance, a stone fireplace, hot tub, and stunning mountain views from every window.',
    discount: 20,
    taxes: true,
    guestReviews: [
      {
        author: 'Robert Taylor',
        rating: 9.8,
        date: 'December 2024',
        comment: 'Magical mountain getaway! The cabin exceeded our expectations. Cozy, well-equipped, and the hot tub after skiing was perfect!'
      },
      {
        author: 'Jennifer Brown',
        rating: 9.3,
        date: 'November 2024',
        comment: 'Beautiful property with amazing views. Very private and peaceful. Great for a romantic weekend.'
      }
    ]
  },
  {
    id: '4',
    name: 'Beachfront Paradise Hotel',
    type: 'Hotel',
    location: 'Malibu, California',
    rating: 9.0,
    reviewScore: 'Wonderful',
    reviews: 678,
    pricePerNight: 275,
    images: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800',
      'https://images.unsplash.com/photo-1568084680786-a84f91d1153c?w=800',
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800',
    ],
    amenities: ['Free WiFi', 'Swimming Pool', 'Restaurant', 'Free Parking', 'Air Conditioning'],
    description: 'Wake up to the sound of waves in our beachfront hotel. Direct beach access, ocean-view rooms, and California coastal cuisine make this the perfect seaside escape.',
    taxes: true,
    guestReviews: [
      {
        author: 'Amanda Wilson',
        rating: 9.1,
        date: 'October 2024',
        comment: 'Beautiful beachfront location! Rooms are spacious and clean. Loved the direct beach access and sunset views.'
      },
      {
        author: 'Christopher Lee',
        rating: 8.9,
        date: 'September 2024',
        comment: 'Great hotel with excellent amenities. The restaurant has delicious seafood and the pool area is well-maintained.'
      }
    ]
  },
  {
    id: '5',
    name: 'Urban Loft Apartment',
    type: 'Apartment',
    location: 'San Francisco, California',
    rating: 8.5,
    reviewScore: 'Very Good',
    reviews: 324,
    pricePerNight: 159,
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
      'https://images.unsplash.com/photo-1502672260066-6bc35f0a8743?w=800',
      'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=800',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800',
    ],
    amenities: ['Free WiFi', 'Free Parking', 'Air Conditioning'],
    description: 'Modern loft apartment in the heart of San Francisco. Industrial-chic design with exposed brick, high ceilings, and a fully equipped kitchen. Perfect for extended stays.',
    taxes: true,
    guestReviews: [
      {
        author: 'Daniel Garcia',
        rating: 8.7,
        date: 'November 2024',
        comment: 'Stylish apartment with great location. Kitchen was well-equipped and the space felt very homey.'
      },
      {
        author: 'Michelle Thompson',
        rating: 8.3,
        date: 'October 2024',
        comment: 'Nice loft with good amenities. Close to public transportation and restaurants. Would stay again.'
      }
    ]
  },
  {
    id: '6',
    name: 'Historic Downtown Inn',
    type: 'Hotel',
    location: 'Boston, Massachusetts',
    rating: 8.8,
    reviewScore: 'Excellent',
    reviews: 567,
    pricePerNight: 195,
    images: [
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800',
      'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=800',
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800',
      'https://images.unsplash.com/photo-1596436889106-be35e843f974?w=800',
    ],
    amenities: ['Free WiFi', 'Restaurant', 'Air Conditioning'],
    description: 'Stay in a piece of history at our beautifully restored inn. Classic New England charm meets modern comfort in the heart of historic Boston.',
    discount: 10,
    taxes: true,
    guestReviews: [
      {
        author: 'Patricia Moore',
        rating: 9.0,
        date: 'October 2024',
        comment: 'Charming historic hotel with character. Staff was wonderful and the location is perfect for walking tours.'
      },
      {
        author: 'James White',
        rating: 8.6,
        date: 'September 2024',
        comment: 'Lovely inn with lots of history. Comfortable rooms and delicious breakfast. Great value.'
      }
    ]
  },
  {
    id: '7',
    name: 'Desert Oasis Resort',
    type: 'Resort',
    location: 'Scottsdale, Arizona',
    rating: 9.1,
    reviewScore: 'Superb',
    reviews: 789,
    pricePerNight: 245,
    images: [
      'https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
      'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800',
    ],
    amenities: ['Free WiFi', 'Swimming Pool', 'Restaurant', 'Gym', 'Free Parking', 'Air Conditioning'],
    description: 'Luxury desert resort featuring Spanish colonial architecture, championship golf course, and world-class spa. Surrounded by stunning Sonoran Desert landscapes.',
    discount: 25,
    taxes: true,
    guestReviews: [
      {
        author: 'Karen Martinez',
        rating: 9.4,
        date: 'November 2024',
        comment: 'Absolutely gorgeous resort! The spa was incredible and the desert views are breathtaking. Perfect for relaxation.'
      },
      {
        author: 'Steven Clark',
        rating: 8.8,
        date: 'October 2024',
        comment: 'Beautiful property with excellent facilities. Golf course is challenging and well-maintained. Great service throughout.'
      }
    ]
  },
  {
    id: '8',
    name: 'Lakeside Retreat Villa',
    type: 'Villa',
    location: 'Lake Tahoe, Nevada',
    rating: 9.3,
    reviewScore: 'Superb',
    reviews: 412,
    pricePerNight: 425,
    images: [
      'https://images.unsplash.com/photo-1559908381-0e900c8c85c7?w=800',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800',
      'https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
    ],
    amenities: ['Free WiFi', 'Swimming Pool', 'Free Parking', 'Gym'],
    description: 'Spectacular lakeside villa with private dock and panoramic mountain views. Spacious interiors, gourmet kitchen, and outdoor living spaces perfect for entertaining.',
    taxes: true,
    guestReviews: [
      {
        author: 'Rebecca Adams',
        rating: 9.5,
        date: 'December 2024',
        comment: 'Dream vacation home! The views are incredible and the house has everything you could need. Private dock was a huge plus.'
      },
      {
        author: 'Thomas Jackson',
        rating: 9.1,
        date: 'November 2024',
        comment: 'Stunning property in a perfect location. Very spacious and well-appointed. Great for families or groups.'
      }
    ]
  },
]

export function getProperties(): Property[] {
  return properties
}

export function getPropertyById(id: string): Property | undefined {
  return properties.find(p => p.id === id)
}
