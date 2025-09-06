import {Linking} from 'react-native';
import Colors from './Colors';
import {Icons} from './Icons';
import Images from './Images';
import Metrix from './Metrix';
import NavigationService from './NavigationService';

export default class AppData {
  static TermsAndConditionData = {
    para1:
      'Praesent eleifend elit eu maximus accumsan. Vivamus mollis ut lacus vel ullamcorper. Mauris ac lobortis elit, eget cursus ex. Suspendisse potenti. Curabitur varius ligula vitae venenatis interdum. Vivamus commodo erat dignissim lacus pulvinar, a maximus dolor laoreet. Vestibulum a odio ante. Donec nec odio a libero condimentum vehicula vitae ac lacus. Nunc non sem ullamcorper sem ultricies cursus ut ut mi.\n',
    para2:
      'Maecenas viverra congue ligula, a ornare nisl sollicitudin vel. In cursus maximus tristique. Sed eget leo iaculis, luctus neque nec, facilisis libero. Nulla in lorem luctus, luctus felis ac, elementum metus. Proin varius aliquet eleifend. Donec blandit arcu id dignissim semper. Praesent lobortis justo sit amet purus accumsan placerat. Ut diam tellus, congue vitae pulvinar vel, iaculis eu tortor. Phasellus nulla orci, lobortis in odio eu, luctus convallis elit. Donec a laoreet ligula.\n',
    para3:
      ' Praesent eleifend elit eu maximus accumsan. Vivamus mollis ut lacus vel ullamcorper. Mauris ac lobortis elit, eget cursus ex. Suspendisse potenti. Curabitur varius ligula vitae venenatis interdum. Vivamus commodo erat dignissim lacus pulvinar, a maximus dolor laoreet. Vestibulum a odio ante. Donec nec odio a libero condimentum vehicula vitae ac lacus. Nunc non sem ullamcorper sem ultricies cursus ut ut mi.\n',
  };

  static accomodationData = [
    {
      id: '1',
      name: 'Hotels',
      image: Images.hotel,
      onPress: () => {},
    },
    {
      id: '2',
      name: 'Flights',
      image: Images.flightLocation,
      onPress: () => {},
    },
    {
      id: '3',
      name: 'Car Rentals',
      image: Images.car,
      onPress: () => {},
    },
    {
      id: '4',
      name: 'Events',
      image: Images.calendar,
      onPress: () => {},
    },
    {
      id: '5',
      name: 'Restaurants',
      image: Images.restaurantLocation,
      onPress: () => {},
    },
  ];

  static blogCategories = [
    'Hotels',
    'things to do',
    'Rentals',
    'Popular',
    'Best Places',
  ];

  static commentsData = [
    {
      id: '1',
      comment: '“This article is very insightful!”',
      userAvatar:
        'https://www.gravatar.com/avatar/205e460b479e2e5b48aec07710c08d50',
      userName: 'Reggina Philange',
    },
    {
      id: '2',
      comment:
        '“Nulla urna felis, dictum sed metus quis, facilisis iaculis libero. Sed eget ipsum rhoncus, dignissim libero sit amet, tempor lorem.”',
      userAvatar:
        'https://www.gravatar.com/avatar/205e460b479e2e5b48aec07710c08d50',
      userName: 'Richard Phillips',
    },
    {
      id: '3',
      comment:
        '“Nulla urna felis, dictum sed metus quis, facilisis iaculis libero. Sed eget ipsum rhoncus, dignissim libero sit amet, tempor lorem.”',
      userAvatar:
        'https://www.gravatar.com/avatar/205e460b479e2e5b48aec07710c08d50',
      userName: 'Fred Nilla',
    },
  ];

  static blogData = [
    {
      id: '1',
      title: 'Best Hotels in Singapore',
      desc: 'Mauris turpis elit, venenatis congue leo ac, egestas mollis nulla. Integer iaculis ligula purus. Proin condimentum sapien.',
      descDetail:
        ' Praesent eleifend elit eu maximus accumsan. Vivamus mollis ut lacus vel ullamcorper. Mauris ac lobortis elit, eget cursus ex. Suspendisse potenti. Curabitur varius ligula vitae venenatis interdum. Vivamus commodo erat dignissim lacus pulvinar, a maximus dolor laoreet. Vestibulum a odio ante. Donec nec odio a libero condimentum vehicula vitae ac lacus. Nunc non sem ullamcorper sem ultricies cursus ut ut mi.\n',
      banner: Images.blog1,
      userAvatar:
        'https://www.gravatar.com/avatar/205e460b479e2e5b48aec07710c08d50',
      userName: 'Reggina Philange',
    },
    {
      id: '2',
      title: 'Guide to selecting the perfect hotel',
      desc: 'Mauris turpis elit, venenatis congue leo ac, egestas mollis nulla. Integer iaculis ligula purus. Proin condimentum sapien.',
      descDetail:
        ' Praesent eleifend elit eu maximus accumsan. Vivamus mollis ut lacus vel ullamcorper. Mauris ac lobortis elit, eget cursus ex. Suspendisse potenti. Curabitur varius ligula vitae venenatis interdum. Vivamus commodo erat dignissim lacus pulvinar, a maximus dolor laoreet. Vestibulum a odio ante. Donec nec odio a libero condimentum vehicula vitae ac lacus. Nunc non sem ullamcorper sem ultricies cursus ut ut mi.\n',
      banner: Images.blog2,
      userAvatar:
        'https://www.gravatar.com/avatar/205e460b479e2e5b48aec07710c08d50',
      userName: 'Reggina Philange',
    },
  ];

  static cities = [
    {
      id: '1',
      name: 'Manhattan',
    },
    {
      id: '2',
      name: 'Kansas',
    },
    {
      id: '4',
      name: 'New York',
    },
    {
      id: '5',
      name: 'Chicago',
    },
  ];
  static cardData = [
    {
      id: '1',
      provider: 'mastercard',
      number: '**** **** 1234 5678',
      expiry: '07 29',
      cvc: '17342',
    },
    {
      id: '2',
      provider: 'mastercard',
      number: '**** **** 8765 4321',
      expiry: '12 43',
      cvc: '434354',
    },
    {
      id: '3',
      provider: 'visa',
      number: '**** **** 1234 5678',
      expiry: '10 28',
      cvc: '56767',
    },
  ];

  static plans = [
    {
      id: '1',
      name: 'Free Trial',
      desc: 'Aliquam id velit sollicitudin, ultrices neque quis, lacinia arcu. Donec condimentum diam velit, convallis tincidunt.',
    },
    {
      id: '2',
      name: 'Standard Plan',
      price: '$39.99',
      desc: 'Aliquam id velit sollicitudin, ultrices neque quis, lacinia arcu. Donec condimentum.',
      bullets: [
        'Cras consectetur eget magna quis suscipit',
        'Cras consectetur eget magna quis suscipit',
        'Cras consectetur eget magna quis suscipit',
      ],
    },
    {
      id: '3',
      name: 'VIP Plan',
      price: '$199.00',
      desc: 'Aliquam id velit sollicitudin, ultrices neque quis, lacinia arcu. Donec condimentum.',
      bullets: [
        'Cras consectetur eget magna quis suscipit',
        'Cras consectetur eget magna quis suscipit',
        'Cras consectetur eget magna quis suscipit',
      ],
    },
  ];

  static popularTripData = [
    {
      id: '1',
      title: 'Golden Gate Bridge',
      location: 'San Francisco, US',
      image: 'https://loremflickr.com/g/320/240/India',
      userName: 'John Doe',
      userAvatar: 'https://xsgames.co/randomusers/assets/avatars/male/45.jpg',
      rating: '4.0',
      price: 120,
    },
    {
      id: '2',
      title: 'Niagra Fall',
      location: 'Ontario, CA',
      image: 'https://loremflickr.com/g/320/240/China',
      userName: 'John Doe',
      userAvatar: 'https://xsgames.co/randomusers/assets/avatars/male/45.jpg',
      rating: '4.0',
      price: 300,
    },
    {
      id: '3',
      title: 'Brooklyn Bridge',
      location: 'NYC, US',
      image: 'https://loremflickr.com/g/320/240/Norway',
      userName: 'John Doe',
      userAvatar: 'https://xsgames.co/randomusers/assets/avatars/male/45.jpg',
      rating: '4.0',
      price: 550,
    },
  ];

  static exploreMoreTrips = [
    {
      id: '1',
      title: 'Golden Gate Bridge',
      location: 'San Francisco, US',
      image: 'https://loremflickr.com/g/320/240/India',
      userName: 'John Doe',
      userAvatar: 'https://xsgames.co/randomusers/assets/avatars/male/45.jpg',
      rating: '4.0',
      price: 120,
    },
    {
      id: '2',
      title: 'Niagra Fall',
      location: 'Ontario, CA',
      image: 'https://loremflickr.com/g/320/240/China',
      userName: 'John Doe',
      userAvatar: 'https://xsgames.co/randomusers/assets/avatars/male/45.jpg',
      rating: '4.0',
      price: 300,
    },
    {
      id: '3',
      title: 'Brooklyn Bridge',
      location: 'NYC, US',
      image: 'https://loremflickr.com/g/320/240/Norway',
      userName: 'John Doe',
      userAvatar: 'https://xsgames.co/randomusers/assets/avatars/male/45.jpg',
      rating: '4.0',
      price: 550,
    },
  ];

  static images = {
    '0w': Images.homeWhite,
    '0b': Images.home,
    // "1w": Images.compassWhite,
    // "1b": Images.compass,
    '1w': Images.userWhite,
    '1b': Images.user,
    // "3w": Images.peopleWhite,
    // "3b": Images.people,
    '2w': Images.briefcaseWhite,
    '2b': Images.briefcase,
    '3w': Images.contestWhite,
    '3b': Images.contest,
  };

  static drawerData = [
    {
      id: '1',
      name: 'Settings',
      onPress: () => {
        NavigationService.navigate('SettingsV2');
      },
    },
    {
      id: '2',
      name: 'Purchase History',
      onPress: () => {
        NavigationService.navigate('PurchaseHistory');
      },
    },
    {
      id: '3',
      name: 'Badges',
      onPress: () => {
        NavigationService.navigate('Badges');
      },
    },
    {
      id: '4',
      name: 'Privacy Policy',
      onPress: () => {
        NavigationService.navigate('PrivacyPolicy');
      },
    },
    {
      id: '5',
      name: 'Contact Us',
      onPress: () => {
        NavigationService.navigate('Contact');
      },
    },
    {id: '6', name: 'Share With Friends', onPress: () => {}},
  ];

  static socialIcons = [
    {id: '1', name: 'facebook-f', onPress: () => {}},
    {id: '2', name: 'twitter', onPress: () => {}},
    {id: '3', name: 'instagram', onPress: () => {}},
    {id: '4', name: 'snapchat-ghost', onPress: () => {}},
    {id: '5', name: 'logo-tiktok', onPress: () => {}},
  ];

  static recommededTripData = [
    {
      id: '1',
      name: 'Assorted Beach Huts',
      location: 'Maldives',
      image: 'https://loremflickr.com/g/320/240/Germany',
    },
    {
      id: '2',
      name: 'Assorted Beach Huts',
      location: 'England',
      image: 'https://loremflickr.com/g/320/240/Italy',
    },
    {
      id: '3',
      name: 'Assorted Beach Huts',
      location: 'Turkey',
      image: 'https://loremflickr.com/g/320/240/Australia',
    },
  ];

  static exploreMoreData = [
    {
      id: '2',
      name: 'Profile',
      icon: Images.user,
      onPress: () => NavigationService.navigate('Profile'),
    },
    {
      id: '3',
      name: 'About Us',
      icon: Images.peopleblue,
      onPress: () => NavigationService.navigate('AboutUs'),
    },
    {
      id: '5',
      name: 'FAQs',
      icon: Images.clock,
      onPress: () => NavigationService.navigate('TermsAndConditions'),
    },
    {
      id: '8',
      name: 'Terms & Conditions',
      icon: Images.doucment,
      onPress: () => NavigationService.navigate('TermsAndConditions'),
    },
    {
      id: '6',
      name: 'Delete Profile',
      icon: Images.doucment,
    },
    {
      id: '4',
      name: 'Log Out',
      icon: Images.info,
    },
    // {
    //   id: "5",
    //   name: "My Blogs",
    //   icon: Images.doucment,
    //   onPress: () =>
    //     NavigationService.navigate("MyBlogs", { data: "My Blogs" }),
    // },
  ];

  static userBadges = [];

  static accountData = [
    {
      id: '1',
      name: 'Verify Account',
      image: Images.verify,
    },
    {
      id: '2',
      name: 'Wallet',
      image: Images.wallet,
      onPress: () => NavigationService.navigate('Wallet'),
    },
    {
      id: '3',
      name: 'About Us',
      image: Images.info,
      onPress: () => NavigationService.navigate('AboutUs'),
    },
    {
      id: '4',
      name: 'Chat Customer Support',
      icon: (
        <Icons.Ionicons
          name="ios-chatbox-ellipses-outline"
          color={Colors.secondary}
          size={Metrix.customFontSize(22)}
        />
      ),
      onPress: () => NavigationService.navigate('ChatSupport'),
    },
    {
      id: '5',
      name: 'Terms & Conditions',
      image: Images.docText,
      onPress: () => NavigationService.navigate('TermsAndConditions'),
    },
    {
      id: '6',
      name: 'Cancel Membership',
      image: Images.shieldCross,
      onPress: () => NavigationService.navigate('CancelMembership'),
    },
    {
      id: '7',
      name: 'Log Out',
      image: Images.logout,
    },
  ];

  static profileData = [
    {
      id: '1',
      name: 'Reviews',
      icon: Images.starBlue,
      onPress: () => NavigationService.navigate('Reviews'),
    },
    {
      id: '2',
      name: 'Trips Hosting',
      icon: Images.map,
      onPress: () => NavigationService.navigate('TripsHosted'),
    },
    {
      id: '3',
      name: 'Trips Joined',
      icon: Images.happy,
      onPress: () => NavigationService.navigate('TripsJoined'),
    },
    {
      id: '4',
      name: 'Verify Account',
      icon: Images.shieldTickBlue,
    },
  ];

  static joinedTripsData = [
    {
      id: '1',
      title: '10 Days Trip To Turkey',
      image: Images.pic1,
      tripType: 'Trip Joined',
      bgColor: Colors.primaryBg,
      typeColor: Colors.secondary,
    },
    {
      id: '2',
      title: '6 Days Trip To Thailand',
      image: Images.pic2,
      tripType: 'Trip Joined',
      bgColor: Colors.primaryBg,
      typeColor: Colors.secondary,
    },
    {
      id: '3',
      title: '8 Days Trip To Switzerland',
      image: Images.pic3,
      tripType: 'Trip Joined',
      bgColor: Colors.primaryBg,
      typeColor: Colors.secondary,
    },
    {
      id: '4',
      title: '09 Days Trip To Manhattan',
      image: Images.pic4,
      tripType: 'Trip Joined',
      bgColor: Colors.primaryBg,
      typeColor: Colors.secondary,
    },
  ];

  static hostedTripsData = [
    {
      id: '1',
      title: '10 Days Trip To Turkey',
      image: Images.pic1,
      tripType: 'Trip Hosted',
      bgColor: Colors.successBg,
      typeColor: Colors.successColor,
    },
    {
      id: '2',
      title: '6 Days Trip To Thailand',
      image: Images.pic2,
      tripType: 'Trip Hosted',
      bgColor: Colors.successBg,
      typeColor: Colors.successColor,
    },
    {
      id: '3',
      title: '8 Days Trip To Switzerland',
      image: Images.pic3,
      tripType: 'Trip Hosted',
      bgColor: Colors.successBg,
      typeColor: Colors.successColor,
    },
    {
      id: '4',
      title: '09 Days Trip To Manhattan',
      image: Images.pic4,
      tripType: 'Trip Hosted',
      bgColor: Colors.successBg,
      typeColor: Colors.successColor,
    },
  ];

  static recommenededTrips = [
    {
      id: '1',
      title: '10 Days Trip To Turkey',
      image: Images.pic1,
      tripType: '5 Slots Remaining',
      bgColor: Colors.primaryBg,
      typeColor: Colors.secondary,
      startDate: '19 Dec',
      price: 500,
    },
    {
      id: '2',
      title: '6 Days Trip To Thailand',
      image: Images.pic1,
      tripType: '1 Slot Remaining',
      startDate: '18 Feb',
      bgColor: Colors.warningBg,
      typeColor: Colors.warningColor,
      price: 500,
    },
    {
      id: '3',
      title: '8 Days Trip To Switzerland',
      image: Images.pic1,
      tripType: 'No Slots Remaining',
      bgColor: Colors.successBg,
      startDate: '28 Mar',
      typeColor: Colors.successColor,
      price: 500,
    },
    {
      id: '4',
      title: '06 Days Trip To Bhuttan',
      image: Images.pic1,
      tripType: '20 Slots Remaining',
      bgColor: Colors.primaryBg,
      typeColor: Colors.secondary,
      startDate: '22 Jan',
      price: 120,
    },
  ];

  static contactData = [
    {
      id: '1',
      name: 'Call Customer Support',
      icon: (
        <Icons.Ionicons
          name="md-call-outline"
          color={Colors.secondary}
          size={Metrix.customFontSize(22)}
        />
      ),
      onPress: () => Linking.openURL(`tel:${'+1234567890'}`),
    },
    {
      id: '2',
      name: 'Chat Customer Support',
      icon: (
        <Icons.Ionicons
          name="ios-chatbox-ellipses-outline"
          color={Colors.secondary}
          size={Metrix.customFontSize(22)}
        />
      ),
      onPress: () => NavigationService.navigate('ChatSupport'),
    },
  ];

  static ReviewData = [
    {
      id: '1',
      userName: 'Melissa Luke',
      image: 'https://xsgames.co/randomusers/assets/avatars/male/45.jpg',
      userType: 'Traveller',
      rating: 4,
      ratingText:
        'Mauris turpis elit, venenatis congue leo ac, egestas mollis nulla. Integer iaculis ligula purus. Proin condimentum sapien sed justo hendrerit efficitur. Aliquam tempor consequat dui, vel sodales ipsum convallis in.',
    },
    {
      id: '2',
      userName: 'Richard Kolson',
      image: 'https://xsgames.co/randomusers/assets/avatars/female/40.jpg',
      userType: 'Traveller',
      rating: 4,
      ratingText:
        'Mauris turpis elit, venenatis congue leo ac, egestas mollis nulla. Integer iaculis ligula purus. Proin condimentum sapien sed justo hendrerit efficitur. Aliquam tempor consequat dui, vel sodales ipsum convallis in.',
    },
    {
      id: '3',
      userName: 'Daniel Xavier',
      userType: 'Traveller',
      image: 'https://xsgames.co/randomusers/assets/avatars/male/40.jpg',
      rating: 4,
      ratingText:
        'Mauris turpis elit, venenatis congue leo ac, egestas mollis nulla. Integer iaculis ligula purus. Proin condimentum sapien sed justo hendrerit efficitur. Aliquam tempor consequat dui, vel sodales ipsum convallis in.',
    },
  ];

  static FriendsData = [
    {
      id: '1',
      userName: 'Melissa Luke',
      image: 'https://xsgames.co/randomusers/assets/avatars/male/11.jpg',
      chips: ['Traveller', 'Host', 'Friend'],
      rating: '4.3',
      userTripHosted: '04',
      userTripJoined: '07',
      userLocation: 'New York, US',
      desc: 'Mauris turpis elit, venenatis congue leo ac, egestas mollis nulla. Integer iaculis ligula purus. Proin condimentum sapien sed justo hendrerit efficitur. Aliquam tempor consequat dui, vel sodales ipsum convallis in.',
    },
    {
      id: '2',
      userName: 'Richard Kolson',
      image: 'https://xsgames.co/randomusers/assets/avatars/female/12.jpg',
      chips: ['Traveller', 'Host', 'Friend'],
      userTripHosted: '01',
      userTripJoined: '02',
      userLocation: 'California, US',
      rating: '4.5',
      desc: 'Mauris turpis elit, venenatis congue leo ac, egestas mollis nulla. Integer iaculis ligula purus. Proin condimentum sapien sed justo hendrerit efficitur. Aliquam tempor consequat dui, vel sodales ipsum convallis in.',
    },
    {
      id: '3',
      userName: 'Daniel Xavier',
      chips: ['Traveller', 'Host', 'Friend'],
      image: 'https://xsgames.co/randomusers/assets/avatars/male/24.jpg',
      rating: '4.8',
      userTripHosted: '12',
      userTripJoined: '03',
      userLocation: 'Taxas, US',
      desc: 'Mauris turpis elit, venenatis congue leo ac, egestas mollis nulla. Integer iaculis ligula purus. Proin condimentum sapien sed justo hendrerit efficitur. Aliquam tempor consequat dui, vel sodales ipsum convallis in.',
    },
  ];

  static chatData = [
    {
      id: '0',
      userName: 'Turkey Trip',
      time: '11:14 AM',
      image: 'https://loremflickr.com/320/240/Croatia',
      group: true,
      desc: 'Mauris turpis elit, venenatis congue leo ac, egestas mollis nulla. Integer iaculis ligula purus.',
    },
    {
      id: '1',
      userName: 'Melissa Luke',
      time: '11:14 AM',
      image: 'https://xsgames.co/randomusers/assets/avatars/male/11.jpg',
      desc: 'Mauris turpis elit, venenatis congue leo ac, egestas mollis nulla. Integer iaculis ligula purus.',
    },
    {
      id: '2',
      userName: 'Richard Kolson',
      time: '1:16 PM',
      image: 'https://xsgames.co/randomusers/assets/avatars/female/12.jpg',
      desc: 'Mauris turpis elit, venenatis congue leo ac, egestas mollis nulla. Integer iaculis ligula purus.',
    },
    {
      id: '3',
      userName: 'Daniel Xavier',
      time: '7:51 PM',
      image: 'https://xsgames.co/randomusers/assets/avatars/male/24.jpg',
      desc: 'Mauris turpis elit, venenatis congue leo ac, egestas mollis nulla. Integer iaculis ligula purus. Proin condimentum sapien sed justo hendrerit efficitur. Aliquam tempor consequat dui, vel sodales ipsum convallis in.',
    },
  ];

  static notificationData = [
    {
      id: '1',
      time: 'Today',
      notifications: [
        {
          id: '1',
          type: 'blue',
          image: Images.trip,
          icon: null,
          isRead: false,
          text: 'Reminder: Reporting time for your trip is 8:40AM tomorrow',
          time: '5 mins ago',
        },
        {
          id: '2',
          type: 'blue',
          image: null,
          icon: Images.wallet,
          isRead: false,
          text: 'Your payment for the membership is due',
          time: '15 mins ago',
        },
        {
          id: '3',
          type: 'blue',
          image: null,
          icon: Images.peopleblue,
          isRead: false,
          text: 'Jackson Roberts commented on your blog',
          time: '30 mins ago',
        },
      ],
    },
    {
      id: '2',
      time: 'Yesterday',
      notifications: [
        {
          id: '1',
          type: 'blue',
          image: null,
          icon: Images.briefcaseblue,
          isRead: true,
          text: 'Trip request confirmed: 10 days to Malaysia',
          time: '5 mins ago',
        },
        {
          id: '2',
          type: 'blue',
          image: null,
          icon: Images.briefcaseblue,
          text: 'Host changed some details for the trip: 12 days to Japan',
          isRead: false,
          time: '1 day ago',
        },
        {
          id: '3',
          type: 'red',
          image: null,
          icon: Images.close,
          isRead: true,
          text: 'Meghan Frank wants to cancel booking for: 8 days to Thailand',
          time: '1 day ago',
        },
        {
          id: '4',
          type: 'blue',
          image: null,
          isRead: true,
          icon: Images.peopleblue,
          text: 'Reggina Oswald commented on your blog',
          time: '1 day ago',
        },
        {
          id: '5',
          type: 'blue',
          image: null,
          icon: Images.briefcaseblue,
          text: 'Kevin Hart requested to join your trip: 20 days to Europe',
          isRead: false,
          time: '1 day ago',
        },
      ],
    },
  ];
}
