import type { Translations } from './en'

const es: Translations = {
  nav: {
    dashboard: 'Inicio',
    projects: 'Proyectos',
    tasks: 'Tareas',
    notes: 'Notas',
  },
  auth: {
    signIn: 'Iniciar sesión',
    createAccount: 'Crear cuenta',
    signOut: 'Cerrar sesión',
    email: 'Correo electrónico',
    password: 'Contraseña',
    name: 'Nombre completo',
    noAccount: '¿No tienes cuenta? Regístrate',
    haveAccount: '¿Ya tienes cuenta? Inicia sesión',
    appName: 'Organizador personal',
  },
  dashboard: {
    greeting: 'Hola',
  },
  projects: {
    title: 'Proyectos',
    new: 'Nuevo proyecto',
    namePlaceholder: 'Nombre del proyecto',
    descPlaceholder: 'Descripción (opcional)',
    create: 'Crear',
    delete: 'Eliminar',
    empty: 'Sin proyectos aún.',
  },
  tasks: {
    title: 'Tareas',
    new: 'Nueva tarea',
    titlePlaceholder: 'Título de la tarea',
    project: 'Proyecto (opcional)',
    noProject: 'Sin proyecto',
    create: 'Crear',
    delete: 'Eliminar',
    empty: 'Sin tareas aún.',
  },
  notes: {
    title: 'Notas',
    new: 'Nueva nota',
    titlePlaceholder: 'Título',
    contentPlaceholder: 'Contenido',
    save: 'Guardar',
    delete: 'Eliminar',
    empty: 'Sin notas aún.',
  },
  common: {
    loading: 'Cargando...',
    cancel: 'Cancelar',
    light: 'Claro',
    dark: 'Oscuro',
  },
}

export default es
