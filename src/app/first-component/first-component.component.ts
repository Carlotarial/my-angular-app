import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-first-component',
  templateUrl: './first-component.component.html',
  styleUrls: ['./first-component.component.scss']
})
export class FirstComponentComponent implements OnInit {
  numero1: number = 0;
  numero2: number = 0;
  operacion: string = "+"; // <-- IMPORTANTE, ahora sí existe
  r: number = 0;

  constructor() {}

  ngOnInit(): void {}

  calcular(): void {
    switch (this.operacion) {
      case '+':
        this.r = Number(this.numero1) + Number(this.numero2);
        break;
      case '-':
        this.r = Number(this.numero1) - Number(this.numero2);
        break;
      case '*':
        this.r = Number(this.numero1) * Number(this.numero2);
        break;
      case '/':
        this.r = Number(this.numero1) / Number(this.numero2);
        break;
    }
  }
}
