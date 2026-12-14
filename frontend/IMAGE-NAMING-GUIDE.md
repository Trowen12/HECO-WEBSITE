# HECO website image assignments

These are the names and slots used by the frontend. The `PhotoComponent`
matches its existing `label` values to the named image paths below; the two
galleries use explicit paths in their gallery items.

| Original image | Website filename | Code slot |
| --- | --- | --- |
| `WhatsApp Image 2026-11-26 at 9.21.02 AM.jpeg` | `src/assets/images/home/story-01.jpg` | Home story gallery |
| `WhatsApp Image 2026-11-26 at 9.21.02 AM (1).jpeg` | `src/assets/images/home/about-image.jpg` | `ABOUT-IMAGE` |
| `WhatsApp Image 2026-11-26 at 9.21.02 AM (2).jpeg` | `src/assets/images/about/children-image.jpg` | `CHILDREN-IMAGE` |
| `WhatsApp Image 2026-11-26 at 9.21.03 AM.jpeg` | `src/assets/images/about/field-work-image.jpg` | `FIELD-WORK-IMAGE` |
| `WhatsApp Image 2026-11-26 at 9.21.03 AM (1).jpeg` | `src/assets/images/about/family-image.jpg` | `FAMILY-IMAGE` |
| `WhatsApp Image 2026-11-26 at 9.21.03 AM (2).jpeg` | `src/assets/images/about/who-we-are-image.jpg` | `WHO-WE-ARE-IMAGE` |
| `WhatsApp Image 2026-11-26 at 9.21.04 AM.jpeg` | `src/assets/images/stories/gallery-01.jpg` | Stories gallery |
| `WhatsApp Image 2026-11-26 at 9.21.04 AM (1).jpeg` | `src/assets/images/stories/gallery-02.jpg` | Stories gallery |
| `WhatsApp Image 2026-11-27 at 5.27.45 PM.jpeg` | `src/assets/images/home/hero-image.jpg` | `HERO-IMAGE`, `HOUSEHOLD-EMPOWERMENT-IMAGE` |
| `WhatsApp Image 2026-11-27 at 5.27.45 PM (1).jpeg` | `src/assets/images/stories/gallery-03.jpg` | Stories gallery |
| `WhatsApp Image 2026-11-27 at 5.27.46 PM.jpeg` | `src/assets/images/home/pilot-image.jpg` | `PILOT-IMAGE` |
| `WhatsApp Image 2026-11-27 at 5.27.46 PM (1).jpeg` | `src/assets/images/stories/stories-hero.jpg` | `STORIES-HERO`, `SUSTAINABLE-LIVELIHOODS-IMAGE` |
| `WhatsApp Image 2026-11-27 at 5.27.46 PM (2).jpeg` | `src/assets/images/about/community-image.jpg` | `COMMUNITY-IMAGE`, `AGRICULTURE-IMAGE` |
| `WhatsApp Image 2026-11-27 at 5.27.47 PM.jpeg` | `src/assets/images/stories/gallery-04.jpg` | Stories gallery |
| `WhatsApp Image 2026-11-27 at 5.27.47 PM (1).jpeg` | `src/assets/images/about/who-we-are-hero.jpg` | `WHO-WE-ARE-HERO` |
| `WhatsApp Image 2026-11-27 at 5.27.47 PM (2).jpeg` | `src/assets/images/home/story-02.jpg` | Home story gallery |
| `WhatsApp Image 2026-11-27 at 5.27.48 PM.jpeg` | `src/assets/images/about/mityana-image.jpg` | `MITYANA-IMAGE` |
| `WhatsApp Image 2026-11-27 at 5.27.48 PM (1).jpeg` | `src/assets/images/stories/featured-story.jpg` | `FEATURED-STORY`, `CAPACITY-BUILDING-IMAGE`, and Home story gallery |
| `WhatsApp Image 2026-11-27 at 5.27.49 PM.jpeg` | `src/assets/images/stories/gallery-05.jpg` | Stories gallery |
| Community gathering photo | `src/assets/images/stories/community-gathering.jpg` | `FINANCIAL-LITERACY-IMAGE` |

Photo descriptions are based on visible content, not people's identities or
unverified outcomes. Obtain consent before publishing identifiable people,
especially children and vulnerable beneficiaries.

All named photo slots across the frontend use the central `PHOTO_SOURCES`
mapping in `src/app/photo.component.ts`. Some slots reuse the same asset. To
change a photo, update that slot's `src` and `alt` in the mapping; gallery
items have their own explicit `src` values in their page components.

The existing logo remains `src/assets/images/Logo.jpg`. The community video
is at `src/assets/videos/community-video.mp4` and is connected to the
`COMMUNITY-VIDEO` slot on the Home page.
