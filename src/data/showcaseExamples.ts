import bakeryImg from '../assets/images/showcase_bakery_site_1798201348939.jpg';
import autoRepairImg from '../assets/images/showcase_autorepair_site_1798201348745.jpg';
import dentalImg from '../assets/images/showcase_dental_site_1798201350054.jpg';
import plumbingImg from '../assets/images/showcase_plumbing_clean_1798201796405.jpg';
import roasterImg from '../assets/images/showcase_roaster_site_1798201351294.jpg';
import landscapingImg from '../assets/images/showcase_landscaping_site_1798201351432.jpg';

export interface ShowcaseExample {
  id: string;
  trade: string;
  businessName: string;
  town: string;
  prompt: string;
  imageUrl: string;
  imageAlt: string;
}

export const SHOWCASE_EXAMPLES: ShowcaseExample[] = [
  {
    id: 'bakery',
    trade: 'Bakery',
    businessName: 'Harbor Mill Bakery',
    town: 'Salem',
    prompt:
      'Neighborhood sourdough bakery called Harbor Mill Bakery. Show morning bake hours, a menu of loaves and pastries, catering requests, and a clean warm stone palette.',
    imageUrl: bakeryImg,
    imageAlt: 'Website design for Harbor Mill Bakery with warm stone photography of sourdough loaves and croissants',
  },
  {
    id: 'auto-repair',
    trade: 'Auto repair',
    businessName: 'Mercer Auto Service',
    town: 'Tacoma',
    prompt:
      'Independent garage called Mercer Auto Service on 4th Street. Focus on diagnostics, brake work, honest pricing, and a single booking button to reserve a service bay.',
    imageUrl: autoRepairImg,
    imageAlt: 'Website design for Mercer Auto Service showing a bright repair bay and clear booking button',
  },
  {
    id: 'dental',
    trade: 'Dental clinic',
    businessName: 'Northside Dental Care',
    town: 'Brookline',
    prompt:
      'Family dental clinic in Brookline called Northside Dental Care. Keep it calm and reassuring with clear treatment info, team intro, and a first-visit booking button.',
    imageUrl: dentalImg,
    imageAlt: 'Website design for Northside Dental Care featuring a calm sunlit oak reception room',
  },
  {
    id: 'plumbing',
    trade: 'Plumbing',
    businessName: 'Halvorsen Plumbing & Heat',
    town: 'Portland',
    prompt:
      'Local plumbing and heating crew serving Portland. Highlight same-day leak repair, boiler service, upfront rates, and a direct button to request service.',
    imageUrl: plumbingImg,
    imageAlt: 'Website design for Halvorsen Plumbing & Heat with clean copper pipework photography',
  },
  {
    id: 'roaster',
    trade: 'Coffee roaster',
    businessName: 'Alder Creek Roasters',
    town: 'Bellingham',
    prompt:
      'Small-batch coffee roaster called Alder Creek Roasters. Roasting single-origin lots every Tuesday with simple wholesale info and a link to current bags.',
    imageUrl: roasterImg,
    imageAlt: 'Website design for Alder Creek Roasters with kraft coffee bags and pour-over ceramic dripper',
  },
  {
    id: 'landscaping',
    trade: 'Landscaping',
    businessName: 'Fieldwork Gardens',
    town: 'Santa Rosa',
    prompt:
      'Residential landscaping studio called Fieldwork Gardens specializing in low-water stone terraces and year-round native plantings. Keep the layout calm and quiet.',
    imageUrl: landscapingImg,
    imageAlt: 'Website design for Fieldwork Gardens showing a stone terrace with grasses and olive trees',
  },
];
