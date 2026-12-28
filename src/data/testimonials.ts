// Client feedback shown on the homepage (Verified Credentials & Client Feedback).
//
// Avatars are real Pexels stock portraits of Black Nigerian/African
// professionals (verified loading + visually checked 2026-12-28), replacing
// the previous Unsplash portraits of white people that did not match these
// Nigerian client names. They are stock portraits, not photos of the named
// clients — swap in real client photos (with their permission) when available.
//
// crop=top keeps faces in frame in the square avatar; w/h=150 serves a
// retina-sharp file for the 40px display size.
export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  avatar: string;
  /** Pexels source page for provenance/attribution records. */
  avatarSource: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Mrs. Sarah Ogunleye',
    role: 'Wedding Broadcast Client',
    quote:
      'FideTV streamed our wedding live and our family in Canada and the UK watched without interruption. Picture and audio stayed clear throughout.',
    // Smiling Black woman in a patterned blazer, hair in a bun (studio portrait).
    avatar:
      'https://images.pexels.com/photos/35428093/pexels-photo-35428093.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=top',
    avatarSource: 'https://www.pexels.com/photo/35428093/',
  },
  {
    name: 'Pastor Emmanuel David',
    role: 'Grace Life Ministry',
    quote:
      'We engaged FideTV to cover and broadcast our annual convention. The crew set up ahead of schedule and delivered clean audio and multi-angle video.',
    // Bearded Black man in a dark suit and tie, Zaria, Nigeria.
    avatar:
      'https://images.pexels.com/photos/30506727/pexels-photo-30506727/free-photo-of-professional-portrait-of-a-man-in-zaria-nigeria.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=top',
    avatarSource: 'https://www.pexels.com/photo/30506727/',
  },
  {
    name: 'Chinedu Alvan',
    role: 'Founder, Bestway Deliveries',
    quote:
      'The FideTV team built our company website in clear steps and handled hosting cleanly. Customer inquiries started arriving the same week we launched.',
    // Black businessman headshot, white shirt and patterned tie, Lagos.
    avatar:
      'https://images.pexels.com/photos/32012999/pexels-photo-32012999/free-photo-of-professional-headshot-of-confident-businessman-in-lagos.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop&crop=top',
    avatarSource: 'https://www.pexels.com/photo/32012999/',
  },
];
