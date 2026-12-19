import { Component, model, ModelSignal } from '@angular/core';
import { InputText } from 'primeng/inputtext';
import { Base } from '../../common/base';
import { TranslatePipe } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';
import { Icon } from '../../common/directive/icon';
import { ButtonDirective, ButtonIcon } from 'primeng/button';

@Component({
  selector: 'app-search-criteria',
  imports: [
    InputText,
    TranslatePipe,
    FormsModule,
    Icon,
    ButtonDirective,
    ButtonIcon
  ],
  templateUrl: './search-criteria.html',
  styleUrl: './search-criteria.scss'
})
export class SearchCriteria extends Base {
  public value: ModelSignal<string> = model<string>('');

  protected onSubmit(): void {

  }
}
