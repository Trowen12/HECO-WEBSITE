/* ============================================================
   HECO site content model.
   Structured so a future CMS can drive the same shapes.
   Only verified organisational content is included, no invented
   statistics, testimonials or programme outcomes.
   ============================================================ */

export interface NavChild { label: string; link: string; fragment?: string; note?: string }
export interface NavItem { label: string; link?: string; children?: NavChild[] }

export interface Programme {
  slug: string;
  index: string;
  title: string;
  tag: string;
  intro: string;
  /** One-line description used on cards and overview */
  summary: string;
  /** Ordered editorial sections for the programme detail page */
  sections: { eyebrow: string; title: string; body: string; photo: string }[];
}

export const PROGRAMMES: Programme[] = [
  {
    slug: 'household-empowerment',
    index: '01',
    title: 'Household Empowerment',
    tag: 'Families first',
    intro: 'Households are where children grow, learn and thrive. HECO works alongside families to understand their strengths and needs, and to build practical plans towards greater resilience and self-reliance.',
    summary: 'Working with families to identify strengths, priorities and practical pathways towards self-reliance.',
    sections: [
      { eyebrow: 'WHY IT MATTERS', title: 'Stronger households create stronger children.', body: 'The pressures children experience are often connected to the circumstances of their households. By strengthening the family environment across income, stability, planning and participation, HECO helps create the conditions in which children can do well in school and in life.', photo: 'Household planning session with a family' },
      { eyebrow: 'HOW WE WORK', title: 'We start by listening.', body: 'Households know their own circumstances best. HECO begins by learning from families, including their strengths, resources, challenges and goals, before any activity is planned. Nothing is prescribed from the outside.', photo: 'HECO staff listening to a household head' },
      { eyebrow: 'BUILDING CAPACITY', title: 'Plans, mentorship and practical skills.', body: 'Families work with HECO mentors to turn identified goals into practical plans covering livelihoods, savings, agriculture and household decision-making. Mentorship continues as households put plans into action.', photo: 'Mentorship conversation with a parent' },
      { eyebrow: 'THE OUTCOME', title: 'Household resilience.', body: 'The aim is households that can absorb shocks, manage resources responsibly and invest in their children\u2019s education and wellbeing, with HECO gradually stepping back as families grow more self-reliant.', photo: 'Family reviewing household records together' }
    ]
  },
  {
    slug: 'sustainable-livelihoods',
    index: '02',
    title: 'Sustainable Livelihoods',
    tag: 'Income that lasts',
    intro: 'Sustainable livelihoods give households a steadier foundation. HECO supports families to develop practical skills, small enterprises and income activities that are realistic for their context and can be sustained over time.',
    summary: 'Building household capacity around practical income opportunities and enterprise skills.',
    sections: [
      { eyebrow: 'THE OPPORTUNITY', title: 'More than survival. Dignity through work.', body: 'Many households depend on a single, uncertain source of income. HECO helps families identify and develop additional livelihood options suited to their skills, land and local market conditions.', photo: 'Household member engaged in a small enterprise' },
      { eyebrow: 'SKILLS & MENTORSHIP', title: 'Capacity built alongside the work.', body: 'Training is practical and hands-on: record keeping, pricing, customer relations, basic business planning and quality production. Mentors stay involved while households test and refine their activities.', photo: 'Livelihood skills training in progress' },
      { eyebrow: 'HOUSEHOLD RESILIENCE', title: 'Income that buffers shocks.', body: 'Diversified, reliable income helps households manage school costs, health needs and seasonal pressures without falling into debt, protecting children\u2019s continuity in education.', photo: 'Family discussing household income plan' }
    ]
  },
  {
    slug: 'agriculture',
    index: '03',
    title: 'Agriculture',
    tag: 'Food and income',
    intro: 'Agriculture is central to most HECO households. HECO supports families to improve what they grow, how they grow it and how harvests translate into food security and income.',
    summary: 'Building capacity around agriculture for household food security and income.',
    sections: [
      { eyebrow: 'WHY AGRICULTURE', title: 'The foundation of household food security.', body: 'For households in Mityana District, farming is both a food source and an economic activity. Improving agricultural practice directly strengthens nutrition, school attendance and household resilience.', photo: 'Crops on a household farm' },
      { eyebrow: 'PRACTICAL SKILLS', title: 'Learning by doing, on the family\u2019s own land.', body: 'HECO promotes practical, locally appropriate techniques including improved seed, soil care, pest management, post-harvest handling and record keeping, demonstrated in household plots rather than classrooms.', photo: 'Farmer demonstrating a technique to HECO staff' },
      { eyebrow: 'FROM FARM TO TABLE', title: 'Harvests that feed and earn.', body: 'Better practices aim at two outcomes at once: more reliable household food supplies, and surplus produce that can be sold to support other household priorities.', photo: 'Harvest being prepared for market' }
    ]
  },
  {
    slug: 'education-support',
    index: '04',
    title: 'Education Support',
    tag: 'Keeping children in school',
    intro: 'Education is one of the strongest routes out of poverty. HECO works to keep children learning by strengthening the household and community conditions that support school attendance and performance.',
    summary: 'Strengthening community-based support for children\u2019s education and development.',
    sections: [
      { eyebrow: 'THE GOAL', title: 'Every child in school, every day.', body: 'Children learn best when their basic needs are met. HECO\u2019s education work focuses on removing the household-level barriers such as fees, materials, nutrition and stability that cause children to miss or drop out of school.', photo: 'Children in a classroom setting' },
      { eyebrow: 'PARENT & COMMUNITY INVOLVEMENT', title: 'Parents as partners in learning.', body: 'The School-Centred Community Hub model brings parents, teachers and community members together around children\u2019s education, so support is coordinated rather than fragmented.', photo: 'Parents meeting with teachers' },
      { eyebrow: 'LONG-TERM VIEW', title: 'Education as household investment.', body: 'Household empowerment plans explicitly include children\u2019s schooling as a priority outcome, helping families see education spending as investment rather than cost.', photo: 'Child reading at home' }
    ]
  },
  {
    slug: 'capacity-building',
    index: '05',
    title: 'Capacity Building',
    tag: 'Skills that endure',
    intro: 'Capacity building develops the knowledge, skills and confidence of individuals, households and community structures so that development is led from within.',
    summary: 'Training, mentorship and skills development for households and community structures.',
    sections: [
      { eyebrow: 'WHO BENEFITS', title: 'Individuals, families and institutions.', body: 'Capacity building in HECO spans household members, parent groups, school committees and local leaders, strengthening the people and structures that sustain community development.', photo: 'Group training session' },
      { eyebrow: 'HOW IT WORKS', title: 'Practical, participatory, ongoing.', body: 'Sessions are hands-on and built around real tasks: financial records, meeting facilitation, agricultural technique, project planning. Learning is reinforced through mentorship after formal sessions end.', photo: 'Facilitator leading a practical exercise' },
      { eyebrow: 'LOCAL OWNERSHIP', title: 'Skills that stay in the community.', body: 'By equipping local people to lead and deliver, HECO ensures its work continues beyond any single project, which is the core of sustainable, community-led development.', photo: 'Community member facilitating a session' }
    ]
  },
  {
    slug: 'financial-literacy',
    index: '06',
    title: 'Financial Literacy',
    tag: 'Money with a plan',
    intro: 'Financial literacy helps households plan, save and make sound decisions about money, reducing vulnerability and creating space for investment in children\u2019s futures.',
    summary: 'Supporting household knowledge and decision-making around financial wellbeing.',
    sections: [
      { eyebrow: 'THE NEED', title: 'Planning beats surviving.', body: 'Many households manage money reactively, meeting today\u2019s costs without planning for tomorrow. Basic financial literacy gives families tools to budget, save, plan for school fees and avoid predatory debt.', photo: 'Household budgeting exercise' },
      { eyebrow: 'WHAT WE COVER', title: 'Practical household finance.', body: 'Topics include household budgeting, saving, understanding credit and interest, planning for predictable expenses like school fees, and keeping simple financial records.', photo: 'Participants working with household records' },
      { eyebrow: 'THE LINK', title: 'Finance as the backbone of empowerment.', body: 'Sound financial decisions multiply the effect of every other HECO activity, turning improved livelihoods and harvests into durable household gains.', photo: 'Savings group meeting' }
    ]
  },
  {
    slug: 'community-leadership',
    index: '07',
    title: 'Community Leadership',
    tag: 'Led from within',
    intro: 'Sustainable change requires local ownership. HECO strengthens community leadership so that development decisions and activities are driven by the people they affect.',
    summary: 'Encouraging locally led participation, ownership and accountability.',
    sections: [
      { eyebrow: 'WHY LEADERSHIP', title: 'Communities know their own needs.', body: 'Local leaders and community structures hold the trust, knowledge and authority to mobilise action. HECO invests in their capacity so programmes are owned locally rather than delivered from outside.', photo: 'Community leaders in discussion' },
      { eyebrow: 'PARTICIPATION', title: 'Everyone has a voice.', body: 'HECO promotes inclusive participation in community decisions, ensuring women, youth and marginalised groups have a say in the priorities that affect their households and children.', photo: 'Inclusive community meeting' },
      { eyebrow: 'ACCOUNTABILITY', title: 'Transparent and answerable.', body: 'Leadership strengthening includes financial transparency, reporting and participatory review, so community members can hold leaders and programmes accountable.', photo: 'Community review meeting' }
    ]
  },
  {
    slug: 'child-development',
    index: '08',
    title: 'Child Development',
    tag: 'Children at the centre',
    intro: 'Children\u2019s healthy development is the ultimate purpose of HECO\u2019s work. This programme area connects education, health, nutrition and family wellbeing around each child.',
    summary: 'Strengthening community-based support for children\u2019s education, health and development.',
    sections: [
      { eyebrow: 'THE WHOLE CHILD', title: 'More than school.', body: 'A child\u2019s development depends on health, nutrition, safety, stimulation and emotional wellbeing, not just classroom attendance. HECO\u2019s child development work addresses these foundations together.', photo: 'Children engaged in a learning activity' },
      { eyebrow: 'HOUSEHOLD CONNECTION', title: 'A child thrives when the household does.', body: 'Children\u2019s wellbeing is inseparable from household wellbeing. This is why HECO\u2019s model centres households: stronger families directly produce better outcomes for children.', photo: 'Parent and child together at home' },
      { eyebrow: 'COMMUNITY SUPPORT', title: 'Everyone around the child.', body: 'Teachers, parents, neighbours and local leaders all play roles. HECO works to coordinate this support through the school-centred hub model.', photo: 'Community members supporting children\u2019s activity' }
    ]
  },
  {
    slug: 'health-wellbeing',
    index: '09',
    title: 'Health & Wellbeing',
    tag: 'Healthy families',
    intro: 'Health and wellbeing underpin everything else. HECO supports household health awareness and connections to services, working alongside local health structures rather than duplicating them.',
    summary: 'Supporting household and community wellbeing through locally appropriate partnerships.',
    sections: [
      { eyebrow: 'AWARENESS FIRST', title: 'Prevention and early action.', body: 'HECO promotes household-level health awareness in partnership with local health services, covering nutrition, hygiene, recognising when children need care, and the importance of consistent healthcare access.', photo: 'Community health awareness session' },
      { eyebrow: 'PARTNERSHIP', title: 'Working with, not around, health systems.', body: 'HECO does not operate medical facilities. Instead it strengthens households\u2019 ability to access and use local health services and supports community participation in health planning.', photo: 'Health worker engaging with a household' },
      { eyebrow: 'THE LINK TO EDUCATION', title: 'Healthy children learn better.', body: 'Illness and poor nutrition are among the leading causes of school absence. Household health and wellbeing directly protect children\u2019s education.', photo: 'Child health and wellbeing activity' }
    ]
  }
];

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', link: '/' },
  {
    label: 'Who We Are',
    link: '/who-we-are',
    children: [
      { label: 'Who We Are', link: '/who-we-are' },
      { label: 'Vision & Mission', link: '/vision-mission' },
      { label: 'Our Journey', link: '/who-we-are', fragment: 'journey', note: 'Milestones since 2025' }
    ]
  },
  { label: 'Our Approach', link: '/our-approach' },
  {
    label: 'Our Work',
    link: '/our-work',
    children: [
      { label: 'Overview', link: '/our-work' },
      ...PROGRAMMES.map(p => ({ label: p.title, link: `/our-work/${p.slug}`, note: p.tag }))
    ]
  },
  { label: 'Stories & News', link: '/news-stories' },
  {
    label: 'Get Involved',
    link: '/get-involved',
    children: [
      { label: 'Partner With Us', link: '/get-involved', fragment: 'partner' },
      { label: 'Volunteer', link: '/volunteer' },
      { label: 'Support Our Work', link: '/donate' },
      { label: 'Pray With Us', link: '/get-involved', fragment: 'pray' },
      { label: 'Share Your Skills', link: '/get-involved', fragment: 'skills' }
    ]
  },
  { label: 'Contact', link: '/contact' }
];

export const VALUES = [
  { n: '01', title: 'Community Leadership', body: 'Communities lead their own development; HECO supports, enables and follows.' },
  { n: '02', title: 'Dignity and Respect', body: 'Every person is treated with dignity; work is done with communities, not for them.' },
  { n: '03', title: 'Transparency and Accountability', body: 'We are open about what we do, honest about results, and answerable to the communities we serve.' },
  { n: '04', title: 'Sustainability', body: 'Solutions are designed to outlast any single project or funding cycle.' },
  { n: '05', title: 'Faith and Integrity', body: 'Our work is guided by faith and conducted with integrity in all we do.' }
];

export const TIMELINE = [
  { year: '2025', title: 'Registered as a Community-Based Organisation', body: 'HECO was formally registered as a community-based organisation, establishing the legal and governance foundation for its work in Mityana District.' },
  { year: 'March 2026', title: 'Initial community pilot with eight households', body: 'The first pilot began with eight households in Mityana District, testing household-centred approaches to empowerment, livelihoods and children\u2019s wellbeing.' },
  { year: 'June 2026', title: 'School-Centred Community Hub Model introduced', body: 'HECO introduced its School-Centred Community Hub Model for Household Empowerment, connecting schools, households, parents, teachers, local leaders and partners.' },
  { year: 'Today', title: 'Building partnerships to expand', body: 'HECO is building partnerships with communities, schools, local leaders and development partners to expand household empowerment across Mityana District.' }
];

export const HUB_NODES = [
  { label: 'Children', note: 'education & development', pos: 'top: 2%; left: 50%' },
  { label: 'Parents', note: 'household decision-makers', pos: 'top: 22%; left: 88%' },
  { label: 'Households', note: 'the unit of change', pos: 'top: 68%; left: 88%' },
  { label: 'Teachers', note: 'school-based support', pos: 'top: 88%; left: 50%' },
  { label: 'Local leaders', note: 'community ownership', pos: 'top: 68%; left: 12%' },
  { label: 'Community partners', note: 'NGOs, schools, health', pos: 'top: 22%; left: 12%' }
];

export const PROCESS_STAGES = [
  { n: '01', title: 'Listen', body: 'We learn from households and understand their priorities, strengths and challenges.' },
  { n: '02', title: 'Plan Together', body: 'Families identify their strengths, opportunities and goals.' },
  { n: '03', title: 'Build Capacity', body: 'Training, mentorship, agriculture and livelihoods strengthen household capabilities.' },
  { n: '04', title: 'Strengthen Households', body: 'Families work to increase resilience and income.' },
  { n: '05', title: 'Children Thrive', body: "Better education, nutrition, health and opportunities support children's futures." }
];

export const CONTACT = {
  org: 'Hope Empowerment Community Organisation',
  location: 'Mityana District, Uganda',
  email: 'info@hecoug.org',
  phone: ''
};
