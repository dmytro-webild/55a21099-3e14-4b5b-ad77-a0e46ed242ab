export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/services', label: 'Services', pageFile: 'ServicesPage' },
  { path: '/industries', label: 'Industries', pageFile: 'IndustriesPage' },
  { path: '/work', label: 'Work', pageFile: 'WorkPage' },
  { path: '/about', label: 'About', pageFile: 'AboutPage' },
  { path: '/contact', label: 'Contact', pageFile: 'ContactPage' },
];
