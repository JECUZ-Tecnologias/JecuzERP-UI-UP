import { TestBed } from '@angular/core/testing';

import { LanguageService } from '../services/laguagem.service';
import { TranslatePipe } from './translate-pipe';

describe('TranslatePipe', () => {
  it('create an instance', () => {
    TestBed.configureTestingModule({ providers: [LanguageService] });

    const pipe = new TranslatePipe(TestBed.inject(LanguageService));

    expect(pipe).toBeTruthy();
  });
});
