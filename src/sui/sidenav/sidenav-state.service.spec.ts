import { TestBed, inject } from '@angular/core/testing';

import { SidenavStateService, SidenavRouterHandler } from './sidenav-state.service';

describe('SidenavStateService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        SidenavStateService,
        {
          provide: SidenavRouterHandler,
          useValue: {},
        },
      ],
    });
  });

  it('should be created', inject([SidenavStateService], (service: SidenavStateService) => {
    expect(service).toBeTruthy();
  }));
});
