import { afterRenderEffect, Directive, ElementRef, input } from "@angular/core";

@Directive({
  selector: "[appDestaqueValorNumerico]"
})
export class DestaqueValorNumericoDirective {

  appDestaqueValorNumerico = input.required<number>();

  corPositiva = input("var(--destaque-receita)");
  corNegativa = input("var(--destaque-despesa)")

  constructor(elemento: ElementRef<HTMLElement>) {
    afterRenderEffect(() => {
      if(this.appDestaqueValorNumerico() > 0) {
        elemento.nativeElement.style.color= this.corPositiva();
      }
      if(this.appDestaqueValorNumerico() < 0) {
        elemento.nativeElement.style.color= this.corNegativa();
      }
    })
  }
}