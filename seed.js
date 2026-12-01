require('dotenv').config();
const mongoose = require('mongoose');
const { connectDB, disconnectDB } = require('./server/config/db');
const User = require('./server/models/User');
const Item = require('./server/models/Item');
const Claim = require('./server/models/Claim');

const seedData = async () => {
  try {
    console.log('[Seed] Connecting to database...');
    await connectDB();

    console.log('[Seed] Clearing existing items, claims, and test users...');
    await Promise.all([
      Item.deleteMany({}),
      Claim.deleteMany({}),
      User.deleteMany({
        email: {
          $in: [
            'e.davies@oxford.ac.uk',
            'm.vance@campus.edu',
            's.chen@campus.edu',
            'officer.taylor@campus.edu',
            'host@campus.edu',
          ],
        },
      }),
    ]);

    console.log('[Seed] Creating demo users...');
    const userEmma = await User.create({
      name: 'Emma Davies',
      email: 'e.davies@oxford.ac.uk',
      password: 'password123',
      phone: '+44 7700 900077',
      role: 'Student',
      department: 'Biological Sciences',
      avatarUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuApFG1rLj3nm9laU8wHAzFgm7QsHCe4cs8U-icn6tQpYJ2xxTsYF-HkMIUxKx9yHghc2O-yV-RtfxZODjYHnRV9-H16GMe3GmIA-3Lft8YfGjxl24AA_8S55ikq4pUGSEtsB7W-uazsuBamAlfzTxEpjTKF1D4Lsb4vVWrjJ5Ou2fWdhfna2zvr5lrddKGPGdMg3Edbn7uVHm05Q_3n6It81b1Pf6fx-24ge5MDcKrJ8flemDlDhbcBtw',
    });

    const userMarcus = await User.create({
      name: 'Marcus Vance',
      email: 'm.vance@campus.edu',
      password: 'password123',
      phone: '+1 555 019 2834',
      role: 'Student',
      department: 'Computer Science',
    });

    const userSarah = await User.create({
      name: 'Dr. Sarah Chen',
      email: 's.chen@campus.edu',
      password: 'password123',
      phone: '+1 555 019 9876',
      role: 'Faculty',
      department: 'Physics & Astronomy',
    });

    const userHost = await User.create({
      name: 'Officer Taylor (Desk)',
      email: 'officer.taylor@campus.edu',
      password: 'password123',
      phone: '+1 555 019 4092',
      role: 'Host',
      department: 'Campus Safety & Custody Desk 104',
    });

    const userHostAlt = await User.create({
      name: 'Campus Safety Desk Host',
      email: 'host@campus.edu',
      password: 'password123',
      phone: '+1 555 019 4092',
      role: 'Host',
      department: 'Central Library Safety Desk (Room 104)',
    });

    console.log('[Seed] Creating demo items...');
    const items = await Item.create([
      {
        itemCode: 'LF-8041',
        title: 'Sony WH-1000XM4 Wireless Headphones',
        type: 'Lost',
        category: 'electronics',
        location: 'Central Library',
        locationDetail: '2nd Floor Quiet Study Cubicle #14, by the courtyard window',
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        timeFrame: 'Morning',
        description:
          'Black matte finish with custom gold accent hinges. Left inside protective hard zip-case on study table.',
        rewardNotes: '$25 campus coffee gift card for safe return',
        custodyPoint: '',
        imagePath:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuDf3P8nInHYOM9rKNT-VKX5Meie1xWvYy5XNh5IiYrUhgftlg02ZFBXNA_FpAxCkpDUVnM8LE7HsQBnTvyVkoklYXkztdDYd49HViakYjeA94o1FXDagQFgGdnGaFmeLKsWefgkzVVAnhy4Gbo6MNaqazClevTGdrUkHNGPxXX3NGpgGUL_7XBNyfSOOpLKkbEYI_RjMkaifB87iEtt5MrDvnAqifo9xCITeKPlx6OfZTw4c4Fh0IcOog',
        additionalImages: [
          'https://lh3.googleusercontent.com/aida-public/AB6AXuDqKiq35T-dcVLi_DDYaEvfRycQ_qx3HbkAkfropGq7uZcskGLpZtGHP624N-uy3CiU4VR-w3QX2sXdXnaJ4ntvYRcvVjtwPJO9oBavZyH9z_A-EG9O70j8kwmP9hP8qca5X4-Owp8jVjpQZ0KtzEItIjin50NiY0xb9W5k64lSm3LD-kY2nUnnyXpketpQXiaDJWpGAgQeF-bYgMpPgqPOVO8-VDzVKK-z6-OEn_GHThPsF-5s-uRy0Q',
          'https://lh3.googleusercontent.com/aida-public/AB6AXuAj_AVJwslPW2b882JLWE0ZH6pKq3RAOyy1Ca413Gb4SO2pXWAA9qB02DKyD2bmFL1srNJWgiU6H0YzmNhQhNyEXQW-m2FuX2rGkUxGn2wihJZiAxipZ9xtTW-fw397nv5Hu8MDd4EV_a8Ufbv1eDMr1wa_4wdC2C1afYskcyW0BDf3Lm_we8xwLRa86VtieFei2FebyRSQlDrLNPczfE38HwvZUvJzEBv7jj7t3xql5BtdzCJ-Ao0zwQ',
        ],
        status: 'Active',
        postedBy: userEmma._id,
      },
      {
        itemCode: 'LF-4091',
        title: 'College brass dormitory keys on lanyard',
        type: 'Lost',
        category: 'keys',
        location: 'Central Library',
        locationDetail: '2nd Fl. Silent Study Stacks, near cubicle #12',
        date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
        timeFrame: 'Morning',
        description:
          'Set of 3 heavy brass keys (Dorm B, bike lock, postal box) attached to a dark berry woven lanyard. Marked with tiny red enamel ring.',
        rewardNotes: 'Huge thanks and lunch on me at Canteen Block B!',
        custodyPoint: '',
        imagePath:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuAqjKVWNPKptmEwWYc0Qx8LFxBeUPt3oHUpW9_U6QwCEe61sKozSwh4O_2JEXu6Y00G3zkXY2P2N4-rOQoC3sxTPHsnwE1zQbLcz5JrdjUqTyFtNsI5RGQB5zfma-hH17GjYqkkWIkYwqpxxth_ROTamUINY6dke2KeO-nnBvYeckrTEvmrylTC8i_ofl0Aj15GxYYJ6T84htqSvhLvzM7M3gK1ysxCQLXCmKFbn_j4aocEWNWW0tW0nA',
        status: 'Active',
        postedBy: userEmma._id,
      },
      {
        itemCode: 'FD-5512',
        title: 'University student ID card on classroom desk',
        type: 'Found',
        category: 'cards',
        location: 'CS Lab 2',
        locationDetail: 'Ada Lovelace Wing, Desk 42 beneath monitor stand',
        date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        timeFrame: 'Afternoon',
        description:
          'Undergraduate student identification card in protective clear sleeve with university lanyard.',
        custodyPoint: 'Deposited at CS Department Reception Desk, Room 201',
        imagePath:
          'https://lh3.googleusercontent.com/aida-public/AB6AXuDZe3k2TwoHhtVwcl1xnSpyzbt2Xy0rN0ITxSkQhNJehc8w-Zw1cOK19_y-pRfcG9GgUIhpUcNJAq36-zwaNi-bxbUqPWLGp4Xez-TR0-6jfXmEAJsf6WWf4vCPi2f7TAFpNCdJa9KOG6cBj9WVCYB_XeJuCKZjxr9LfpRbkpKBqLvV1zHdKNTwvOnERd2iFUOpoJxcBcKIIIc4VFz2gVpwNelnv478lfy_xO2q1TUcCd5FCyaYOPjhng',
        status: 'Active',
        postedBy: userMarcus._id,
      },
      {
        itemCode: 'FD-7832',
        title: 'TI-84 Plus CE Graphing Calculator (Mint Green)',
        type: 'Found',
        category: 'electronics',
        location: 'Science Hall 101',
        locationDetail: 'Row F lecture seat 18, left on the flip-up desk',
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        timeFrame: 'Morning',
        description:
          'Mint green casing with white sliding cover. Has periodic table stickers on the back.',
        custodyPoint: 'Campus Public Safety Custody Locker #04',
        imagePath:
          'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?w=600&auto=format&fit=crop&q=80',
        status: 'Active',
        postedBy: userSarah._id,
      },
      {
        itemCode: 'LF-2910',
        title: 'Hydro Flask 32oz Wide Mouth Water Bottle',
        type: 'Lost',
        category: 'other',
        location: 'Athletic Center',
        locationDetail: 'Bleachers by the indoor basketball court #2',
        date: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000),
        timeFrame: 'Evening',
        description:
          'Pacific Blue Hydro Flask with Yosemite and Yellowstone stickers, black rubber protective boot.',
        rewardNotes: 'Great sentimental stickers!',
        imagePath:
          'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=80',
        status: 'Active',
        postedBy: userMarcus._id,
      },
      {
        itemCode: 'LF-1120',
        title: 'Classic Brown Leather Moleskine Journal',
        type: 'Lost',
        category: 'books',
        location: 'Canteen Block B',
        locationDetail: 'Outdoor umbrella table next to courtyard garden',
        date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
        timeFrame: 'Afternoon',
        description:
          'A5 ruled hardcover notebook with black elastic band. Architectural history field notes inside.',
        custodyPoint: 'Handed back safely to student owner',
        imagePath:
          'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80',
        status: 'Resolved',
        resolvedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
        postedBy: userEmma._id,
      },
    ]);

    console.log('[Seed] Creating demo claims/inquiries on Emma’s headphones & keys...');
    await Claim.create([
      {
        item: items[0]._id, // Sony Headphones
        poster: userEmma._id,
        claimant: userMarcus._id,
        inquiryType: 'FoundMatch',
        message:
          'Hi Emma, I saw a pair matching this exact description turned in at the Central Library Front Circulation Desk around noon today! Might want to check with Officer Taylor.',
        identifyingDetails: 'Black case with gold zipper',
        contactPreference: 'm.vance@campus.edu',
        status: 'Pending',
      },
      {
        item: items[1]._id, // Brass Keys
        poster: userEmma._id,
        claimant: userSarah._id,
        inquiryType: 'Inquiry',
        message:
          'Hello, our custodial staff found keys on a red-accented berry lanyard in the 2nd floor library study wing. They are currently tagged in the safety office cabinet.',
        identifyingDetails: 'Three keys on circular ring',
        contactPreference: 'Campus Safety Ext 4001',
        status: 'Approved',
      },
    ]);

    console.log('[Seed] Seeding completed successfully!');
    console.log('Demo Credentials:');
    console.log('  Emma Davies:    e.davies@oxford.ac.uk     / password123 (Student)');
    console.log('  Marcus Vance:   m.vance@campus.edu        / password123 (Student)');
    console.log('  Dr. Sarah Chen: s.chen@campus.edu         / password123 (Faculty)');
    console.log('  Officer Taylor: officer.taylor@campus.edu / password123 (Host)');
    console.log('  Campus Host:    host@campus.edu           / password123 (Host)');

    await disconnectDB();
    process.exit(0);
  } catch (err) {
    console.error('[Seed] Error during seeding:', err);
    process.exit(1);
  }
};

seedData();
