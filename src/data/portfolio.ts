export type Project = {
    id: string;
    title: string;
    description: string;
    technologies: string[];
    url?: string;
};
// Sustituye estos textos de ejemplo con tu información antes de publicar.
export const portfolio = {
    name: 'Abrahan Wilmer Guatemal Alba',
    introduction: 'Soy ingeniero de software y quiero convertir ideas en soluciones prácticas. Mi objetivo profesional está en el desarrollo full stack con el ecosistema .NET.',
    showDraftLabel: true, // Cambia a false después de personalizar tu biografía.
    about: 'Me interesa entender los problemas y transformarlos en software útil, claro y fácil de mantener. Quiero conectar las necesidades de las personas con soluciones que tengan sentido en su día a día.',
    approach: 'Este es el espacio para contar tu recorrido, tu manera de trabajar y qué te motiva a desarrollar software. Reemplaza este texto con tu historia y ejemplos reales.',
    contactDescription: 'Para conversar sobre una oportunidad full stack .NET o intercambiar ideas sobre software, aquí encontrarás mis canales de contacto.',
    contact: {
        // Mantén null hasta tener datos reales. Usa URL completas https:// para perfiles.
        email: null as string | null,
        github: null as string | null,
        linkedin: null as string | null,
        // Coloca el archivo real en public/cv.pdf y cambia null por '/cv.pdf'.
        cv: null as string | null,
    },
    projects: [] as Project[], // Añade únicamente proyectos reales.
};
export const technologies = [
    { title: 'Frontend', description: 'La interacción con las personas.', items: ['React', 'TypeScript', 'HTML', 'CSS', 'Angular'] },
    { title: 'Backend y datos', description: 'La lógica detrás de cada aplicación.', items: ['C#', 'ASP.NET Core', 'SQL Server'] },
    { title: 'Herramientas y prácticas', description: 'Estructura, colaboración y entrega.', items: ['Git', 'GitHub', 'Docker', 'DevOps', 'Azure', 'Clean Architecture'] },
];
