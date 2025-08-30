import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidenav } from './components/sidenav/sidenav';
import { Header } from './components/header/header';
import { LeftSideBlock } from './components/layout/left-side-block/left-side-block';
import { RightSideBlock } from './components/layout/right-side-block/right-side-block';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sidenav, Header,LeftSideBlock,RightSideBlock],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('jayalakshmi-task');
}
