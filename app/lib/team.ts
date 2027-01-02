// app/lib/team.ts

/**
 * Staff shown on /team. Only what the person has agreed to publish: name, role
 * and a photo. No contact details and no staff ID. To add someone, put their
 * photo in public/team/ and add an entry here; the page and nothing else reads it.
 */
export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  photo: string;
  photoAlt: string;
};

export const TEAM: TeamMember[] = [
  {
    slug: "morenikeji-odewale",
    name: "Morenikeji Odewale R",
    role: "Founder | CEO",
    photo: "/team/morenikeji-odewale.jpg",
    photoAlt: "Morenikeji Odewale R",
  },
  {
    slug: "umar-abdulazeez",
    name: "Umar Abdulazeez M",
    role: "Operations & Team Coordination Lead",
    photo: "/team/umar-abdulazeez.jpg",
    photoAlt: "Umar Abdulazeez M",
  },
];
