import SEO from '@/components/SEO';
import { greenwoodData, GreenwoodPage } from '@/src/properties/greenwood-heights';
import { getAllProjects, getProjectBySlug } from '@/data/projects';

const ProjectDetailPage = ({ project }) => {
  if (!project) return null;

  if (project.slug === 'green-wood-heights') {
    return (
      <>
        <SEO urlPath={`/project/${project.slug}`} title={`${greenwoodData.seo?.title}`} description={greenwoodData.seo?.description} />
        <GreenwoodPage data={greenwoodData} />
      </>
    );
  }

  return (
    <>
      <SEO urlPath={`/project/${project.slug}`} title={`${project.name} | Opti Realty`} />
      {/* TODO: implement dedicated property module */}
      <div className="mx-auto max-w-4xl px-4 py-32 text-center text-slate-600">
        <h1 className="text-3xl font-semibold text-slate-900">{project.name}</h1>
        <p className="mt-4 text-base">Detailed experience coming soon.</p>
      </div>
    </>
  );
};

export const getStaticPaths = async () => {
  const allProjects = getAllProjects();
  const paths = allProjects.map((project) => ({ params: { slug: project.slug } }));

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps = async ({ params }) => {
  const project = getProjectBySlug(params.slug);

  return {
    props: {
      project,
    },
  };
};

export default ProjectDetailPage;
