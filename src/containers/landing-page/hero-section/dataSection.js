// data/charactersData.js
export const characters = [
    {
        id: 1,
        name: 'Basketball',
        game: 'On Going',
        rating: 4.1,
        imageUrl: 'https://i.pinimg.com/1200x/6c/b7/d0/6cb7d0a7d538ad2041d1a1247afb35d9.jpg',
        gradientFrom: '#4AA95A',
        gradientTo: '#2D6E3A',
    },
    {
        id: 2,
        name: 'Tennis',
        game: 'On Going',
        rating: 4.1,
        imageUrl: 'https://i.pinimg.com/1200x/9a/81/5d/9a815d29f552466a71cd452f688fc347.jpg',
        gradientFrom: '#FFCC00',
        gradientTo: '#CC9900',
    },
    {
        id: 3,
        name: 'Arm Wrestling',
        game: "Let's Go",
        rating: 4.2,
        imageUrl: 'https://i.pinimg.com/736x/b7/b7/62/b7b762f1db23ee277367f2453fb916e0.jpg',
        gradientFrom: '#FC8FB1',
        gradientTo: '#E56B89',
    },
    {
        id: 4,
        name: 'Boxing',
        game: 'On Going',
        rating: 4.1,
        imageUrl: 'https://i.pinimg.com/1200x/76/8f/71/768f711b2ba75f26ee72299306a00899.jpg',
        gradientFrom: '#E03E36',
        gradientTo: '#B22A22',
    },
    {
        id: 5,
        name: 'Baseball',
        game: 'On Going',
        rating: 4.1,
        imageUrl: 'https://i.pinimg.com/1200x/eb/fb/fc/ebfbfc6ad35a08ee23a884420f76c37a.jpg',
        gradientFrom: '#395ABC',
        gradientTo: '#2A4299',
    },
];

// Configuration untuk responsive breakpoints
export const responsiveConfig = {
    cardSpacing: {
        mobile: 45,
        tablet: 55,
        desktop: 60
    },
    cardScale: {
        active: {
            mobile: 1.05,
            desktop: 1.1
        },
        inactive: {
            mobile: 0.8,
            desktop: 0.85
        },
        hover: {
            mobile: 1.1,
            desktop: 1.15
        },
        hoverInactive: {
            mobile: 0.85,
            desktop: 0.9
        }
    },
    cardOffset: {
        active: {
            mobile: -20,
            desktop: -40
        },
        inactive: {
            mobile: 10,
            desktop: 20
        }
    },
    rotation: {
        mobile: 5,
        desktop: 8
    }
};
