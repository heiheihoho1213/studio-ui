import {
  animate,
  AnimationTriggerMetadata,
  state,
  style,
  transition,
  trigger,
} from '@angular/animations';

export const FadeinAnimation: AnimationTriggerMetadata = trigger('fadeinAnimation', [
  transition(':enter', [
    style({ opacity: '0.5' }),
    animate('150ms ease-in', style({ opacity: '1' })),
  ]),
]);
