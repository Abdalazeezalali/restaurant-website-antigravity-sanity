import { createClient } from '@sanity/client'

const client = createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '5pjsbppa',
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
    apiVersion: '2023-05-03',
    token: process.argv[2], // Get token from command line argument
    useCdn: false,
})

interface MenuItem {
    _type: string;
    name: string;
    price: string;
    category: string;
    image?: {
        _type: string;
        asset: {
            _ref: string;
        };
    };
}

const menuItems: MenuItem[] = [
    {
        _type: 'menuItem',
        name: 'Neon Burger',
        price: '12.99',
        category: 'burgers',
        image: {
            _type: 'image',
            asset: {
                _ref: 'image-594212699903-ec8a3eca50f5', // This is a placeholder reference, actual assets need uploading
            }
        }
    },
    {
        _type: 'menuItem',
        name: 'Cyber Fries',
        price: '4.50',
        category: 'sides',
    },
    {
        _type: 'menuItem',
        name: 'Glitch Soda',
        price: '2.99',
        category: 'drinks',
    }
]

async function seed() {
    console.log('Starting Sanity seeding...')
    try {
        for (const item of menuItems) {
            console.log(`Creating ${item.name}...`)
            await client.create(item)
        }
        console.log('Seeding completed successfully!')
    } catch (err) {
        console.error('Seeding failed:', err)
    }
}

seed()
