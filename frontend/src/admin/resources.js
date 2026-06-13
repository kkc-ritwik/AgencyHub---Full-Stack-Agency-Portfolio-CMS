// Configuration that drives the generic ResourcePage CRUD component.
// To sell this template with a new content type: add an entity +
// endpoints in the backend, then describe its fields here.
export const resources = {
  services: {
    title: 'Services',
    endpoint: '/api/admin/services',
    columns: ['icon', 'title', 'priceLabel', 'displayOrder', 'active'],
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'description', label: 'Description', type: 'textarea' },
      { name: 'icon', label: 'Icon (emoji)', type: 'text' },
      { name: 'priceLabel', label: 'Price label', type: 'text' },
      { name: 'displayOrder', label: 'Display order', type: 'number' },
      { name: 'active', label: 'Visible on site', type: 'checkbox' },
    ],
    defaults: { active: true, displayOrder: 0 },
  },
  projects: {
    title: 'Projects',
    endpoint: '/api/admin/projects',
    columns: ['title', 'category', 'clientName', 'featured', 'displayOrder'],
    fields: [
      { name: 'title', label: 'Title', type: 'text', required: true },
      { name: 'category', label: 'Category', type: 'text' },
      { name: 'description', label: 'Description', type: 'textarea' },
      { name: 'imageUrl', label: 'Image URL', type: 'text' },
      { name: 'clientName', label: 'Client name', type: 'text' },
      { name: 'projectUrl', label: 'Live URL', type: 'text' },
      { name: 'featured', label: 'Show on homepage', type: 'checkbox' },
      { name: 'displayOrder', label: 'Display order', type: 'number' },
    ],
    defaults: { featured: false, displayOrder: 0 },
  },
  testimonials: {
    title: 'Testimonials',
    endpoint: '/api/admin/testimonials',
    columns: ['authorName', 'company', 'rating', 'displayOrder', 'active'],
    fields: [
      { name: 'authorName', label: 'Author name', type: 'text', required: true },
      { name: 'authorRole', label: 'Author role', type: 'text' },
      { name: 'company', label: 'Company', type: 'text' },
      { name: 'quote', label: 'Quote', type: 'textarea', required: true },
      { name: 'rating', label: 'Rating (1–5)', type: 'number' },
      { name: 'displayOrder', label: 'Display order', type: 'number' },
      { name: 'active', label: 'Visible on site', type: 'checkbox' },
    ],
    defaults: { rating: 5, active: true, displayOrder: 0 },
  },
  team: {
    title: 'Team',
    endpoint: '/api/admin/team',
    columns: ['name', 'role', 'displayOrder'],
    fields: [
      { name: 'name', label: 'Name', type: 'text', required: true },
      { name: 'role', label: 'Role', type: 'text' },
      { name: 'bio', label: 'Bio', type: 'textarea' },
      { name: 'imageUrl', label: 'Photo URL', type: 'text' },
      { name: 'displayOrder', label: 'Display order', type: 'number' },
    ],
    defaults: { displayOrder: 0 },
  },
};
