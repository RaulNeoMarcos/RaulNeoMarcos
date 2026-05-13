import { Component, Input } from '@angular/core';
import { MatChipsModule } from '@angular/material/chips';
import { CaracteristicaImovel } from '../../../../core/models/imovel.model';

@Component({
  selector: 'app-imovel-caracteristica',
  imports: [
    MatChipsModule
  ],
  templateUrl: './imovel-caracteristica.component.html',
  styleUrl: './imovel-caracteristica.component.scss'
})
export class ImovelCaracteristicaComponent {
  @Input() caracteristica?: CaracteristicaImovel | null = null;
}
