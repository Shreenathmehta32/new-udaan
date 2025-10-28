import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/lib/mock-data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const projectsWithImages = projects.map(project => {
  const image = PlaceHolderImages.find(img => img.id === project.imageId);
  return { ...project, imageUrl: image?.imageUrl, imageHint: image?.imageHint };
});

const ProjectsSection = () => {
  return (
    <section id="projects" className="bg-background/50 py-20">
      <div className="container">
        <h2 className="font-headline mb-12 text-center text-4xl font-bold">Our Projects</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projectsWithImages.map((project) => (
            <Card key={project.id} className="group overflow-hidden bg-card/80 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20">
              <CardHeader>
                {project.imageUrl && (
                  <div className="aspect-video mb-4 overflow-hidden rounded-md border">
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      width={600}
                      height={400}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={project.imageHint}
                    />
                  </div>
                )}
                <CardTitle className="font-headline text-xl">{project.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 line-clamp-3 text-muted-foreground">{project.description}</p>
                <Button variant="link" asChild className="h-auto p-0">
                  <Link href="#">Learn More &rarr;</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
