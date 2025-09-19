import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Korrekte Typen:
  thestring: string = "Hallo Welt";
  thenumber: number = 2000;
  theboolean: boolean = true;
  theNumbers: number[] = [100, 200, 300];
  theBooleans: boolean[] = [true, false];
  theFinalBoss: (number | string)[] = [1, 2, "ok"];

  constructor() {
    this.thestring = "Test erfolgreich";
    this.thenumber = 4000;
    this.theboolean = false;
    this.theNumbers = [10, 20, 30];
    this.theBooleans = [true, true, false];
    this.theFinalBoss = [99, "Endgegner"];
  }
}
