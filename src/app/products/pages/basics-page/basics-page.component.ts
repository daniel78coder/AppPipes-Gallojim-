import { Component } from '@angular/core';

@Component({
  selector: 'app-basics-page',
  templateUrl: './basics-page.component.html',
})
export class BasicsPageComponent {

public nameLowcase: string = 'daniel genario';
public nameUppercase: string = 'HOLA MUNDO ';
public nameTitlecase: string = 'GallITo jIM';

public customDate: Date = new Date();

}
