import { Button } from "@/components/ui/button";

interface JobOpening {
  title: string;
  location: string;
  url: string;
}

interface JobCategory {
  category: string;
  openings: JobOpening[];
}

interface Careers4Props {
  heading?: string;
  jobs?: JobCategory[];
}

export const Careers4 = ({
  heading = "Job Openings",
  jobs = [],
}: Careers4Props) => {
  return (
    <section className="section-padding">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="py-16 md:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="mb-12">
              <h2 className="text-3xl md:text-5xl font-bold text-foreground">
                {heading}
              </h2>
            </div>
            <div className="space-y-10">
              {jobs.map((jobCategory) => (
                <div key={jobCategory.category}>
                  <h3 className="mb-4 text-lg font-semibold text-muted-foreground">
                    {jobCategory.category}
                  </h3>
                  {jobCategory.openings.map((job) => (
                    <a
                      key={job.title}
                      href={job.url}
                      className="flex items-center justify-between border-b border-border py-4 hover:bg-muted/30 transition-colors px-2 rounded"
                    >
                      <span className="font-medium text-foreground">
                        {job.title}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {job.location}
                      </span>
                    </a>
                  ))}
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <p className="text-muted-foreground text-sm mb-4">
                Don't see your role? Pitch yourself at{' '}
                <a href="mailto:careers@4at.ai" className="text-primary hover:underline font-semibold">
                  careers@4at.ai
                </a>{' '}
                — we love unconventional talent.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
