type Measurements = Partial<{
  height: string;
  bust: string;
  waist: string;
  hips: string;
  dress: string;
  shirt: string;
  shoe: string;
  hair: string;
  eyes: string;
}>;

export type Digital = { id: string; label: string; src?: string; alt?: string };

const location = 'Nairobi and Embu, Kenya';
const runway = {
  experience: 'Five years of runway modeling',
  organizations: ['University of Embu', 'Embu County Campus Students Organization'],
  showcase: 'Embu Fashion Weekend and Awards',
};

const digitalPath = '/images/jane-karla/digitals';

export const model = {
  name: 'Jane Karla',
  displayName: ['Jane', 'Karla'],
  tagline: 'Commercial · High fashion · Runway',
  biography: [
    `I am a commercial, high-fashion, and runway model based in ${location}.`,
    `I have been a runway model for five years and have worked with organizations including the ${runway.organizations.join(' and ')}.`,
    `I walked at ${runway.showcase}, a high-fashion showcase, bringing a strong walk, professionalism, and the ability to adapt to complex designer briefs.`,
  ],
  location,
  specialties: ['Commercial', 'High fashion', 'Runway'],
  experience: runway.experience,
  interests: '',
  accomplishments: [] as string[],
  representation: '',
  bookingEmail: 'mwangijane18888@gmail.com',
  bookingPhone: '+254 704 020 396',
  measurements: {
    height: '5′ 8″',
    bust: '30 in',
    waist: '25.5 in',
    hips: '38 in',
    shirt: 'M',
    shoe: 'US 8',
    hair: 'Black',
    eyes: 'Brown',
  } as Measurements,
  runway,
  digitals: [
    { id: 'full-length-front', label: 'Full-length front', src: `${digitalPath}/full-length-front.webp`, alt: 'Jane Karla stands facing forward in a black T-shirt and trousers.' },
    { id: 'full-length-side', label: 'Full-length side', src: `${digitalPath}/full-length-side.webp`, alt: 'A full-length side view of Jane Karla in a black T-shirt, trousers, and heels.' },
    { id: 'waist-up-front', label: 'Waist-up front', src: `${digitalPath}/waist-up-front.webp`, alt: 'Jane Karla faces the camera against a purple backdrop.' },
    { id: 'profile-facing-right', label: 'Profile, facing right', src: `${digitalPath}/profile-facing-right.webp`, alt: 'Jane Karla faces right against a tan backdrop.' },
    { id: 'profile-facing-left', label: 'Profile, facing left', src: `${digitalPath}/profile-facing-left.webp`, alt: 'Jane Karla faces left against a tan backdrop.' },
    { id: 'waist-up-back', label: 'Waist-up back', src: `${digitalPath}/waist-up-back.webp`, alt: 'Jane Karla faces away from the camera against a gray backdrop.' },
  ] as Digital[],
};

export const measurementLabels: Record<keyof Measurements, string> = {
  height: 'Height',
  bust: 'Bust',
  waist: 'Waist',
  hips: 'Hips',
  dress: 'Dress size',
  shirt: 'Shirt size',
  shoe: 'Shoe size',
  hair: 'Hair color',
  eyes: 'Eye color',
};

export function bookingUrl(subject?: string, body?: string) {
  const email = model.bookingEmail.trim();
  if (!email) return '';

  const fields = [];
  if (subject) fields.push(`subject=${encodeURIComponent(subject)}`);
  if (body) fields.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${email}${fields.length ? `?${fields.join('&')}` : ''}`;
}

export function bookingPhoneUrl() {
  const phone = model.bookingPhone.replace(/\s/g, '');
  return phone ? `tel:${phone}` : '';
}
