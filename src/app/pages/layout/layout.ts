import { Header } from '@/components/header/header';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AvatarModule } from 'primeng/avatar';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet , Header , ButtonModule , AvatarModule],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {

}
