import { ResolveFn } from '@angular/router';
import { inject } from '@angular/core';
import { ImovelService } from '../services/imovel.service';
import { Imovel } from '../../../core/models/imovel.model';

export const imovelResolve: ResolveFn<Imovel> = (route) => {
  const imovelService = inject(ImovelService);
  const id = route.params['id'];
  return imovelService.getImovel(id);
};