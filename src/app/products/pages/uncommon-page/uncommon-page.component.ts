import { Component,  } from '@angular/core';
import { interval } from 'rxjs';


@Component({
  selector: 'app-uncommon-page',
  templateUrl: './uncommon-page.component.html',
})
export class UncommonPageComponent {
  // i18nSelect
  public name: string = 'daniel';
  public gender: 'male' | 'female' = 'male';
  public invitationMap = {
    male: 'invitarlo',
    female: 'invitarla',
  };

  changeClient(): void {
    this.name = 'Melissa';
    this.gender = 'female';
  }

  // i18nPlural

  public clients: string[] = [
    'Maria',
    'Pedro',
    'Fernando',
    'Luisa',
    'Diana',
    'Daniel',
    'Esteban',
  ];
  public clientsMap = {
    '=0': 'no tenemos ningún cliente esperando.',
    '=1': 'tenemos un cliente esperando.',
    '=2': 'tenemos 2 clientes esperando.',
    other: 'tenemos # clientes esperando.',
  };

  deleteClient(): void {
    this.clients.shift();
  }

  // Slice
  public myClients: string[] = [
    'Maria',
    'Pedro',
    'Fernando',
    'Luisa',
    'Diana',
    'Daniel',
    'Esteban',
  ];

  // KeyValue Pipe
  public person = {
    name: 'Daniel',
    age: 46,
    address: 'Lujan, Buenos Aires',
  };

  // Async Pipe
  public myObservableTimer = interval(2000); // 0,1,2

  public promiseValue: Promise<string> = new Promise((resolve) => {
    setTimeout(() => {
      resolve('Tenemos data en la promesa');
    }, 3500);
  });
}
