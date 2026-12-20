import { Component, inject, model, ModelSignal } from '@angular/core';
import { InputText } from 'primeng/inputtext';
import { Base } from '../../common/base';
import { TranslatePipe } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';
import { Icon } from '../../common/directive/icon';
import { ButtonDirective, ButtonIcon } from 'primeng/button';
import { Router } from '@angular/router';
import { ObjectUtils } from 'primeng/utils';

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
  private readonly router: Router = inject(Router);

  protected onSubmit(): void {
    if (ObjectUtils.isNotEmpty(this.value())) {
      void this.router.navigate([this.navigationRoute.SERVICES], { queryParams: { search: this.value() } });
    }
  }
}
