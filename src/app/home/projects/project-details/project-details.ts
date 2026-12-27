import { Component, computed, inject, input, InputSignal, Signal } from '@angular/core';

import { FinishedProject, Project, ProjectSection } from '../../../models/project';
import { FinishedProjectTexts, ProjectsTexts } from '../../../models/translations';
import { LanguageService } from '../../../services/language.service';

@Component({
  selector: 'app-project-details',
  styleUrl: './project-details.scss',
  templateUrl: './project-details.html',
})
export class ProjectDetails {
  private readonly languageService: LanguageService = inject(LanguageService);

  readonly project: InputSignal<Project> = input.required<Project>();

  protected readonly texts: Signal<ProjectsTexts> = computed(
    (): ProjectsTexts => this.languageService.texts().projects,
  );

  protected readonly technologyNames: Signal<string> = computed((): string =>
    this.project()
      .technologies.map(({ name }): string => name)
      .join(', '),
  );

  /**
   * An ongoing project only has the first section.
   */
  protected readonly sections: Signal<readonly ProjectSection[]> = computed(
    (): readonly ProjectSection[] => {
      const project: Project = this.project();
      const { details, headings }: ProjectsTexts = this.texts();
      const about: ProjectSection = {
        heading: headings.about,
        text: details[project.textKey].about,
      };

      return project.kind === 'ongoing' ? [about] : [about, ...this.toWorkSections(project)];
    },
  );

  private toWorkSections(project: FinishedProject): readonly ProjectSection[] {
    const { details, headings }: ProjectsTexts = this.texts();
    const { experience, workProcess }: FinishedProjectTexts = details[project.textKey];

    return [
      { heading: headings.workProcess, text: workProcess },
      {
        heading: project.kind === 'group' ? headings.groupWork : headings.learnings,
        text: experience,
      },
    ];
  }
}
