import { Component } from '@angular/core';

import { Header } from '../layout/header/header';
import { Contact } from './contact/contact';
import { Hero } from './hero/hero';
import { Projects } from './projects/projects';
import { References } from './references/references';
import { Skills } from './skills/skills';
import { WhyMe } from './why-me/why-me';

@Component({
  imports: [Contact, Header, Hero, Projects, References, Skills, WhyMe],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home {}
