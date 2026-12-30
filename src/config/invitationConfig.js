import couplePortrait1 from '../assets/gallery/couple-portrait-1.jpg';
import couplePortrait2 from '../assets/gallery/couple-portrait-2.jpg';
import engagementMoment from '../assets/gallery/engagement-moment.jpg';
import preweddingGarden from '../assets/gallery/prewedding-garden.jpg';
import venueDecor from '../assets/gallery/venue-decor.jpg';

/**
 * ============================================================
 *  CENTRAL INVITATION CONFIGURATION — K&D MOMENTS
 *  Edit ALL bride, groom, parents, date, venue, gallery,
 *  and RSVP backend settings here in one single file.
 * ============================================================
 */
export const invitationConfig = {
  branding: {
    name: 'K&D Moments',
    tagline: 'Bespoke Luxury Digital Invitations',
  },

  couple: {
    monogram: 'N & K',
    bride: {
      firstName: 'Nethmi',
      fullName: 'Nethmi Perera',
      parents: 'Mr. & Mrs. Ruwan Perera',
    },
    groom: {
      firstName: 'Kavinda',
      fullName: 'Kavinda Jayasinghe',
      parents: 'Mr. & Mrs. Anura Jayasinghe',
    },
  },

  event: {
    // ISO date-time used for the live countdown timer (Sri Lanka Time +05:30)
    isoDateTime: '2027-02-14T18:30:00+05:30',
    dateDisplay: 'Sunday, 14th February 2027',
    timeDisplay: '6:30 PM Onwards',
    arrivalTime: '6:00 PM',
    celebrationTime: '6:30 PM — 11:30 PM',
    venue: 'The Grand Ballroom, Galle Face Hotel',
    address: '2 Galle Road, Colombo 03, Western Province, Sri Lanka',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Galle+Face+Hotel+Colombo+Sri+Lanka',
    dressCode: 'Red Velvet, Ivory White & Champagne Gold',
    dressCodeNote:
      'Traditional Sri Lankan formal or black-tie evening attire in white, crimson, velvet maroon, or gold accents.',
    specialNoteTitle: 'With Warmest Request',
    specialInstructions:
      'Kindly arrive 30 minutes prior for the ceremonial welcome. Complimentary valet parking is available at the main heritage porch.',
  },

  schedule: [
    {
      time: '6:00 PM',
      title: 'Guest Arrival',
      description: 'Welcome drinks & live acoustic strings on the terrace.',
    },
    {
      time: '6:30 PM',
      title: 'Royal Entrance',
      description: 'Traditional homecoming welcome & lighting of the oil lamp.',
    },
    {
      time: '7:45 PM',
      title: 'Toasts & Cake',
      description: 'Champagne toast, family blessings & celebratory first dance.',
    },
    {
      time: '8:30 PM',
      title: 'Grand Banquet',
      description: 'Curated Sri Lankan & international luxury dinner.',
    },
  ],

  messages: {
    invitationBody:
      'With hearts filled with love and gratitude, we invite you to join us as we celebrate the beginning of our beautiful journey together. Your presence will make our special day even more memorable.',
    celebrationStarted:
      'Thank you for sharing in the joy and blessings of our Homecoming celebration.',
    thankYouBody:
      'We look forward to celebrating this beautiful moment with you.',
  },

  gallery: [
    {
      id: 'portrait-1',
      title: 'A Royal Beginning',
      category: 'Couple Portrait',
      image: couplePortrait1,
    },
    {
      id: 'portrait-2',
      title: 'Candlelit Promises',
      category: 'Romantic Memory',
      image: couplePortrait2,
    },
    {
      id: 'engagement',
      title: 'Sealed in Velvet & Gold',
      category: 'Engagement',
      image: engagementMoment,
    },
    {
      id: 'garden',
      title: 'Golden Hour Walk',
      category: 'Pre-Wedding',
      image: preweddingGarden,
    },
    {
      id: 'decor',
      title: 'The Grand Celebration',
      category: 'Reception Vision',
      image: venueDecor,
    },
  ],

  rsvp: {
    deadline: '25th January 2027',
    maxGuests: 6,
    /**
     * Set `endpoint` to your real RSVP backend webhook (e.g., Formspree,
     * Google Apps Script web app, or custom REST API URL).
     * When left empty (''), the form honestly informs guests that live
     * backend submission is not connected instead of faking success.
     */
    endpoint: '',
    method: 'POST',
  },

  sound: {
    // Respects browser autoplay restrictions; starts only after user interaction.
    defaultMuted: false,
  },
};
