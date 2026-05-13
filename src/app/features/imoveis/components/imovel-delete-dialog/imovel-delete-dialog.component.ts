import { Component, inject } from '@angular/core';
import { MatDivider } from '@angular/material/divider';
import { MatSelectionList } from '@angular/material/list';
import { MatListOption } from '@angular/material/list';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatButton } from '@angular/material/button';
import { MatDialogRef, MatDialogContent } from '@angular/material/dialog';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';
import { ImovelService } from '../../services/imovel.service';


@Component({
  selector: 'app-imovel-delete-dialog',
  imports: [
    MatDivider,
    //MatCheckbox,
    MatButton,
    FormsModule,
    MatIcon,
],
  templateUrl: './imovel-delete-dialog.component.html',
  styleUrl: './imovel-delete-dialog.component.scss'
})
export class ImovelDeleteDialogComponent {
  imovelService = inject(ImovelService);
  private dialogRef = inject(MatDialogRef<ImovelDeleteDialogComponent>);
  data = inject(MAT_DIALOG_DATA);

  deleteImovel(id: string) : void {
    this.imovelService.deleteImovel(id).subscribe((resultado) => {
      next: this.dialogRef.close(resultado);
      error: this.dialogRef.close(false);
    })
  }

  // selectedPlanosSaude: string[] = this.data.selectedPlanosSaude || [];

  // applyFilters(): void {
  //   this.dialogRef.close(this.selectedPlanosSaude);
  // }

  close(): void {
    this.dialogRef.close([]);
  }
}
