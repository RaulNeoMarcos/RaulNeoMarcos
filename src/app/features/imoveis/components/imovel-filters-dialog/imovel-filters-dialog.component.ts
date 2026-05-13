import { Component, inject } from '@angular/core';
import { MatDivider } from '@angular/material/divider';
import { MatSelectionList } from '@angular/material/list';
import { MatListOption } from '@angular/material/list';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatButton } from '@angular/material/button';

import { MatDialogRef } from '@angular/material/dialog';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { ImovelService } from '../../services/imovel.service';


@Component({
  selector: 'app-filters-dialog',
  imports: [
    MatDivider,
    MatSelectionList,
    MatListOption,
    //MatCheckbox,
    MatButton,
    MatIcon,
    FormsModule
  ],
  templateUrl: './imovel-filters-dialog.component.html',
  styleUrl: './imovel-filters-dialog.component.scss'
})
export class ImovelFiltersDialogComponent {
  imovelService = inject(ImovelService);
  private dialogRef = inject(MatDialogRef<ImovelFiltersDialogComponent>);
  data = inject(MAT_DIALOG_DATA);

  selectedCaracteristicaImovel: string[] = this.data.selectedCaracteristicaImovel || [];

  applyFilters(): void {
    this.dialogRef.close(this.selectedCaracteristicaImovel);
    //this.pacienteService.applyFilters();
  }

  closeFilters(): void {
    this.dialogRef.close([]);
    //this.pacienteService.clearFilters();
  }
}
