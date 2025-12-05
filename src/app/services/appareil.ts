import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AppareilService {
  appareilList = [
    { name: 'Machine à laver', status: 'Eteint' },
    { name: 'Tv', status: 'Allumé' },
    { name: 'Climatiseur', status: 'Eteint' },
    { name: 'PC', status: 'Allumé' },
    { name: 'Micro onde', status: 'Eteint' },
    { name: 'Four', status: 'Allumé' },
    { name: 'Aspirateur', status: 'Eteint' },
  ];

  getAppareils() {
    return this.appareilList;
  }

  switchOnAll() {
    this.appareilList.forEach(a => a.status = 'Allumé');
  }

  switchOffAll() {
    this.appareilList.forEach(a => a.status = 'Eteint');
  }

  switchOneOn(index: number) {
    this.appareilList[index].status = 'Allumé';
  }

  switchOneOff(index: number) {
    this.appareilList[index].status = 'Eteint';
  }
}