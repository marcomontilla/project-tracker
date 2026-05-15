const en = {
  nav: {
    dashboard: 'Dashboard',
    projects: 'Projects',
    tasks: 'Tasks',
    notes: 'Notes',
  },
  auth: {
    signIn: 'Sign in',
    createAccount: 'Create account',
    signOut: 'Sign out',
    email: 'Email address',
    password: 'Password',
    name: 'Full name',
    noAccount: "Don't have an account? Register",
    haveAccount: 'Already have an account? Sign in',
    appName: 'Personal Organizer',
  },
  dashboard: {
    greeting: 'Hi',
  },
  projects: {
    title: 'Projects',
    new: 'New project',
    namePlaceholder: 'Project name',
    descPlaceholder: 'Description (optional)',
    create: 'Create',
    delete: 'Delete',
    empty: 'No projects yet.',
  },
  tasks: {
    title: 'Tasks',
    new: 'New task',
    titlePlaceholder: 'Task title',
    project: 'Project (optional)',
    noProject: 'No project',
    create: 'Create',
    delete: 'Delete',
    empty: 'No tasks yet.',
  },
  notes: {
    title: 'Notes',
    new: 'New note',
    titlePlaceholder: 'Title',
    contentPlaceholder: 'Content',
    save: 'Save',
    delete: 'Delete',
    empty: 'No notes yet.',
  },
  common: {
    loading: 'Loading...',
    cancel: 'Cancel',
    light: 'Light',
    dark: 'Dark',
  },
}

export default en
export type Translations = typeof en
